# GitHub Profile Analyzer

A modern web application to explore and analyze GitHub user profiles and repositories.

## Features

- 🔍 Search GitHub users by username
- 👤 View detailed user profile information
- 📦 Browse user repositories with detailed information
- 📊 View repository statistics (stars, forks, languages)
- 🎨 Modern, responsive UI design

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Usage

1. Enter a GitHub username in the search box
2. Click "Search" to fetch the user's profile and repositories
3. Explore the user's profile information and repository list

## Technologies Used

- React 18
- Vite
- GitHub REST API

## API Endpoints Used

- `GET /users/{username}` - Fetch user profile
- `GET /users/{username}/repos` - Fetch user repositories

## Note

This application uses the public GitHub API which has rate limits:
- 60 requests per hour for unauthenticated requests
- 5,000 requests per hour for authenticated requests

For higher rate limits, you can add a GitHub personal access token to the API requests.

