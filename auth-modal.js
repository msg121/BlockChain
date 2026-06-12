/* ===========================
   Auth Modal Component
   =========================== */

import { login, signup } from '../utils/auth.js';
import { renderNavbar } from './navbar.js';

let currentMode = 'login';

export function initAuthModal() {
  // Listen for open event
  window.addEventListener('open-auth-modal', (e) => {
    currentMode = e.detail?.mode || 'login';
    openModal();
  });
}

function openModal() {
  const root = document.getElementById('auth-modal-root');
  if (!root) return;

  root.innerHTML = `
    <div class="modal-overlay active" id="auth-overlay">
      <div class="modal">
        <button class="modal__close" id="auth-close">&times;</button>

        <!-- Toggle tabs -->
        <div class="toggle-tabs">
          <button class="toggle-tab ${currentMode === 'login' ? 'active' : ''}" data-mode="login">Login</button>
          <button class="toggle-tab ${currentMode === 'signup' ? 'active' : ''}" data-mode="signup">Sign Up</button>
        </div>

        <h3 class="modal__title" id="auth-title">
          ${currentMode === 'login' ? 'Welcome Back' : 'Create Account'}
        </h3>
        <p class="modal__subtitle" id="auth-subtitle">
          ${currentMode === 'login'
            ? 'Login to access your courses and dashboard'
            : 'Start your blockchain architecture journey today'}
        </p>

        <form id="auth-form">
          ${currentMode === 'signup' ? `
            <div class="form-group">
              <label class="form-label" for="auth-name">Full Name</label>
              <input class="form-input" type="text" id="auth-name" placeholder="John Doe" required />
            </div>
          ` : ''}

          <div class="form-group">
            <label class="form-label" for="auth-email">Email Address</label>
            <input class="form-input" type="email" id="auth-email" placeholder="you@example.com" required />
          </div>

          <div class="form-group">
            <label class="form-label" for="auth-password">Password</label>
            <input class="form-input" type="password" id="auth-password" placeholder="••••••••" required minlength="6" />
          </div>

          <p class="form-error" id="auth-error" style="display:none;"></p>

          <button type="submit" class="btn btn-primary btn-full" style="margin-top: var(--space-md);">
            ${currentMode === 'login' ? 'Login' : 'Create Account'}
          </button>
        </form>

        <p style="text-align: center; margin-top: var(--space-lg); font-size: var(--fs-xs); color: var(--color-text-tertiary);">
          ${currentMode === 'login'
            ? 'Demo: demo@msgacademy.com / demo123'
            : 'By signing up, you agree to our Terms of Service'}
        </p>
      </div>
    </div>
  `;

  // Bind events
  document.getElementById('auth-close')?.addEventListener('click', closeModal);
  document.getElementById('auth-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'auth-overlay') closeModal();
  });

  // Tab toggle
  root.querySelectorAll('.toggle-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentMode = tab.getAttribute('data-mode');
      openModal(); // Re-render
    });
  });

  // Form submit
  document.getElementById('auth-form')?.addEventListener('submit', handleSubmit);
}

function handleSubmit(e) {
  e.preventDefault();

  const email = document.getElementById('auth-email')?.value;
  const password = document.getElementById('auth-password')?.value;
  const errorEl = document.getElementById('auth-error');

  let result;

  if (currentMode === 'signup') {
    const name = document.getElementById('auth-name')?.value;
    if (!name) {
      errorEl.textContent = 'Please enter your name.';
      errorEl.style.display = 'block';
      return;
    }
    result = signup(name, email, password);
  } else {
    result = login(email, password);
  }

  if (result.success) {
    closeModal();
    renderNavbar();
    // If signing up, go to dashboard
    if (currentMode === 'signup') {
      window.location.hash = 'dashboard';
    }
  } else {
    errorEl.textContent = result.error;
    errorEl.style.display = 'block';
  }
}

function closeModal() {
  const root = document.getElementById('auth-modal-root');
  const overlay = document.getElementById('auth-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    setTimeout(() => {
      root.innerHTML = '';
    }, 300);
  }
}
