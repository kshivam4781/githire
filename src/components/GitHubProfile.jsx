import { useState } from 'react'
import { 
  fetchUserProfile, 
  fetchUserRepositories,
  fetchUserEvents,
  fetchUserPullRequests,
  fetchAllUserRepositories,
  fetchCommitsDetails
} from '../services/githubApi'
import { calculateAllMetrics } from '../utils/metricsCalculator'
import UserProfile from './UserProfile'
import RepositoryList from './RepositoryList'
import MetricsDisplay from './MetricsDisplay'
import './GitHubProfile.css'

function GitHubProfile() {
  const [username, setUsername] = useState('')
  const [userProfile, setUserProfile] = useState(null)
  const [repositories, setRepositories] = useState([])
  const [metrics, setMetrics] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (e) => {
    e.preventDefault()
    
    if (!username.trim()) {
      setError('Please enter a GitHub username')
      return
    }

    setLoading(true)
    setError(null)
    setUserProfile(null)
    setRepositories([])
    setMetrics(null)

    const trimmedUsername = username.trim()

    try {
      // Fetch user profile and basic repositories first
      const [profile, repos] = await Promise.all([
        fetchUserProfile(trimmedUsername),
        fetchUserRepositories(trimmedUsername)
      ])

      setUserProfile(profile)
      setRepositories(repos)

      // Fetch additional data for metrics (in parallel)
      try {
        const [events, pullRequests, allRepos] = await Promise.all([
          fetchUserEvents(trimmedUsername, 100).catch(() => []),
          fetchUserPullRequests(trimmedUsername, 1, 100).catch(() => []),
          fetchAllUserRepositories(trimmedUsername, 1, 100).catch(() => [])
        ])

        // Extract commit information from push events
        const commitInfos = []
        const pushEvents = events.filter(event => event.type === 'PushEvent')
        
        pushEvents.forEach(pushEvent => {
          if (pushEvent.repo?.name && pushEvent.payload?.commits) {
            const [owner, repo] = pushEvent.repo.name.split('/')
            pushEvent.payload.commits.forEach(commit => {
              if (commit.sha) {
                commitInfos.push({ owner, repo, sha: commit.sha })
              }
            })
          }
        })

        // Fetch commit details (limit to 30 commits to avoid rate limits)
        let commitDetails = []
        if (commitInfos.length > 0) {
          try {
            commitDetails = await fetchCommitsDetails(commitInfos, 30)
          } catch (commitError) {
            console.warn('Failed to fetch commit details:', commitError)
            // Continue without commit details
          }
        }

        // Calculate metrics from the fetched data
        const calculatedMetrics = calculateAllMetrics(
          {
            events,
            pullRequests,
            allRepositories: allRepos,
            commitDetails
          },
          trimmedUsername
        )

        setMetrics(calculatedMetrics)
      } catch (metricsError) {
        console.warn('Failed to fetch some metrics data:', metricsError)
        // Don't fail the entire request if metrics fail
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch GitHub data')
      setUserProfile(null)
      setRepositories([])
      setMetrics(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="github-profile">
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter GitHub username (e.g., octocat)"
            className="search-input"
            disabled={loading}
          />
          <button 
            type="submit" 
            className="search-button"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>

      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
        </div>
      )}

      {userProfile && (
        <div className="profile-section">
          <UserProfile profile={userProfile} />
        </div>
      )}

      {metrics && (
        <div className="metrics-section">
          <MetricsDisplay metrics={metrics} />
        </div>
      )}

      {repositories.length > 0 && (
        <div className="repositories-section">
          <RepositoryList repositories={repositories} />
        </div>
      )}
    </div>
  )
}

export default GitHubProfile

