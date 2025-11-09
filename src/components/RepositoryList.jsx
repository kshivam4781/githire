import './RepositoryList.css'

function RepositoryList({ repositories }) {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const getLanguageColor = (language) => {
    const colors = {
      'JavaScript': '#f1e05a',
      'TypeScript': '#2b7489',
      'Python': '#3572A5',
      'Java': '#b07219',
      'C++': '#f34b7d',
      'C': '#555555',
      'C#': '#239120',
      'Ruby': '#701516',
      'Go': '#00ADD8',
      'Rust': '#dea584',
      'PHP': '#4F5D95',
      'Swift': '#fa7343',
      'Kotlin': '#F18E33',
      'HTML': '#e34c26',
      'CSS': '#563d7c',
      'Shell': '#89e051',
      'Dockerfile': '#384d54',
      'Vue': '#2c3e50',
      'React': '#61dafb',
    }
    return colors[language] || '#586069'
  }

  return (
    <div className="repository-list">
      <h2 className="section-title">
        Repositories ({repositories.length})
      </h2>
      
      {repositories.length === 0 ? (
        <p className="no-repos">No repositories found</p>
      ) : (
        <div className="repos-grid">
          {repositories.map((repo) => (
            <div key={repo.id} className="repo-card">
              <div className="repo-header">
                <h3 className="repo-name">
                  <a 
                    href={repo.html_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    {repo.name}
                  </a>
                </h3>
                {repo.private ? (
                  <span className="repo-badge private">Private</span>
                ) : (
                  <span className="repo-badge public">Public</span>
                )}
              </div>

              {repo.description && (
                <p className="repo-description">{repo.description}</p>
              )}

              <div className="repo-meta">
                {repo.language && (
                  <div className="repo-language">
                    <span 
                      className="language-dot"
                      style={{ backgroundColor: getLanguageColor(repo.language) }}
                    ></span>
                    <span>{repo.language}</span>
                  </div>
                )}
                
                {repo.stargazers_count > 0 && (
                  <div className="repo-stat">
                    <span>⭐</span>
                    <span>{repo.stargazers_count}</span>
                  </div>
                )}
                
                {repo.forks_count > 0 && (
                  <div className="repo-stat">
                    <span>🍴</span>
                    <span>{repo.forks_count}</span>
                  </div>
                )}

                <div className="repo-stat">
                  <span>📅</span>
                  <span>Updated {formatDate(repo.updated_at)}</span>
                </div>
              </div>

              {repo.topics && repo.topics.length > 0 && (
                <div className="repo-topics">
                  {repo.topics.map((topic) => (
                    <span key={topic} className="topic-tag">
                      {topic}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default RepositoryList

