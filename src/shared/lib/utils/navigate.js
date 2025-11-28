/** @format */

/**
 * Navigate to a new route without page reload (client-side navigation)
 * @param {string} path - The path to navigate to (e.g., '/resume', '/case/project-slug')
 */
export function navigate(path) {
  if (typeof window !== 'undefined') {
    window.history.pushState({}, '', path)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
}

/**
 * Handle link clicks for client-side navigation
 * Usage: <a href="/path" onClick={handleLinkClick}>Link</a>
 */
export function handleLinkClick(e) {
  // Only handle left clicks without modifier keys
  if (
    e.button !== 0 ||
    e.metaKey ||
    e.altKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.defaultPrevented
  ) {
    return
  }

  const link = e.currentTarget
  const href = link.getAttribute('href')

  // Only handle internal links
  if (!href || href.startsWith('http') || href.startsWith('mailto:')) {
    return
  }

  e.preventDefault()
  navigate(href)
}
