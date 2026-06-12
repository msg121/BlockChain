/* ===========================
   Hash-based SPA Router
   =========================== */

class Router {
  constructor() {
    this.routes = {};
    this.currentRoute = null;
    this.appEl = null;
    this.onNavigate = null;
  }

  /**
   * Register a route.
   * @param {string} path - Route hash (e.g., '', 'about', 'courses')
   * @param {Function} handler - Function that returns HTML string
   */
  register(path, handler) {
    this.routes[path] = handler;
  }

  /**
   * Initialize the router, bind to hash changes.
   * @param {string} appSelector - CSS selector for the mount element
   */
  init(appSelector) {
    this.appEl = document.querySelector(appSelector);
    window.addEventListener('hashchange', () => this.handleRoute());
    // Handle initial load
    this.handleRoute();
  }

  /**
   * Navigate to a route programmatically.
   * @param {string} path
   */
  navigate(path) {
    window.location.hash = path;
  }

  /**
   * Get current route hash.
   */
  getRoute() {
    return window.location.hash.slice(1) || '';
  }

  /**
   * Handle route change with page transition.
   */
  async handleRoute() {
    const path = this.getRoute();
    const handler = this.routes[path] || this.routes['404'];

    if (!handler || !this.appEl) return;

    // Page exit animation
    this.appEl.classList.remove('page-enter');
    this.appEl.classList.add('page-exit');

    await new Promise((resolve) => setTimeout(resolve, 200));

    // Render new page
    const content = handler();
    this.appEl.innerHTML = content;
    this.currentRoute = path;

    // Page enter animation
    this.appEl.classList.remove('page-exit');
    this.appEl.classList.add('page-enter');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Update active nav link
    this.updateActiveLink(path);

    // Fire navigate callback
    if (this.onNavigate) {
      this.onNavigate(path);
    }
  }

  /**
   * Update active state on nav links.
   */
  updateActiveLink(path) {
    document.querySelectorAll('.navbar__link').forEach((link) => {
      const href = link.getAttribute('href')?.replace('#', '') || '';
      link.classList.toggle('active', href === path);
    });
  }
}

// Singleton
export const router = new Router();
