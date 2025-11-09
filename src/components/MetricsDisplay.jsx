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

        {/* Lines of Code Metrics */}
        {push?.totalLinesChanged > 0 && (
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-icon">📝</span>
              <h3>Lines of Code</h3>
            </div>
            <div className="metric-content">
              <div className="metric-item">
                <span className="metric-label">Total Lines Changed:</span>
                <span className="metric-value highlight">{push?.totalLinesChanged?.toLocaleString() || 0}</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Lines Added:</span>
                <span className="metric-value" style={{ color: '#28a745' }}>
                  +{push?.totalLinesAdded?.toLocaleString() || 0}
                </span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Lines Deleted:</span>
                <span className="metric-value" style={{ color: '#dc3545' }}>
                  -{push?.totalLinesDeleted?.toLocaleString() || 0}
                </span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Avg per Push:</span>
                <span className="metric-value">{push?.averageLinesPerPush?.toLocaleString() || 0}</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Avg per Commit:</span>
                <span className="metric-value">{push?.averageLinesPerCommit?.toLocaleString() || 0}</span>
              </div>
            </div>
          </div>
        )}

        {/* Technology Usage */}
        <div className="metric-card highlight-card technology-table-card">
          <div className="metric-header">
            <span className="metric-icon">💻</span>
            <h3>Technologies Used</h3>
          </div>
          <div className="metric-content">
            {push?.topLanguages && push.topLanguages.length > 0 ? (
              <div className="technology-table-container">
                <table className="technology-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Technology</th>
                      <th>Lines of Code</th>
                      <th>Percentage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {push.topLanguages.map((lang, index) => {
                      const totalLines = push.totalLinesChanged || 1;
                      const percentage = ((lang.count / totalLines) * 100).toFixed(1);
                      return (
                        <tr key={index}>
                          <td className="rank-cell">{index + 1}</td>
                          <td className="tech-name-cell">
                            <span className="tech-name">{lang.language}</span>
                          </td>
                          <td className="lines-cell">
                            <strong>{lang.count.toLocaleString()}</strong>
                          </td>
                          <td className="percentage-cell">
                            <div className="percentage-bar-container">
                              <div className="percentage-bar" style={{ width: `${percentage}%` }}></div>
                              <span className="percentage-text">{percentage}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="no-data-message">
                <p>⚠️ No technology data available. This may be because:</p>
                <ul>
                  <li>No recent commits were found</li>
                  <li>Commit details couldn't be fetched (rate limiting)</li>
                  <li>No repositories with detected languages</li>
                </ul>
                <p className="note">Try searching for a user with recent activity.</p>
              </div>
            )}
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

