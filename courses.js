/* ===========================
   Courses Page
   =========================== */

import { courses } from '../utils/data.js';

export function renderCoursesPage() {
  return `
    <div class="courses-page">
      <!-- Hero -->
      <section class="section" style="padding-top: calc(var(--nav-height) + var(--space-4xl));">
        <div class="container">
          <div class="section-header reveal">
            <span class="badge badge-blue">
              <i data-lucide="book-open" style="width:14px;height:14px;"></i>
              Course Catalog
            </span>
            <h1>Master <span class="text-gradient">Blockchain Architecture</span></h1>
            <p>5 comprehensive courses designed to take you from fundamentals to enterprise-level expertise.</p>
          </div>
        </div>
      </section>

      <!-- Courses List -->
      <section class="section" style="padding-top:0;">
        <div class="container container--narrow">
          <div class="courses-list">
            ${courses.map((course, i) => `
              <div class="course-detail-card card reveal reveal-delay-${(i % 3) + 1}" id="course-${course.id}">
                <!-- Header -->
                <div class="course-detail__header">
                  <div style="display:flex;align-items:center;gap:var(--space-md);margin-bottom:var(--space-lg);">
                    <div style="width:56px;height:56px;border-radius:var(--radius-md);background:${course.color}15;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                      <i data-lucide="${course.icon}" style="width:28px;height:28px;color:${course.color};"></i>
                    </div>
                    <div>
                      <h2 style="font-size:var(--fs-h3);margin-bottom:2px;">${course.title}</h2>
                      <div style="display:flex;gap:var(--space-md);flex-wrap:wrap;">
                        <span class="badge badge-${course.difficulty === 'Beginner' ? 'green' : course.difficulty === 'Intermediate' ? 'blue' : 'purple'}">
                          ${course.difficulty}
                        </span>
                        <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);display:flex;align-items:center;gap:4px;">
                          <i data-lucide="clock" style="width:14px;height:14px;"></i> ${course.duration}
                        </span>
                        <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);display:flex;align-items:center;gap:4px;">
                          <i data-lucide="users" style="width:14px;height:14px;"></i> ${course.students.toLocaleString()} students
                        </span>
                        <span style="font-size:var(--fs-xs);color:var(--color-warning);display:flex;align-items:center;gap:4px;">
                          <i data-lucide="star" style="width:14px;height:14px;"></i> ${course.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p style="font-size:var(--fs-small);color:var(--color-text-secondary);">${course.description}</p>
                </div>

                <!-- Modules Accordion -->
                <div style="margin-top:var(--space-lg);">
                  <div class="accordion-item" data-accordion="${course.id}">
                    <button class="accordion-header">
                      <span style="display:flex;align-items:center;gap:var(--space-sm);">
                        <i data-lucide="list" style="width:18px;height:18px;color:var(--color-neon-blue);"></i>
                        ${course.modules.length} Modules
                      </span>
                      <i data-lucide="chevron-down" class="icon" style="width:18px;height:18px;"></i>
                    </button>
                    <div class="accordion-body">
                      <div class="accordion-content">
                        <div class="modules-list">
                          ${course.modules.map((mod, mi) => `
                            <div class="module-item">
                              <div class="module-number">${String(mi + 1).padStart(2, '0')}</div>
                              <span>${mod}</span>
                            </div>
                          `).join('')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Footer -->
                <div style="margin-top:var(--space-xl);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:var(--space-md);">
                  <div style="display:flex;align-items:center;gap:var(--space-sm);">
                    <i data-lucide="award" style="width:16px;height:16px;color:var(--color-neon-green);"></i>
                    <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Certificate included</span>
                  </div>
                  <button class="btn btn-primary" onclick="window.dispatchEvent(new CustomEvent('open-auth-modal', {detail:{mode:'signup'}}))">
                    <i data-lucide="play" style="width:16px;height:16px;"></i>
                    Enroll Now
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}

/**
 * Initialize accordion functionality on courses page.
 */
export function initCoursesPage() {
  document.querySelectorAll('.accordion-item').forEach((item) => {
    const header = item.querySelector('.accordion-header');
    header?.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });
}
