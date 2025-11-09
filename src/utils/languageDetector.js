/**
 * Language detection utility based on file extensions
 */

/**
 * Map file extensions to programming languages
 */
const EXTENSION_TO_LANGUAGE = {
  // JavaScript/TypeScript
  'js': 'JavaScript',
  'jsx': 'JavaScript',
  'ts': 'TypeScript',
  'tsx': 'TypeScript',
  'mjs': 'JavaScript',
  'cjs': 'JavaScript',
  
  // Python
  'py': 'Python',
  'pyw': 'Python',
  'pyi': 'Python',
  
  // Java
  'java': 'Java',
  'class': 'Java',
  'jar': 'Java',
  
  // C/C++
  'c': 'C',
  'cpp': 'C++',
  'cxx': 'C++',
  'cc': 'C++',
  'h': 'C',
  'hpp': 'C++',
  'hxx': 'C++',
  
  // C#
  'cs': 'C#',
  
  // Ruby
  'rb': 'Ruby',
  'rake': 'Ruby',
  
  // Go
  'go': 'Go',
  
  // Rust
  'rs': 'Rust',
  
  // PHP
  'php': 'PHP',
  'phtml': 'PHP',
  
  // Swift
  'swift': 'Swift',
  
  // Kotlin
  'kt': 'Kotlin',
  'kts': 'Kotlin',
  
  // HTML/CSS
  'html': 'HTML',
  'htm': 'HTML',
  'css': 'CSS',
  'scss': 'CSS',
  'sass': 'CSS',
  'less': 'CSS',
  
  // Shell
  'sh': 'Shell',
  'bash': 'Shell',
  'zsh': 'Shell',
  'fish': 'Shell',
  
  // Docker
  'dockerfile': 'Dockerfile',
  
  // Vue
  'vue': 'Vue',
  
  // React (JSX/TSX already covered)
  
  // SQL
  'sql': 'SQL',
  
  // JSON/YAML
  'json': 'JSON',
  'yaml': 'YAML',
  'yml': 'YAML',
  
  // Markdown
  'md': 'Markdown',
  'markdown': 'Markdown',
  
  // Other
  'xml': 'XML',
  'yml': 'YAML',
  'toml': 'TOML',
  'ini': 'INI',
  'conf': 'Config',
  'config': 'Config',
};

/**
 * Detect language from filename
 * @param {string} filename - File name or path
 * @returns {string|null} Detected language or null
 */
export function detectLanguageFromFile(filename) {
  if (!filename) return null;
  
  // Extract extension
  const parts = filename.split('.');
  if (parts.length < 2) return null;
  
  const extension = parts[parts.length - 1].toLowerCase();
  
  // Special case for Dockerfile
  if (filename.toLowerCase() === 'dockerfile' || filename.toLowerCase().startsWith('dockerfile.')) {
    return 'Dockerfile';
  }
  
  return EXTENSION_TO_LANGUAGE[extension] || null;
}

/**
 * Detect languages from an array of filenames
 * @param {Array<string>} filenames - Array of file names
 * @returns {Object} Object with language as key and count as value
 */
export function detectLanguagesFromFiles(filenames) {
  const languageCounts = {};
  
  filenames.forEach(filename => {
    const language = detectLanguageFromFile(filename);
    if (language) {
      languageCounts[language] = (languageCounts[language] || 0) + 1;
    }
  });
  
  return languageCounts;
}

/**
 * Get top languages from file changes
 * @param {Array} files - Array of file change objects from commit
 * @returns {Object} Object with language as key and count as value
 */
export function getLanguagesFromCommitFiles(files) {
  if (!files || !Array.isArray(files)) return {};
  
  const languageCounts = {};
  
  files.forEach(file => {
    const filename = file.filename || file;
    const language = detectLanguageFromFile(filename);
    if (language) {
      languageCounts[language] = (languageCounts[language] || 0) + 1;
    }
  });
  
  return languageCounts;
}

/**
 * Sort languages by usage count
 * @param {Object} languageCounts - Object with language as key and count as value
 * @returns {Array} Sorted array of [language, count] tuples
 */
export function sortLanguagesByUsage(languageCounts) {
  return Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .map(([language, count]) => ({ language, count }));
}

