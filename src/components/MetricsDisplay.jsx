import './MetricsDisplay.css'

function MetricsDisplay({ metrics }) {
  if (!metrics) {
    return null;
  }

  const { push, pullRequests, forks, contributions } = metrics;

  return (
    <div className="metrics-display">
      <h2 className="metrics-title">Activity Metrics</h2>
      
      <div className="metrics-grid">
        {/* Push/Commit Metrics */}
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-icon">📤</span>
            <h3>Pushes & Commits</h3>
          </div>
          <div className="metric-content">
            <div className="metric-item">
              <span className="metric-label">Total Pushes:</span>
              <span className="metric-value">{push?.totalPushes || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Total Commits:</span>
              <span className="metric-value">{push?.totalCommits || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Repos Pushed To:</span>
              <span className="metric-value">{push?.uniqueReposPushed || 0}</span>
            </div>
          </div>
        </div>

        {/* Pull Request Metrics */}
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-icon">🔀</span>
            <h3>Pull Requests</h3>
          </div>
          <div className="metric-content">
            <div className="metric-item">
              <span className="metric-label">Total PRs:</span>
              <span className="metric-value">{pullRequests?.totalPRs || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">External PRs:</span>
              <span className="metric-value highlight">{pullRequests?.externalPRs || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Merged PRs:</span>
              <span className="metric-value">{pullRequests?.mergedPRs || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Open PRs:</span>
              <span className="metric-value">{pullRequests?.openPRs || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Repos with PRs:</span>
              <span className="metric-value">{pullRequests?.uniqueReposWithPRs || 0}</span>
            </div>
          </div>
        </div>

        {/* Fork Metrics */}
        <div className="metric-card">
          <div className="metric-header">
            <span className="metric-icon">🍴</span>
            <h3>Forks</h3>
          </div>
          <div className="metric-content">
            <div className="metric-item">
              <span className="metric-label">Total Forks:</span>
              <span className="metric-value">{forks?.totalForks || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Original Repos:</span>
              <span className="metric-value">{forks?.totalOriginalRepos || 0}</span>
            </div>
          </div>
        </div>

        {/* Contribution Metrics */}
        <div className="metric-card highlight-card">
          <div className="metric-header">
            <span className="metric-icon">🌟</span>
            <h3>External Contributions</h3>
          </div>
          <div className="metric-content">
            <div className="metric-item">
              <span className="metric-label">External Repos Contributed:</span>
              <span className="metric-value highlight">{contributions?.uniqueExternalRepos || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">External Commits:</span>
              <span className="metric-value">{contributions?.totalExternalCommits || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">External PRs:</span>
              <span className="metric-value">{contributions?.externalPullRequests || 0}</span>
            </div>
            <div className="metric-item">
              <span className="metric-label">Total Contributions:</span>
              <span className="metric-value">{contributions?.totalExternalContributions || 0}</span>
            </div>
          </div>
        </div>
      </div>

      {/* External Repositories List */}
      {contributions?.externalRepos && contributions.externalRepos.length > 0 && (
        <div className="external-repos-section">
          <h3 className="section-subtitle">Repositories Contributed To (External)</h3>
          <div className="external-repos-list">
            {contributions.externalRepos.slice(0, 10).map((repo, index) => (
              <span key={index} className="repo-tag">
                {repo}
              </span>
            ))}
            {contributions.externalRepos.length > 10 && (
              <span className="repo-tag more">
                +{contributions.externalRepos.length - 10} more
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default MetricsDisplay;

