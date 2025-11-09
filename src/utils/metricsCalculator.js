/**
 * Calculate metrics from GitHub data
 */
import { detectLanguageFromFile, sortLanguagesByUsage } from './languageDetector';

/**
 * Calculate push/commit metrics from events and commit details
 * @param {Array} events - User events
 * @param {Array} commitDetails - Array of commit details with stats
 * @returns {Object} Push metrics
 */
export function calculatePushMetrics(events, commitDetails = []) {
  const pushEvents = events.filter(event => event.type === 'PushEvent');
  const totalPushes = pushEvents.length;
  const totalCommits = pushEvents.reduce((sum, event) => {
    return sum + (event.payload?.commits?.length || 0);
  }, 0);

  // Count unique repositories pushed to
  const pushedRepos = new Set();
  pushEvents.forEach(event => {
    if (event.repo?.name) {
      pushedRepos.add(event.repo.name);
    }
  });

  // Calculate lines of code metrics from commit details
  let totalLinesAdded = 0;
  let totalLinesDeleted = 0;
  let totalLinesChanged = 0;
  const languageUsage = {};
  const pushMetrics = [];

  // Process commit details to extract LOC and languages
  commitDetails.forEach(commit => {
    if (commit.stats) {
      totalLinesAdded += commit.stats.additions || 0;
      totalLinesDeleted += commit.stats.deletions || 0;
      totalLinesChanged += (commit.stats.additions || 0) + (commit.stats.deletions || 0);
    }

    // Extract languages from files changed
    if (commit.files && Array.isArray(commit.files)) {
      commit.files.forEach(file => {
        const filename = file.filename;
        if (filename) {
          const language = detectLanguageFromFile(filename);
          if (language) {
            const linesChanged = (file.additions || 0) + (file.deletions || 0);
            languageUsage[language] = (languageUsage[language] || 0) + linesChanged;
          }
        }
      });
    }
  });

  // Create push-level metrics
  pushEvents.forEach((pushEvent, index) => {
    const commits = pushEvent.payload?.commits || [];
    let pushLinesAdded = 0;
    let pushLinesDeleted = 0;
    const pushLanguages = {};

    commits.forEach(commit => {
      // Find matching commit detail
      const commitDetail = commitDetails.find(cd => 
        cd.sha === commit.sha || cd.commit?.message === commit.message
      );

      if (commitDetail) {
        if (commitDetail.stats) {
          pushLinesAdded += commitDetail.stats.additions || 0;
          pushLinesDeleted += commitDetail.stats.deletions || 0;
        }

        if (commitDetail.files) {
          commitDetail.files.forEach(file => {
            const filename = file.filename;
            if (filename) {
              const language = detectLanguageFromFile(filename);
              if (language) {
                const linesChanged = (file.additions || 0) + (file.deletions || 0);
                pushLanguages[language] = (pushLanguages[language] || 0) + linesChanged;
              }
            }
          });
        }
      }
    });

    pushMetrics.push({
      repo: pushEvent.repo?.name || 'Unknown',
      timestamp: pushEvent.created_at,
      commits: commits.length,
      linesAdded: pushLinesAdded,
      linesDeleted: pushLinesDeleted,
      linesChanged: pushLinesAdded + pushLinesDeleted,
      languages: pushLanguages
    });
  });

  // Sort languages by usage
  const topLanguages = sortLanguagesByUsage(languageUsage);

  return {
    totalPushes,
    totalCommits,
    uniqueReposPushed: pushedRepos.size,
    pushEvents,
    // Lines of code metrics
    totalLinesAdded,
    totalLinesDeleted,
    totalLinesChanged,
    averageLinesPerPush: totalPushes > 0 ? Math.round(totalLinesChanged / totalPushes) : 0,
    averageLinesPerCommit: totalCommits > 0 ? Math.round(totalLinesChanged / totalCommits) : 0,
    // Technology usage
    languagesUsed: languageUsage,
    topLanguages: topLanguages.slice(0, 10), // Top 10 languages
    // Per-push metrics
    pushMetrics
  };
}

/**
 * Calculate pull request metrics
 * @param {Array} pullRequests - User's pull requests
 * @param {string} username - GitHub username
 * @returns {Object} PR metrics
 */
