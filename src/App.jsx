import { useState } from 'react'
import GitHubProfile from './components/GitHubProfile'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>GitHub Profile Analyzer</h1>
        <p>Explore GitHub profiles and repositories</p>
      </header>
      <main>
        <GitHubProfile />
      </main>
    </div>
  )
}

export default App

