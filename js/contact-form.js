/**
 * ILAKKIA R — CONTACT FORM & MODAL HANDLERS
 * Form validation, Toast Dispatcher, Resume Viewer Modal & Project Details Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
  initModals();
});

/* ==========================================================================
   TOAST DISPATCHER
   ========================================================================== */
function showToast(message, type = 'success') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentElement) toast.parentElement.removeChild(toast);
    }, 400);
  }, 4000);
}

/* ==========================================================================
   CONTACT FORM VALIDATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolioContactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contactName')?.value.trim();
    const email = document.getElementById('contactEmail')?.value.trim();
    const subject = document.getElementById('contactSubject')?.value.trim();
    const message = document.getElementById('contactMessage')?.value.trim();

    if (!name || !email || !subject || !message) {
      showToast('Please fill in all required fields.', 'info');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address.', 'info');
      return;
    }

    // Success response simulation
    showToast(`Thank you, ${name}! Your message has been sent successfully.`);
    form.reset();
  });
}

/* ==========================================================================
   MODAL CONTROLLER (RESUME & PROJECT DETAILS)
   ========================================================================== */
function initModals() {
  // Resume Modal Triggers
  const openResumeBtns = document.querySelectorAll('.open-resume-modal');
  const resumeModal = document.getElementById('resumeModal');
  const closeResumeBtn = document.getElementById('closeResumeModal');

  openResumeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (resumeModal) resumeModal.classList.add('active');
    });
  });

  if (closeResumeBtn && resumeModal) {
    closeResumeBtn.addEventListener('click', () => {
      resumeModal.classList.remove('active');
    });
  }

  // Close when clicking outside modal content
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  // ESC key to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.classList.remove('active');
      });
    }
  });

  // Project Details Modal Handler
  const projectModal = document.getElementById('projectDetailsModal');
  const closeProjectModalBtn = document.getElementById('closeProjectModal');
  const projectTriggers = document.querySelectorAll('.view-project-details-btn');

  const projectDetailsContent = {
    'space-vr': {
      title: 'Immersive AR/VR Platform for Space Education',
      category: 'AR/VR & 3D Simulation',
      tech: 'C# | Unity | Unreal Engine | AR/VR | 3D Simulation',
      desc: 'An immersive AR/VR platform designed for space education through interactive 3D simulations and user-centric environments.',
      highlights: [
        'Developed interactive 3D simulation scenes using C#, Unity and Unreal Engine',
        'Enabled high-fidelity real-time planetary visualizations and orbital mechanics',
        'Engineered intuitive user-centric educational workflows with tactile physics feedback',
        'Recognized with 3rd Prize at Innovathon 4.0'
      ]
    },
    'rfm-analysis': {
      title: 'RFM Customer Segmentation Analysis',
      category: 'Data Analytics & Business Intelligence',
      tech: 'Python | Excel | Power BI',
      desc: 'Performed comprehensive RFM analysis to segment customer records based on purchasing behavior and identify high-value customer clusters for targeted optimization.',
      highlights: [
        'Segmented customer databases into Recency, Frequency, and Monetary cohorts',
        'Identified high-value VIP customer clusters to drive targeted marketing retention',
        'Designed interactive Power BI visual dashboards for executive reporting',
        'Delivered actionable insights to minimize customer churn and maximize lifetime value'
      ]
    }
  };

  projectTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.dataset.project;
      const details = projectDetailsContent[projId];
      if (!details || !projectModal) return;

      const titleElem = document.getElementById('projectModalTitle');
      const bodyElem = document.getElementById('projectModalBody');

      if (titleElem) titleElem.textContent = details.title;
      if (bodyElem) {
        bodyElem.innerHTML = `
          <div style="font-family: var(--font-mono); font-size: 0.82rem; color: var(--cyan-primary); margin-bottom: 0.5rem;">
            ${details.category}
          </div>
          <p style="margin-bottom: 1.25rem; font-size: 1rem; color: var(--text-secondary); line-height: 1.7;">
            ${details.desc}
          </p>
          <h5 style="font-size: 0.95rem; color: #fff; margin-bottom: 0.75rem; text-transform: uppercase; font-family: var(--font-mono);">
            Key Project Highlights
          </h5>
          <ul style="list-style: disc; padding-left: 1.25rem; color: #cbd5e1; font-size: 0.92rem; line-height: 1.8; margin-bottom: 1.5rem;">
            ${details.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>
          <div style="font-family: var(--font-mono); font-size: 0.8rem; color: #94a3b8; border-top: 1px solid var(--border-subtle); padding-top: 1rem;">
            <strong>Tech Stack:</strong> <span style="color: var(--text-cyan);">${details.tech}</span>
          </div>
        `;
      }

      projectModal.classList.add('active');
    });
  });

  if (closeProjectModalBtn && projectModal) {
    closeProjectModalBtn.addEventListener('click', () => {
      projectModal.classList.remove('active');
    });
  }
}