export function calculatePRMetrics(pullRequests, username) {
  const totalPRs = pullRequests.length;
  
  // Count PRs to repos user doesn't own
  const externalPRs = pullRequests.filter(pr => {
    // Extract repo owner from html_url or repository_url
    let repoOwner = null;
    
    if (pr.html_url) {
      // Format: https://github.com/owner/repo/pull/123
      const match = pr.html_url.match(/github\.com\/([^\/]+)\//);
      if (match) repoOwner = match[1];
    } else if (pr.repository_url) {
      // Format: https://api.github.com/repos/owner/repo
      const match = pr.repository_url.match(/\/repos\/([^\/]+)\//);
      if (match) repoOwner = match[1];
    }
    
    return repoOwner && repoOwner !== username;
  });

  // Count unique repositories with PRs
  const prRepos = new Set();
  pullRequests.forEach(pr => {
    let repoName = null;
    
    if (pr.html_url) {
      const match = pr.html_url.match(/github\.com\/([^\/]+\/[^\/]+)\//);
      if (match) repoName = match[1];
    } else if (pr.repository_url) {
      const match = pr.repository_url.match(/\/repos\/([^\/]+\/[^\/]+)/);
      if (match) repoName = match[1];
    }
    
    if (repoName) prRepos.add(repoName);
  });

  // Count PRs by state
  const openPRs = pullRequests.filter(pr => pr.state === 'open').length;
  const closedPRs = pullRequests.filter(pr => pr.state === 'closed').length;
  const mergedPRs = pullRequests.filter(pr => pr.pull_request?.merged_at).length;

  return {
    totalPRs,
    externalPRs: externalPRs.length,
    uniqueReposWithPRs: prRepos.size,
    openPRs,
    closedPRs,
    mergedPRs
  };
}

/**
 * Calculate fork metrics
 * @param {Array} repositories - All user repositories
 * @returns {Object} Fork metrics
 */
export function calculateForkMetrics(repositories) {
  const forks = repositories.filter(repo => repo.fork === true);
  const originalRepos = repositories.filter(repo => repo.fork === false);

  return {
    totalForks: forks.length,
    totalOriginalRepos: originalRepos.length,
    forks
  };
}

/**
 * Calculate contribution metrics (contributions to repos user doesn't own)
 * @param {Array} events - User events
 * @param {string} username - GitHub username
 * @returns {Object} Contribution metrics
 */
export function calculateContributionMetrics(events, username) {
  // Find all PushEvents in repos user doesn't own
  const contributionEvents = events.filter(event => {
    if (event.type === 'PushEvent' && event.repo?.name) {
      const repoOwner = event.repo.name.split('/')[0];
      return repoOwner !== username;
    }
    return false;
  });

  // Count unique external repositories contributed to
  const externalRepos = new Set();
  let totalExternalCommits = 0;

  contributionEvents.forEach(event => {
    if (event.repo?.name) {
      externalRepos.add(event.repo.name);
      totalExternalCommits += event.payload?.commits?.length || 0;
    }
  });

  // Also count PullRequestEvents to external repos
  const externalPREvents = events.filter(event => {
    if (event.type === 'PullRequestEvent' && event.repo?.name) {
      const repoOwner = event.repo.name.split('/')[0];
      return repoOwner !== username;
    }
    return false;
  });

  return {
    totalExternalContributions: contributionEvents.length,
    totalExternalCommits,
    uniqueExternalRepos: externalRepos.size,
    externalPullRequests: externalPREvents.length,
    externalRepos: Array.from(externalRepos)
  };
}

/**
 * Calculate all metrics
 * @param {Object} data - All GitHub data
 * @param {string} username - GitHub username
 * @returns {Object} All calculated metrics
 */
export function calculateAllMetrics(data, username) {
  const {
    events = [],
    pullRequests = [],
    allRepositories = [],
    commitDetails = []
  } = data;

  const pushMetrics = calculatePushMetrics(events, commitDetails);
  const prMetrics = calculatePRMetrics(pullRequests, username);
  const forkMetrics = calculateForkMetrics(allRepositories);
  const contributionMetrics = calculateContributionMetrics(events, username);

  return {
    push: pushMetrics,
    pullRequests: prMetrics,
    forks: forkMetrics,
    contributions: contributionMetrics
  };
}

