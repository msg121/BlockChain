/* ===========================
   Footer Component
   =========================== */

export function renderFooter() {
  const footer = document.getElementById('footer-root');
  if (!footer) return;

  footer.innerHTML = `
    <div class="footer">
      <div class="footer__grid">
        <!-- Brand -->
        <div>
          <a href="#" class="navbar__brand" style="margin-bottom: var(--space-md); display: inline-flex;">
            <div class="navbar__brand-icon">M</div>
            <span>MSG <span class="text-gradient">Academy</span></span>
          </a>
          <p class="footer__brand-desc">
            Learn Blockchain Architecture. Build the Future.<br/>
            Premium blockchain certification training by MSG,<br/>
            jointly certified by Citadel & Edversity.
          </p>
          <div style="margin-top: var(--space-lg);">
            <div class="trust-badges" style="justify-content: flex-start;">
              <span class="trust-badge">
                <i data-lucide="shield-check" style="width:16px;height:16px;color:var(--color-neon-green);"></i>
                Certified
              </span>
              <span class="trust-badge">
                <i data-lucide="check-circle" style="width:16px;height:16px;color:var(--color-neon-green);"></i>
                Verified
              </span>
            </div>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h4 class="footer__heading">Platform</h4>
          <a href="#courses" class="footer__link">All Courses</a>
          <a href="#pricing" class="footer__link">Pricing</a>
          <a href="#certification" class="footer__link">Certification</a>
          <a href="#dashboard" class="footer__link">Student Portal</a>
          <a href="#about" class="footer__link">About MSG</a>
        </div>

        <!-- Resources -->
        <div>
          <h4 class="footer__heading">Resources</h4>
          <a href="#" class="footer__link">Documentation</a>
          <a href="#" class="footer__link">Blog</a>
          <a href="#" class="footer__link">Community</a>
          <a href="#" class="footer__link">FAQ</a>
          <a href="#" class="footer__link">Support</a>
        </div>

        <!-- Newsletter -->
        <div>
          <h4 class="footer__heading">Stay Updated</h4>
          <p style="color: var(--color-text-tertiary); font-size: var(--fs-small); margin-bottom: var(--space-sm);">
            Get the latest blockchain architecture insights and course updates.
          </p>
          <div class="footer__newsletter-input">
            <input type="email" placeholder="Enter your email" id="footer-email" />
            <button class="btn btn-primary btn-sm" id="footer-subscribe-btn">
              <i data-lucide="send" style="width:16px;height:16px;"></i>
            </button>
          </div>
          <p id="footer-subscribe-msg" style="font-size: var(--fs-xs); color: var(--color-neon-green); margin-top: var(--space-sm); display: none;">
            ✓ Subscribed successfully!
          </p>
        </div>
      </div>

      <!-- Bottom -->
      <div class="footer__bottom">
        <p style="color: var(--color-text-tertiary); font-size: var(--fs-xs); margin: 0;">
          © ${new Date().getFullYear()} MSG Blockchain Certified Architect Academy. All rights reserved.
        </p>
        <div class="footer__socials">
          <a class="footer__social-icon" aria-label="Twitter" href="#">
            <i data-lucide="twitter" style="width:18px;height:18px;"></i>
          </a>
          <a class="footer__social-icon" aria-label="LinkedIn" href="#">
            <i data-lucide="linkedin" style="width:18px;height:18px;"></i>
          </a>
          <a class="footer__social-icon" aria-label="GitHub" href="#">
            <i data-lucide="github" style="width:18px;height:18px;"></i>
          </a>
          <a class="footer__social-icon" aria-label="YouTube" href="#">
            <i data-lucide="youtube" style="width:18px;height:18px;"></i>
          </a>
        </div>
      </div>
    </div>
  `;

  // Newsletter subscribe
  document.getElementById('footer-subscribe-btn')?.addEventListener('click', () => {
    const email = document.getElementById('footer-email');
    const msg = document.getElementById('footer-subscribe-msg');
    if (email?.value && email.value.includes('@')) {
      msg.style.display = 'block';
      email.value = '';
      setTimeout(() => { msg.style.display = 'none'; }, 3000);
    }
  });

  if (window.lucide) window.lucide.createIcons();
}
