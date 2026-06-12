/* ===========================
   Home Page
   =========================== */

import { courses, testimonials, benefits, whyBlockchain, pricingPlans } from '../utils/data.js';

export function renderHomePage() {
  return `
    <div class="home-page">
      <!-- ========== HERO ========== -->
      <section class="hero">
        <div class="container">
          <div class="hero__content">
            <div class="hero__badge animate-fade-in-up">
              <span class="badge badge-blue">
                <i data-lucide="award" style="width:14px;height:14px;"></i>
                Citadel & Edversity Certified
              </span>
            </div>
            <h1 class="hero__title animate-fade-in-up" style="animation-delay: 0.1s;">
              Become a Certified<br/>
              <span class="text-gradient">Blockchain Architect</span><br/>
              with MSG
            </h1>
            <p class="hero__subtitle animate-fade-in-up" style="animation-delay: 0.2s;">
              Master Blockchain Architecture with Industry-Level Certified Training.
              Build the decentralized systems of tomorrow.
            </p>
            <div class="hero__actions animate-fade-in-up" style="animation-delay: 0.3s;">
              <a href="#courses" class="btn btn-primary btn-lg">
                <i data-lucide="play" style="width:18px;height:18px;"></i>
                Start Learning
              </a>
              <a href="#pricing" class="btn btn-purple btn-lg">
                <i data-lucide="crown" style="width:18px;height:18px;"></i>
                Subscribe Now — $10/mo
              </a>
            </div>
            <div class="hero__trust animate-fade-in-up" style="animation-delay: 0.4s;">
              <div class="trust-badges">
                <span class="trust-badge">
                  <i data-lucide="shield-check" style="width:16px;height:16px;color:var(--color-neon-green);"></i>
                  Industry Certified
                </span>
                <span class="trust-badge">
                  <i data-lucide="users" style="width:16px;height:16px;color:var(--color-neon-blue);"></i>
                  7,800+ Students
                </span>
                <span class="trust-badge">
                  <i data-lucide="star" style="width:16px;height:16px;color:var(--color-warning);"></i>
                  4.9 Rating
                </span>
              </div>
            </div>
          </div>
        </div>
        <div class="hero__glow hero__glow--left"></div>
        <div class="hero__glow hero__glow--right"></div>
      </section>

      <!-- ========== WHY BLOCKCHAIN ========== -->
      <section class="section" style="background: var(--color-bg-secondary);">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-purple">
              <i data-lucide="trending-up" style="width:14px;height:14px;"></i>
              Why It Matters
            </span>
            <h2>Why Blockchain Architecture<br/><span class="text-gradient">Matters Now</span></h2>
            <p>The blockchain industry is exploding. Skilled architects are the most in-demand professionals in Web3.</p>
          </div>

          <div class="grid grid-3 gap-xl">
            ${whyBlockchain.map((item, i) => `
              <div class="card reveal reveal-delay-${i + 1}">
                <div style="width:56px;height:56px;border-radius:var(--radius-md);background:var(--color-neon-blue-dim);display:flex;align-items:center;justify-content:center;margin-bottom:var(--space-lg);">
                  <i data-lucide="${item.icon}" style="width:28px;height:28px;color:var(--color-neon-blue);"></i>
                </div>
                <h3 style="font-size:var(--fs-h4);margin-bottom:var(--space-sm);">${item.title}</h3>
                <p style="font-size:var(--fs-small);margin-bottom:var(--space-lg);">${item.description}</p>
                <div style="display:flex;align-items:baseline;gap:var(--space-sm);">
                  <span style="font-family:var(--font-heading);font-size:var(--fs-h2);font-weight:var(--fw-extrabold);" class="text-gradient">${item.stat}</span>
                  <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);text-transform:uppercase;letter-spacing:0.05em;">${item.statLabel}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ========== COURSE OVERVIEW ========== -->
      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-blue">
              <i data-lucide="book-open" style="width:14px;height:14px;"></i>
              Course Catalog
            </span>
            <h2>Comprehensive <span class="text-gradient">Curriculum</span></h2>
            <p>5 expert-crafted courses covering every aspect of blockchain architecture.</p>
          </div>

          <div class="courses-scroll">
            ${courses.map((course, i) => `
              <div class="card course-card reveal reveal-delay-${(i % 3) + 1}" style="border-left: 3px solid ${course.color};">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:var(--space-lg);">
                  <div style="width:48px;height:48px;border-radius:var(--radius-md);background:${course.color}15;display:flex;align-items:center;justify-content:center;">
                    <i data-lucide="${course.icon}" style="width:24px;height:24px;color:${course.color};"></i>
                  </div>
                  <span class="badge badge-${course.difficulty === 'Beginner' ? 'green' : course.difficulty === 'Intermediate' ? 'blue' : 'purple'}">
                    ${course.difficulty}
                  </span>
                </div>
                <h3 style="font-size:var(--fs-h4);margin-bottom:var(--space-sm);">${course.title}</h3>
                <p style="font-size:var(--fs-small);margin-bottom:var(--space-lg);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${course.description}</p>
                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:var(--space-md);border-top:1px solid var(--color-border);">
                  <div style="display:flex;gap:var(--space-lg);">
                    <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);display:flex;align-items:center;gap:4px;">
                      <i data-lucide="clock" style="width:14px;height:14px;"></i> ${course.duration}
                    </span>
                    <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);display:flex;align-items:center;gap:4px;">
                      <i data-lucide="users" style="width:14px;height:14px;"></i> ${course.students.toLocaleString()}
                    </span>
                  </div>
                  <a href="#courses" class="btn btn-ghost btn-sm" style="padding:8px 16px;font-size:var(--fs-xs);">View →</a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ========== CERTIFICATION ========== -->
      <section class="section" style="background: var(--color-bg-secondary);">
        <div class="container">
          <div class="cert-section reveal">
            <div class="cert-section__info">
              <span class="badge badge-green">
                <i data-lucide="award" style="width:14px;height:14px;"></i>
                Joint Certification
              </span>
              <h2 style="margin-top:var(--space-md);">Citadel & Edversity<br/><span class="text-gradient">Combined Certification</span></h2>
              <p style="margin-top:var(--space-md);">
                Our certification is jointly issued by Citadel and Edversity — two leaders in
                blockchain education and professional development. This credential is recognized
                by top tech companies worldwide.
              </p>
              <div style="margin-top:var(--space-xl);display:flex;flex-wrap:wrap;gap:var(--space-md);">
                <div class="trust-badge" style="background:var(--color-bg-card);padding:12px 20px;border-radius:var(--radius-md);border:1px solid var(--color-border);">
                  <i data-lucide="check-circle" style="width:18px;height:18px;color:var(--color-neon-green);"></i>
                  Globally Recognized
                </div>
                <div class="trust-badge" style="background:var(--color-bg-card);padding:12px 20px;border-radius:var(--radius-md);border:1px solid var(--color-border);">
                  <i data-lucide="check-circle" style="width:18px;height:18px;color:var(--color-neon-green);"></i>
                  Verifiable on Blockchain
                </div>
                <div class="trust-badge" style="background:var(--color-bg-card);padding:12px 20px;border-radius:var(--radius-md);border:1px solid var(--color-border);">
                  <i data-lucide="check-circle" style="width:18px;height:18px;color:var(--color-neon-green);"></i>
                  LinkedIn Badge
                </div>
              </div>
            </div>
            <div class="cert-section__preview">
              <div class="cert-preview-card animate-float">
                <div class="cert-preview-inner">
                  <div style="text-align:center;padding:var(--space-2xl);">
                    <div style="display:flex;justify-content:center;gap:var(--space-xl);margin-bottom:var(--space-lg);">
                      <div style="font-family:var(--font-heading);font-weight:var(--fw-bold);color:var(--color-neon-blue);font-size:var(--fs-small);">CITADEL</div>
                      <div style="color:var(--color-text-tertiary);">×</div>
                      <div style="font-family:var(--font-heading);font-weight:var(--fw-bold);color:var(--color-neon-purple);font-size:var(--fs-small);">EDVERSITY</div>
                    </div>
                    <div class="divider" style="margin:var(--space-md) auto;"></div>
                    <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:var(--space-sm);">Certificate of Completion</p>
                    <h3 style="font-size:var(--fs-h3);margin-bottom:var(--space-sm);" class="text-gradient">Certified Blockchain Architect</h3>
                    <p style="font-size:var(--fs-small);color:var(--color-text-secondary);margin-bottom:var(--space-lg);">MSG Program</p>
                    <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Awarded to [Your Name]</p>
                    <div class="divider" style="margin:var(--space-lg) auto;"></div>
                    <div style="display:flex;justify-content:center;gap:var(--space-2xl);">
                      <div>
                        <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Credential ID</p>
                        <p style="font-size:var(--fs-xs);color:var(--color-neon-blue);margin:0;">MSG-BCA-XXXX</p>
                      </div>
                      <div>
                        <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Issue Date</p>
                        <p style="font-size:var(--fs-xs);color:var(--color-neon-blue);margin:0;">${new Date().toLocaleDateString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ========== BENEFITS ========== -->
      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-blue">
              <i data-lucide="gift" style="width:14px;height:14px;"></i>
              Student Benefits
            </span>
            <h2>Everything You Need to <span class="text-gradient">Succeed</span></h2>
            <p>Our platform provides the tools, community, and certification to launch your blockchain career.</p>
          </div>

          <div class="grid grid-3 gap-xl">
            ${benefits.map((b, i) => `
              <div class="card reveal reveal-delay-${(i % 3) + 1}" style="text-align:center;">
                <div style="width:64px;height:64px;border-radius:50%;background:var(--gradient-primary);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-lg);">
                  <i data-lucide="${b.icon}" style="width:28px;height:28px;color:white;"></i>
                </div>
                <h4 style="margin-bottom:var(--space-sm);">${b.title}</h4>
                <p style="font-size:var(--fs-small);margin:0;">${b.description}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ========== TESTIMONIALS ========== -->
      <section class="section" style="background: var(--color-bg-secondary);">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-purple">
              <i data-lucide="message-circle" style="width:14px;height:14px;"></i>
              Student Stories
            </span>
            <h2>What Our <span class="text-gradient">Students Say</span></h2>
            <p>Join thousands of professionals who transformed their careers with MSG Academy.</p>
          </div>

          <div class="testimonial-carousel reveal" id="testimonial-carousel">
            <div class="testimonial-track" id="testimonial-track">
              ${testimonials.map((t) => `
                <div class="testimonial-slide">
                  <div class="testimonial-card">
                    <div class="testimonial-card__quote">${t.quote}</div>
                    <div class="testimonial-card__author">
                      <div class="testimonial-card__avatar">${t.avatar}</div>
                      <div>
                        <div class="testimonial-card__name">${t.name}</div>
                        <div class="testimonial-card__role">${t.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="carousel-controls">
              <button class="carousel-btn" id="carousel-prev">
                <i data-lucide="chevron-left" style="width:20px;height:20px;"></i>
              </button>
              <button class="carousel-btn" id="carousel-next">
                <i data-lucide="chevron-right" style="width:20px;height:20px;"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- ========== PRICING ========== -->
      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-green">
              <i data-lucide="tag" style="width:14px;height:14px;"></i>
              Simple Pricing
            </span>
            <h2>Invest in Your <span class="text-gradient">Future</span></h2>
            <p>Affordable plans to access world-class blockchain architecture education.</p>
          </div>

          <div class="pricing-grid reveal">
            ${pricingPlans.map((plan) => `
              <div class="pricing-card ${plan.featured ? 'featured' : ''}">
                ${plan.badge ? `<div class="pricing-card__popular"><span class="badge badge-blue">${plan.badge}</span></div>` : ''}
                <p class="pricing-card__name">${plan.name}</p>
                <div class="pricing-card__price">
                  ${plan.originalPrice ? `<span style="text-decoration:line-through;color:var(--color-text-tertiary);font-size:var(--fs-body);margin-right:8px;">$${plan.originalPrice}</span>` : ''}
                  <span class="text-gradient">$${plan.price}</span>
                  <span>${plan.period}</span>
                </div>
                <p class="pricing-card__desc">${plan.description}</p>
                <div class="pricing-card__features">
                  ${plan.features.map((f) => `
                    <div class="pricing-card__feature">
                      <i data-lucide="check" style="width:16px;height:16px;color:var(--color-neon-green);"></i>
                      ${f}
                    </div>
                  `).join('')}
                </div>
                <button class="btn ${plan.featured ? 'btn-primary' : 'btn-secondary'} btn-full" onclick="window.location.hash='pricing'">
                  ${plan.cta}
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- ========== CTA ========== -->
      <section class="section cta-section">
        <div class="container" style="text-align:center;">
          <div class="reveal">
            <h2 style="margin-bottom:var(--space-md);">Ready to Build the <span class="text-gradient">Future</span>?</h2>
            <p style="max-width:600px;margin:0 auto var(--space-xl);">
              Join 7,800+ students and become a certified blockchain architect.
              Your journey starts today.
            </p>
            <div style="display:flex;gap:var(--space-md);justify-content:center;flex-wrap:wrap;">
              <a href="#courses" class="btn btn-primary btn-lg">
                <i data-lucide="rocket" style="width:18px;height:18px;"></i>
                Start Your Journey
              </a>
              <a href="#about" class="btn btn-secondary btn-lg">
                Learn More
              </a>
            </div>
          </div>
        </div>
        <div class="hero__glow hero__glow--left" style="bottom:0;top:auto;"></div>
        <div class="hero__glow hero__glow--right" style="bottom:0;top:auto;"></div>
      </section>
    </div>
  `;
}

/**
 * Initialize home page interactive elements after rendering.
 */
export function initHomePage() {
  // Testimonial carousel
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');

  if (track && prevBtn && nextBtn) {
    let currentSlide = 0;
    const slides = track.querySelectorAll('.testimonial-slide');

    function getVisibleSlides() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }

    function updateCarousel() {
      const visible = getVisibleSlides();
      const maxSlide = Math.max(0, slides.length - visible);
      currentSlide = Math.min(currentSlide, maxSlide);
      const offset = (currentSlide * 100) / visible;
      track.style.transform = `translateX(-${offset}%)`;
    }

    prevBtn.addEventListener('click', () => {
      currentSlide = Math.max(0, currentSlide - 1);
      updateCarousel();
    });

    nextBtn.addEventListener('click', () => {
      const visible = getVisibleSlides();
      const maxSlide = Math.max(0, slides.length - visible);
      currentSlide = Math.min(maxSlide, currentSlide + 1);
      updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);
  }
}
