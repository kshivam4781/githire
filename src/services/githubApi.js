const GITHUB_API_BASE = 'https://api.github.com';

/**
 * Fetch GitHub user profile information
 * @param {string} username - GitHub username
 * @returns {Promise<Object>} User profile data
 */
export async function fetchUserProfile(username) {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${username}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('User not found');
      }
      throw new Error(`Failed to fetch user: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
}

/**
 * Fetch user repositories
 * @param {string} username - GitHub username
 * @param {number} page - Page number (default: 1)
 * @param {number} perPage - Items per page (default: 30)
 * @returns {Promise<Array>} Array of repositories
 */
export async function fetchUserRepositories(username, page = 1, perPage = 30) {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${username}/repos?page=${page}&per_page=${perPage}&sort=updated&direction=desc`
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch repositories: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
}

/**
 * Fetch repository details
 * @param {string} owner - Repository owner
 * @param {string} repo - Repository name
 * @returns {Promise<Object>} Repository data
 */
export async function fetchRepository(owner, repo) {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/repos/${owner}/${repo}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch repository: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
}

/**
 * Fetch user's followers
 * @param {string} username - GitHub username
 * @returns {Promise<Array>} Array of followers
 */
export async function fetchFollowers(username) {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${username}/followers`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch followers: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
}

/**
 * Fetch user's following
 * @param {string} username - GitHub username
 * @returns {Promise<Array>} Array of users being followed
 */
export async function fetchFollowing(username) {
  try {
    const response = await fetch(`${GITHUB_API_BASE}/users/${username}/following`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch following: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
}

/**
 * Fetch user events (activity feed)
 * @param {string} username - GitHub username
 * @param {number} perPage - Items per page (default: 100, max: 100)
 * @returns {Promise<Array>} Array of user events
 */
export async function fetchUserEvents(username, perPage = 100) {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${username}/events/public?per_page=${perPage}`
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch user events: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
}

/**
 * Fetch pull requests created by user
 * @param {string} username - GitHub username
 * @param {number} page - Page number (default: 1)
 * @param {number} perPage - Items per page (default: 100)
 * @returns {Promise<Array>} Array of pull requests
 */
export async function fetchUserPullRequests(username, page = 1, perPage = 100) {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/search/issues?q=author:${username}+type:pr&page=${page}&per_page=${perPage}`
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch pull requests: ${response.statusText}`);
    }
    
    const data = await response.json();
    return data.items || [];
  } catch (error) {
    throw error;
  }
}

/**
 * Fetch all user repositories including forks
 * @param {string} username - GitHub username
 * @param {number} page - Page number (default: 1)
 * @param {number} perPage - Items per page (default: 100)
 * @returns {Promise<Array>} Array of repositories
 */
export async function fetchAllUserRepositories(username, page = 1, perPage = 100) {
  try {
    const response = await fetch(
      `${GITHUB_API_BASE}/users/${username}/repos?page=${page}&per_page=${perPage}&sort=updated&direction=desc&type=all`
    );
    
    if (!response.ok) {
      throw new Error(`Failed to fetch all repositories: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
}

/**
 * Fetch user's contributions to repositories (commits in repos they don't own)
 * Note: This requires analyzing events and commits
 * @param {string} username - GitHub username
 * @returns {Promise<Array>} Array of unique repositories contributed to
 */
export async function fetchContributedRepositories(username) {
  try {
    // Fetch user events to find PushEvents in repos they don't own
    const events = await fetchUserEvents(username, 100);
    const contributedRepos = new Set();
    
    events.forEach(event => {
      if (event.type === 'PushEvent' && event.repo) {
        const repoOwner = event.repo.name.split('/')[0];
        // If the repo owner is not the user, it's a contribution
        if (repoOwner !== username) {
          contributedRepos.add(event.repo.name);
        }
      }
    });
    
    return Array.from(contributedRepos).map(repoName => {
      const [owner, repo] = repoName.split('/');
      return { owner, repo, fullName: repoName };
    });
  } catch (error) {
    throw error;
  }
}

