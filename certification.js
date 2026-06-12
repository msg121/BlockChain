/* ===========================
   Certification Page
   =========================== */

export function renderCertificationPage() {
  return `
    <div class="certification-page">
      <!-- Hero -->
      <section class="section" style="padding-top: calc(var(--nav-height) + var(--space-4xl));">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-green">
              <i data-lucide="award" style="width:14px;height:14px;"></i>
              Certification
            </span>
            <h1>Certified Blockchain Architect<br/><span class="text-gradient">MSG Program</span></h1>
            <p>Citadel & Edversity Joint Certification — Recognized Worldwide</p>
          </div>
        </div>
      </section>

      <!-- Certificate Preview -->
      <section class="section" style="padding-top:0;">
        <div class="container">
          <div class="cert-showcase reveal">
            <!-- Certificate -->
            <div class="cert-full-preview animate-glow-pulse">
              <div class="cert-document">
                <div class="cert-document__border">
                  <div class="cert-document__inner">
                    <!-- Header Logos -->
                    <div style="display:flex;justify-content:center;align-items:center;gap:var(--space-2xl);margin-bottom:var(--space-xl);">
                      <div class="cert-logo">
                        <div style="width:48px;height:48px;border-radius:50%;background:var(--color-neon-blue-dim);display:flex;align-items:center;justify-content:center;border:2px solid rgba(0,212,255,0.3);">
                          <span style="font-family:var(--font-heading);font-weight:var(--fw-bold);color:var(--color-neon-blue);font-size:var(--fs-body-lg);">C</span>
                        </div>
                        <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-top:4px;">Citadel</span>
                      </div>
                      <div style="width:1px;height:40px;background:var(--color-border);"></div>
                      <div style="text-align:center;">
                        <div style="font-family:var(--font-heading);font-weight:var(--fw-bold);color:var(--color-neon-blue);font-size:var(--fs-body-lg);">MSG</div>
                        <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Academy</span>
                      </div>
                      <div style="width:1px;height:40px;background:var(--color-border);"></div>
                      <div class="cert-logo">
                        <div style="width:48px;height:48px;border-radius:50%;background:var(--color-neon-purple-dim);display:flex;align-items:center;justify-content:center;border:2px solid rgba(123,47,247,0.3);">
                          <span style="font-family:var(--font-heading);font-weight:var(--fw-bold);color:var(--color-neon-purple);font-size:var(--fs-body-lg);">E</span>
                        </div>
                        <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-top:4px;">Edversity</span>
                      </div>
                    </div>

                    <!-- Title -->
                    <p style="font-size:var(--fs-xs);text-transform:uppercase;letter-spacing:0.2em;color:var(--color-text-tertiary);margin-bottom:var(--space-sm);">Certificate of Achievement</p>
                    <div class="divider" style="margin:var(--space-md) auto;"></div>
                    <h2 style="font-size:var(--fs-h2);margin-bottom:var(--space-xs);" class="text-gradient">Certified Blockchain Architect</h2>
                    <p style="font-size:var(--fs-body);color:var(--color-text-secondary);margin-bottom:var(--space-xl);">MSG Program — Citadel & Edversity Joint Certification</p>

                    <!-- Recipient -->
                    <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:var(--space-xs);">This certifies that</p>
                    <h3 style="font-size:var(--fs-h3);font-weight:var(--fw-bold);margin-bottom:var(--space-lg);">[Your Name Here]</h3>

                    <p style="font-size:var(--fs-small);color:var(--color-text-secondary);max-width:500px;margin:0 auto var(--space-xl);">
                      has successfully completed the blockchain architecture certification program
                      and demonstrated proficiency in designing, building, and deploying
                      decentralized systems at an enterprise level.
                    </p>

                    <div class="divider" style="margin:var(--space-lg) auto;"></div>

                    <!-- Footer details -->
                    <div style="display:flex;justify-content:center;gap:var(--space-3xl);flex-wrap:wrap;">
                      <div style="text-align:center;">
                        <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:2px;">Credential ID</p>
                        <p style="font-size:var(--fs-small);color:var(--color-neon-blue);font-family:var(--font-heading);margin:0;">MSG-BCA-2026-XXXXX</p>
                      </div>
                      <div style="text-align:center;">
                        <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:2px;">Issue Date</p>
                        <p style="font-size:var(--fs-small);color:var(--color-neon-blue);font-family:var(--font-heading);margin:0;">${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                      </div>
                      <div style="text-align:center;">
                        <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:2px;">Validity</p>
                        <p style="font-size:var(--fs-small);color:var(--color-neon-green);font-family:var(--font-heading);margin:0;">Lifetime</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- How Certification Works -->
      <section class="section" style="background: var(--color-bg-secondary);">
        <div class="container">
          <div class="section-header reveal">
            <h2>How to Get <span class="text-gradient">Certified</span></h2>
            <p>A clear, structured path to earning your blockchain architect certification.</p>
          </div>

          <div class="cert-steps reveal">
            ${[
              { icon: 'user-plus', title: 'Subscribe', desc: 'Join the academy with a monthly or yearly subscription plan.' },
              { icon: 'book-open', title: 'Learn', desc: 'Complete all course modules with hands-on projects and assessments.' },
              { icon: 'check-square', title: 'Pass Assessment', desc: 'Score 80% or above on the final architecture assessment.' },
              { icon: 'award', title: 'Get Certified', desc: 'Receive your Citadel & Edversity joint digital certificate.' },
            ].map((step, i) => `
              <div class="cert-step">
                <div class="cert-step__number">${i + 1}</div>
                <div class="cert-step__icon">
                  <i data-lucide="${step.icon}" style="width:24px;height:24px;color:var(--color-neon-blue);"></i>
                </div>
                <h4 style="margin-bottom:var(--space-xs);">${step.title}</h4>
                <p style="font-size:var(--fs-small);margin:0;color:var(--color-text-secondary);">${step.desc}</p>
                ${i < 3 ? '<div class="cert-step__connector"></div>' : ''}
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- Trust Section -->
      <section class="section">
        <div class="container" style="text-align:center;">
          <div class="section-header reveal">
            <h2>Trusted by <span class="text-gradient">Industry Leaders</span></h2>
          </div>
          <div class="grid grid-4 gap-xl reveal">
            ${[
              { icon: 'shield-check', label: 'Industry Certified' },
              { icon: 'globe', label: 'Globally Recognized' },
              { icon: 'link', label: 'Blockchain Verified' },
              { icon: 'badge-check', label: 'Employer Approved' },
            ].map((b) => `
              <div class="card" style="text-align:center;padding:var(--space-xl);">
                <div style="width:48px;height:48px;border-radius:50%;background:var(--color-neon-green-dim);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-md);">
                  <i data-lucide="${b.icon}" style="width:22px;height:22px;color:var(--color-neon-green);"></i>
                </div>
                <p style="font-size:var(--fs-small);font-weight:var(--fw-semibold);margin:0;">${b.label}</p>
              </div>
            `).join('')}
          </div>

          <div class="reveal" style="margin-top:var(--space-3xl);">
            <a href="#pricing" class="btn btn-primary btn-lg">
              <i data-lucide="rocket" style="width:18px;height:18px;"></i>
              Start Your Certification Journey
            </a>
          </div>
        </div>
      </section>
    </div>
  `;
}
