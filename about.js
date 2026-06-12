/* ===========================
   About Page
   =========================== */

export function renderAboutPage() {
  return `
    <div class="about-page">
      <!-- Hero -->
      <section class="section" style="padding-top: calc(var(--nav-height) + var(--space-4xl));">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-blue">
              <i data-lucide="info" style="width:14px;height:14px;"></i>
              About Us
            </span>
            <h1>Meet the <span class="text-gradient">Architect</span><br/>Behind the Academy</h1>
            <p>Learn from an industry veteran who builds blockchain systems for a living.</p>
          </div>
        </div>
      </section>

      <!-- Instructor -->
      <section class="section" style="padding-top:0;">
        <div class="container">
          <div class="about-instructor reveal">
            <div class="about-instructor__photo">
              <div class="about-instructor__avatar">
                <div style="font-family:var(--font-heading);font-size:var(--fs-display);font-weight:var(--fw-extrabold);line-height:1;" class="text-gradient">MSG</div>
                <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);text-transform:uppercase;letter-spacing:0.1em;margin-top:var(--space-sm);margin-bottom:0;">Blockchain Architect</p>
              </div>
              <div class="about-instructor__glow"></div>
            </div>
            <div class="about-instructor__info">
              <h2 style="margin-bottom:var(--space-md);">MSG</h2>
              <p class="text-gradient" style="font-size:var(--fs-body-lg);font-weight:var(--fw-semibold);-webkit-text-fill-color:unset;background:none;color:var(--color-neon-blue);margin-bottom:var(--space-lg);">
                Blockchain Architect & Educator
              </p>
              <p>
                MSG is a seasoned blockchain architect with extensive experience designing
                decentralized systems for enterprises and startups alike. With a passion for
                education, MSG founded the Blockchain Certified Architect Academy to bridge
                the gap between theoretical knowledge and real-world blockchain architecture.
              </p>
              <p>
                Having worked on Layer 1 protocols, DeFi platforms, and enterprise blockchain
                solutions, MSG brings battle-tested knowledge to every course. The academy's
                curriculum is designed from actual production architecture patterns — not
                textbook theory.
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:var(--space-md);margin-top:var(--space-xl);">
                <div class="trust-badge" style="background:var(--color-bg-card);padding:10px 16px;border-radius:var(--radius-md);border:1px solid var(--color-border);">
                  <i data-lucide="code-2" style="width:16px;height:16px;color:var(--color-neon-blue);"></i>
                  10+ Years in Tech
                </div>
                <div class="trust-badge" style="background:var(--color-bg-card);padding:10px 16px;border-radius:var(--radius-md);border:1px solid var(--color-border);">
                  <i data-lucide="blocks" style="width:16px;height:16px;color:var(--color-neon-purple);"></i>
                  50+ Systems Designed
                </div>
                <div class="trust-badge" style="background:var(--color-bg-card);padding:10px 16px;border-radius:var(--radius-md);border:1px solid var(--color-border);">
                  <i data-lucide="users" style="width:16px;height:16px;color:var(--color-neon-green);"></i>
                  7,800+ Students
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Mission & Vision -->
      <section class="section" style="background: var(--color-bg-secondary);">
        <div class="container">
          <div class="grid grid-2 gap-xl">
            <div class="card reveal reveal-delay-1" style="text-align:center;">
              <div style="width:64px;height:64px;border-radius:50%;background:var(--color-neon-blue-dim);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-lg);">
                <i data-lucide="target" style="width:28px;height:28px;color:var(--color-neon-blue);"></i>
              </div>
              <h3 style="margin-bottom:var(--space-md);">Our Mission</h3>
              <p style="font-size:var(--fs-small);margin:0;">
                To democratize blockchain architecture education by providing affordable,
                industry-grade training that produces job-ready blockchain architects.
                We believe that quality blockchain education should be accessible to everyone,
                regardless of their background or location.
              </p>
            </div>
            <div class="card reveal reveal-delay-2" style="text-align:center;">
              <div style="width:64px;height:64px;border-radius:50%;background:var(--color-neon-purple-dim);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-lg);">
                <i data-lucide="eye" style="width:28px;height:28px;color:var(--color-neon-purple);"></i>
              </div>
              <h3 style="margin-bottom:var(--space-md);">Our Vision</h3>
              <p style="font-size:var(--fs-small);margin:0;">
                To become the world's leading blockchain architecture certification program,
                producing 100,000 certified architects by 2030. We envision a future where
                every organization has access to qualified blockchain architects who can
                build secure, scalable decentralized systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Certification Authority -->
      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-green">
              <i data-lucide="shield-check" style="width:14px;height:14px;"></i>
              Certification Authority
            </span>
            <h2>Our Certification <span class="text-gradient">Partners</span></h2>
            <p>Our certification is backed by two of the most respected names in blockchain education.</p>
          </div>

          <div class="grid grid-2 gap-xl">
            <div class="card reveal reveal-delay-1">
              <div style="display:flex;align-items:center;gap:var(--space-md);margin-bottom:var(--space-lg);">
                <div style="width:56px;height:56px;border-radius:var(--radius-md);background:var(--color-neon-blue-dim);display:flex;align-items:center;justify-content:center;">
                  <span style="font-family:var(--font-heading);font-weight:var(--fw-bold);color:var(--color-neon-blue);font-size:var(--fs-body-lg);">C</span>
                </div>
                <div>
                  <h3 style="font-size:var(--fs-h4);">Citadel</h3>
                  <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin:0;">Blockchain Education Authority</p>
                </div>
              </div>
              <p style="font-size:var(--fs-small);margin:0;">
                Citadel is a leading blockchain education and certification body, recognized
                globally for its rigorous standards and industry-aligned curriculum frameworks.
                Their certification stamp guarantees that graduates meet enterprise-grade competency levels.
              </p>
            </div>
            <div class="card reveal reveal-delay-2">
              <div style="display:flex;align-items:center;gap:var(--space-md);margin-bottom:var(--space-lg);">
                <div style="width:56px;height:56px;border-radius:var(--radius-md);background:var(--color-neon-purple-dim);display:flex;align-items:center;justify-content:center;">
                  <span style="font-family:var(--font-heading);font-weight:var(--fw-bold);color:var(--color-neon-purple);font-size:var(--fs-body-lg);">E</span>
                </div>
                <div>
                  <h3 style="font-size:var(--fs-h4);">Edversity</h3>
                  <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin:0;">Professional Development Platform</p>
                </div>
              </div>
              <p style="font-size:var(--fs-small);margin:0;">
                Edversity powers professional development for tech companies worldwide.
                Their verification infrastructure ensures that every certificate issued is
                tamper-proof, verifiable, and aligned with industry hiring standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Stats -->
      <section class="section" style="background: var(--color-bg-secondary);">
        <div class="container">
          <div class="stats reveal">
            <div class="stat">
              <div class="stat__number" data-count="7800">0</div>
              <div class="stat__label">Students Enrolled</div>
            </div>
            <div class="stat">
              <div class="stat__number" data-count="5">0</div>
              <div class="stat__label">Expert Courses</div>
            </div>
            <div class="stat">
              <div class="stat__number" data-count="48">0</div>
              <div class="stat__label">Course Modules</div>
            </div>
            <div class="stat">
              <div class="stat__number" data-count="96">0</div>
              <div class="stat__label">% Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}
