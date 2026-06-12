/* ===========================
   Dashboard (Student Portal) Page
   =========================== */

import { getCurrentUser, isAuthenticated } from '../utils/auth.js';
import { studentProgress, certificates, videoLectures } from '../utils/data.js';

export function renderDashboardPage() {
  if (!isAuthenticated()) {
    return `
      <div class="dashboard-page">
        <section class="section" style="padding-top: calc(var(--nav-height) + var(--space-5xl)); text-align:center; min-height:60vh; display:flex;align-items:center;">
          <div class="container">
            <div style="width:80px;height:80px;border-radius:50%;background:var(--color-neon-blue-dim);display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-xl);">
              <i data-lucide="lock" style="width:36px;height:36px;color:var(--color-neon-blue);"></i>
            </div>
            <h2 style="margin-bottom:var(--space-md);">Access Your <span class="text-gradient">Dashboard</span></h2>
            <p style="max-width:400px;margin:0 auto var(--space-xl);">
              Please login or create an account to access your courses, certificates, and progress.
            </p>
            <div style="display:flex;gap:var(--space-md);justify-content:center;">
              <button class="btn btn-primary" onclick="window.dispatchEvent(new CustomEvent('open-auth-modal', {detail:{mode:'login'}}))">
                <i data-lucide="log-in" style="width:16px;height:16px;"></i>
                Login
              </button>
              <button class="btn btn-secondary" onclick="window.dispatchEvent(new CustomEvent('open-auth-modal', {detail:{mode:'signup'}}))">
                Create Account
              </button>
            </div>
            <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-top:var(--space-lg);">
              Demo: demo@msgacademy.com / demo123
            </p>
          </div>
        </section>
      </div>
    `;
  }

  const user = getCurrentUser();

  return `
    <div class="dashboard-page">
      <section class="section" style="padding-top: calc(var(--nav-height) + var(--space-2xl));">
        <div class="container">
          <!-- Welcome Header -->
          <div class="dashboard-header reveal">
            <div>
              <h1 style="font-size:var(--fs-h2);margin-bottom:var(--space-xs);">
                Welcome back, <span class="text-gradient">${user.name}</span>
              </h1>
              <p style="font-size:var(--fs-small);color:var(--color-text-tertiary);margin:0;">
                Continue your blockchain architecture journey.
              </p>
            </div>
            <div class="dashboard-header__avatar">
              ${user.avatar || 'DS'}
            </div>
          </div>

          <!-- Stats Row -->
          <div class="dashboard-stats reveal">
            <div class="dashboard-stat-card">
              <div class="dashboard-stat-icon" style="background:var(--color-neon-blue-dim);">
                <i data-lucide="book-open" style="width:22px;height:22px;color:var(--color-neon-blue);"></i>
              </div>
              <div>
                <div style="font-family:var(--font-heading);font-size:var(--fs-h3);font-weight:var(--fw-bold);">${studentProgress.length}</div>
                <div style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Courses Active</div>
              </div>
            </div>
            <div class="dashboard-stat-card">
              <div class="dashboard-stat-icon" style="background:var(--color-neon-green-dim);">
                <i data-lucide="award" style="width:22px;height:22px;color:var(--color-neon-green);"></i>
              </div>
              <div>
                <div style="font-family:var(--font-heading);font-size:var(--fs-h3);font-weight:var(--fw-bold);">${certificates.length}</div>
                <div style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Certificates Earned</div>
              </div>
            </div>
            <div class="dashboard-stat-card">
              <div class="dashboard-stat-icon" style="background:var(--color-neon-purple-dim);">
                <i data-lucide="clock" style="width:22px;height:22px;color:var(--color-neon-purple);"></i>
              </div>
              <div>
                <div style="font-family:var(--font-heading);font-size:var(--fs-h3);font-weight:var(--fw-bold);">24h</div>
                <div style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Total Watch Time</div>
              </div>
            </div>
            <div class="dashboard-stat-card">
              <div class="dashboard-stat-icon" style="background:rgba(255,170,0,0.15);">
                <i data-lucide="flame" style="width:22px;height:22px;color:var(--color-warning);"></i>
              </div>
              <div>
                <div style="font-family:var(--font-heading);font-size:var(--fs-h3);font-weight:var(--fw-bold);">12</div>
                <div style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Day Streak</div>
              </div>
            </div>
          </div>

          <!-- Course Progress -->
          <div class="dashboard-section reveal">
            <h2 style="font-size:var(--fs-h3);margin-bottom:var(--space-xl);">
              <i data-lucide="bar-chart-3" style="width:22px;height:22px;color:var(--color-neon-blue);display:inline;vertical-align:middle;margin-right:8px;"></i>
              Course Progress
            </h2>
            <div class="dashboard-courses-grid">
              ${studentProgress.map((course) => `
                <div class="card" style="padding:var(--space-xl);">
                  <div style="display:flex;align-items:center;gap:var(--space-md);margin-bottom:var(--space-lg);">
                    <div style="width:44px;height:44px;border-radius:var(--radius-md);background:var(--color-neon-blue-dim);display:flex;align-items:center;justify-content:center;">
                      <i data-lucide="${course.icon}" style="width:22px;height:22px;color:var(--color-neon-blue);"></i>
                    </div>
                    <div style="flex:1;min-width:0;">
                      <h4 style="font-size:var(--fs-small);margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${course.title}</h4>
                      <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">
                        ${course.completedModules}/${course.totalModules} modules complete
                      </span>
                    </div>
                  </div>
                  <div class="progress-bar" style="margin-bottom:var(--space-sm);">
                    <div class="progress-bar__fill" style="width:${course.progress}%;"></div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:var(--fs-xs);color:var(--color-neon-blue);font-weight:var(--fw-semibold);">${course.progress}%</span>
                    <span style="font-size:var(--fs-xs);color:var(--color-text-tertiary);">Last: ${course.lastAccessed}</span>
                  </div>
                  <button class="btn btn-ghost btn-sm btn-full" style="margin-top:var(--space-md);">
                    <i data-lucide="play" style="width:14px;height:14px;"></i>
                    Continue
                  </button>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Certificates -->
          <div class="dashboard-section reveal">
            <h2 style="font-size:var(--fs-h3);margin-bottom:var(--space-xl);">
              <i data-lucide="award" style="width:22px;height:22px;color:var(--color-neon-green);display:inline;vertical-align:middle;margin-right:8px;"></i>
              Your Certificates
            </h2>
            ${certificates.length > 0 ? `
              <div class="dashboard-certs-grid">
                ${certificates.map((cert) => `
                  <div class="card" style="padding:var(--space-xl);border-left:3px solid var(--color-neon-green);">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:var(--space-md);">
                      <div>
                        <h4 style="font-size:var(--fs-small);margin-bottom:4px;">${cert.courseName}</h4>
                        <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin:0;">Credential: ${cert.credentialId}</p>
                      </div>
                      <span class="badge badge-green">Earned</span>
                    </div>
                    <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin-bottom:var(--space-md);">Issued: ${cert.issueDate}</p>
                    <div style="display:flex;gap:var(--space-sm);">
                      <button class="btn btn-primary btn-sm" style="flex:1;">
                        <i data-lucide="download" style="width:14px;height:14px;"></i>
                        Download
                      </button>
                      <button class="btn btn-ghost btn-sm" style="flex:1;">
                        <i data-lucide="share-2" style="width:14px;height:14px;"></i>
                        Share
                      </button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="card" style="text-align:center;padding:var(--space-2xl);">
                <i data-lucide="file-x" style="width:48px;height:48px;color:var(--color-text-tertiary);margin-bottom:var(--space-md);"></i>
                <p style="color:var(--color-text-tertiary);">Complete a course to earn your first certificate!</p>
              </div>
            `}
          </div>

          <!-- Video Lectures -->
          <div class="dashboard-section reveal">
            <h2 style="font-size:var(--fs-h3);margin-bottom:var(--space-xl);">
              <i data-lucide="play-circle" style="width:22px;height:22px;color:var(--color-neon-purple);display:inline;vertical-align:middle;margin-right:8px;"></i>
              Video Lectures
            </h2>
            <div class="dashboard-videos-grid">
              ${videoLectures.map((vid) => `
                <div class="card video-card" style="padding:0;overflow:hidden;cursor:pointer;">
                  <div class="video-card__thumbnail">
                    <div class="video-card__play">
                      <i data-lucide="play" style="width:24px;height:24px;color:white;"></i>
                    </div>
                    <span class="video-card__duration">${vid.duration}</span>
                    ${vid.watched ? '<span class="video-card__watched"><i data-lucide="check-circle" style="width:14px;height:14px;"></i></span>' : ''}
                  </div>
                  <div style="padding:var(--space-md);">
                    <h4 style="font-size:var(--fs-small);margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${vid.title}</h4>
                    <p style="font-size:var(--fs-xs);color:var(--color-text-tertiary);margin:0;">${vid.course}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

        </div>
      </section>
    </div>
  `;
}
