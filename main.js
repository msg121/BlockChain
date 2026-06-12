/* ===========================
   App Main Entry Point
   =========================== */

import { router } from './router.js';
import { renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { initAuthModal } from './components/auth-modal.js';
import { initBlockchainBackground } from './components/blockchain-bg.js';

// Import Pages
import { renderHomePage, initHomePage } from './pages/home.js';
import { renderAboutPage } from './pages/about.js';
import { renderCoursesPage, initCoursesPage } from './pages/courses.js';
import { renderPricingPage, initPricingPage } from './pages/pricing.js';
import { renderCertificationPage } from './pages/certification.js';
import { renderDashboardPage } from './pages/dashboard.js';

// Import Utils
import { refreshAnimations } from './utils/animations.js';

// Initial Load Handler
function init() {
  // Render navbar & footer
  renderNavbar();
  renderFooter();

  // Initialize blockchain canvas background
  initBlockchainBackground();

  // Initialize auth modal listener
  initAuthModal();

  // Register Routes
  router.register('', renderHomePage);
  router.register('about', renderAboutPage);
  router.register('courses', renderCoursesPage);
  router.register('pricing', renderPricingPage);
  router.register('certification', renderCertificationPage);
  router.register('dashboard', renderDashboardPage);

  // 404 Route
  router.register('404', () => `
    <div style="padding: calc(var(--nav-height) + var(--space-5xl)) 0; text-align: center;">
      <h1 class="text-gradient" style="font-size: var(--fs-display);">404</h1>
      <p style="margin-bottom: var(--space-xl);">Page Not Found</p>
      <a href="#" class="btn btn-primary">Go to Home</a>
    </div>
  `);

  // Hook up page navigation initialization & animations
  router.onNavigate = (path) => {
    // Run page-specific interactive initializers
    if (path === '') {
      initHomePage();
    } else if (path === 'courses') {
      initCoursesPage();
    } else if (path === 'pricing') {
      initPricingPage();
    }

    // Initialize Lucide icons on the newly rendered page
    if (window.lucide) {
      window.lucide.createIcons();
    }

    // Refresh scroll animations
    refreshAnimations();
  };

  // Initialize Router on the main #app element
  router.init('#app');

  // Safety fallback: ensure Lucide icons render when all resources load
  window.addEventListener('load', () => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });
}

// Start application once DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
