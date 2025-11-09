import './UserProfile.css'

function UserProfile({ profile }) {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div className="avatar-container">
          <img 
            src={profile.avatar_url} 
            alt={profile.name || profile.login}
            className="avatar"
          />
        </div>
        <div className="profile-info">
          <h2 className="profile-name">
            {profile.name || profile.login}
          </h2>
          <p className="profile-username">@{profile.login}</p>
          {profile.bio && (
            <p className="profile-bio">{profile.bio}</p>
          )}
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-item">
          <span className="stat-value">{profile.public_repos || 0}</span>
          <span className="stat-label">Repositories</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{profile.followers || 0}</span>
          <span className="stat-label">Followers</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{profile.following || 0}</span>
          <span className="stat-label">Following</span>
        </div>
      </div>

      <div className="profile-details">
        {profile.location && (
          <div className="detail-item">
            <span className="detail-icon">📍</span>
            <span>{profile.location}</span>
          </div>
        )}
        {profile.company && (
          <div className="detail-item">
            <span className="detail-icon">🏢</span>
            <span>{profile.company}</span>
          </div>
        )}
        {profile.blog && (
          <div className="detail-item">
            <span className="detail-icon">🔗</span>
            <a href={profile.blog} target="_blank" rel="noopener noreferrer">
              {profile.blog}
            </a>
          </div>
        )}
        {profile.email && (
          <div className="detail-item">
            <span className="detail-icon">✉️</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        )}
        <div className="detail-item">
          <span className="detail-icon">📅</span>
          <span>Joined {formatDate(profile.created_at)}</span>
        </div>
      </div>

      <div className="profile-actions">
        <a 
          href={profile.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="github-link-button"
        >
          View on GitHub →
        </a>
      </div>
    </div>
  )
}

export default UserProfile

