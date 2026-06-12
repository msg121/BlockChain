/* ===========================
   Pricing Page
   =========================== */

import { pricingPlans } from '../utils/data.js';

export function renderPricingPage() {
  const faqItems = [
    {
      q: 'What happens after I subscribe?',
      a: 'You get instant access to all courses, community forums, and resources. Start learning immediately from any device.',
    },
    {
      q: 'Can I cancel anytime?',
      a: 'Absolutely. There are no contracts or cancellation fees. Cancel anytime from your dashboard.',
    },
    {
      q: 'How do I earn my certification?',
      a: 'Complete all modules in a course and pass the final assessment. Your certificate is issued jointly by Citadel & Edversity.',
    },
    {
      q: 'Do you offer team/enterprise pricing?',
      a: 'Yes! Contact us at enterprise@msgacademy.com for custom pricing for teams of 5 or more.',
    },
    {
      q: 'What payment methods do you accept?',
      a: 'We accept all major credit cards via Stripe, and PayPal. Enterprise customers can pay via invoice.',
    },
    {
      q: 'Is there a free trial?',
      a: 'We offer a 7-day money-back guarantee. If you\'re not satisfied within 7 days, get a full refund.',
    },
  ];

  return `
    <div class="pricing-page">
      <!-- Hero -->
      <section class="section" style="padding-top: calc(var(--nav-height) + var(--space-4xl));">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-green">
              <i data-lucide="tag" style="width:14px;height:14px;"></i>
              Pricing
            </span>
            <h1>Simple, Transparent <span class="text-gradient">Pricing</span></h1>
            <p>One subscription. Full access. No hidden fees. Cancel anytime.</p>
          </div>
        </div>
      </section>

      <!-- Plans -->
      <section class="section" style="padding-top:0;">
        <div class="container">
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
                <button class="btn ${plan.featured ? 'btn-primary' : 'btn-secondary'} btn-full" onclick="window.dispatchEvent(new CustomEvent('open-auth-modal', {detail:{mode:'signup'}}))">
                  ${plan.cta}
                </button>
              </div>
            `).join('')}
          </div>

          <!-- Payment methods -->
          <div class="reveal" style="text-align:center;margin-top:var(--space-2xl);">
            <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:var(--space-md);">Secure payment powered by</p>
            <div style="display:flex;justify-content:center;gap:var(--space-2xl);align-items:center;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:var(--space-sm);color:var(--color-text-secondary);">
                <i data-lucide="credit-card" style="width:24px;height:24px;"></i>
                <span style="font-weight:var(--fw-semibold);">Stripe</span>
              </div>
              <div style="display:flex;align-items:center;gap:var(--space-sm);color:var(--color-text-secondary);">
                <i data-lucide="wallet" style="width:24px;height:24px;"></i>
                <span style="font-weight:var(--fw-semibold);">PayPal</span>
              </div>
              <div style="display:flex;align-items:center;gap:var(--space-sm);color:var(--color-text-secondary);">
                <i data-lucide="shield-check" style="width:24px;height:24px;"></i>
                <span style="font-weight:var(--fw-semibold);">256-bit SSL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="section" style="background: var(--color-bg-secondary);">
        <div class="container container--narrow">
          <div class="section-header reveal">
            <span class="badge badge-purple">
              <i data-lucide="help-circle" style="width:14px;height:14px;"></i>
              FAQ
            </span>
            <h2>Frequently Asked <span class="text-gradient">Questions</span></h2>
          </div>

          <div class="reveal">
            ${faqItems.map((faq, i) => `
              <div class="accordion-item" data-faq="${i}">
                <button class="accordion-header">
                  <span>${faq.q}</span>
                  <i data-lucide="chevron-down" class="icon" style="width:18px;height:18px;"></i>
                </button>
                <div class="accordion-body">
                  <div class="accordion-content">${faq.a}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Money-back guarantee -->
      <section class="section">
        <div class="container" style="text-align:center;">
          <div class="card card-glass reveal" style="max-width:640px;margin:0 auto;text-align:center;">
            <div style="width:72px;height:72px;border-radius:50%;background:var(--color-neon-green-dim);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-lg);">
              <i data-lucide="shield" style="width:32px;height:32px;color:var(--color-neon-green);"></i>
            </div>
            <h3 style="margin-bottom:var(--space-sm);">7-Day Money-Back Guarantee</h3>
            <p style="font-size:var(--fs-small);margin:0;">
              Try our platform risk-free. If you're not completely satisfied within 7 days,
              we'll refund your payment — no questions asked.
            </p>
          </div>
        </div>
      </section>
    </div>
  `;
}

/**
 * Initialize pricing page accordion.
 */
export function initPricingPage() {
  document.querySelectorAll('.accordion-item[data-faq]').forEach((item) => {
    const header = item.querySelector('.accordion-header');
    header?.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });
}
