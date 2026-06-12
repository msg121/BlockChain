/* ===========================
   Navbar Component
   =========================== */

import { isAuthenticated, getCurrentUser, logout } from '../utils/auth.js';

export function renderNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const user = getCurrentUser();
  const loggedIn = isAuthenticated();

  nav.innerHTML = `
    <div class="navbar" id="main-navbar">
      <a href="#" class="navbar__brand">
        <div class="navbar__brand-icon">M</div>
        <span>MSG <span class="text-gradient">Academy</span></span>
      </a>

      <button class="navbar__hamburger" id="nav-hamburger" aria-label="Toggle menu">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div class="navbar__center" id="nav-center">
        <div class="navbar__links">
          <a href="#" class="navbar__link active">Home</a>
          <a href="#about" class="navbar__link">About</a>
          <a href="#courses" class="navbar__link">Courses</a>
          <a href="#pricing" class="navbar__link">Pricing</a>
          <a href="#certification" class="navbar__link">Certification</a>
        </div>

        <div class="navbar__actions">
          ${loggedIn ? `
            <a href="#dashboard" class="btn btn-ghost btn-sm">
              <i data-lucide="layout-dashboard" style="width:16px;height:16px;"></i>
              Dashboard
            </a>
            <button class="btn btn-secondary btn-sm" id="nav-logout-btn">
              Logout
            </button>
          ` : `
            <button class="btn btn-ghost btn-sm" id="nav-login-btn">
              Login
            </button>
            <button class="btn btn-primary btn-sm" id="nav-signup-btn">
              Start Learning
            </button>
          `}
        </div>
      </div>
    </div>
  `;

  // Initialize Lucide icons in navbar
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Hamburger toggle
  const hamburger = document.getElementById('nav-hamburger');
  const center = document.getElementById('nav-center');
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    center.classList.toggle('open');
  });

  // Close mobile menu on link click
  nav.querySelectorAll('.navbar__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('open');
      center?.classList.remove('open');
    });
  });

  // Scroll effect
  const mainNav = document.getElementById('main-navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      mainNav?.classList.add('scrolled');
    } else {
      mainNav?.classList.remove('scrolled');
    }
  });

  // Auth button handlers
  document.getElementById('nav-login-btn')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('open-auth-modal', { detail: { mode: 'login' } }));
  });

  document.getElementById('nav-signup-btn')?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('open-auth-modal', { detail: { mode: 'signup' } }));
  });

  document.getElementById('nav-logout-btn')?.addEventListener('click', () => {
    logout();
    renderNavbar();
    window.location.hash = '';
  });
}
