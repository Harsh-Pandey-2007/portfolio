/**
 * Modular Project Blueprint Dock & Architecture Schema Viewer
 * Harsh Pandey Portfolio — Dynamic, easily extensible project engine.
 */

class ProjectsBlueprintDock {
  constructor() {
    this.gridContainer = document.querySelector('.blueprint-grid');
    this.filterButtons = document.querySelectorAll('.project-filter-btn');
    this.activeFilter = 'all';

    this.init();
  }

  init() {
    this.renderProjects();
    this.bindFilters();
    this.bindCardInteractions();
  }

  renderProjects() {
    if (!this.gridContainer || !window.PROJECTS_DATA) return;

    const data = window.PROJECTS_DATA;
    this.gridContainer.innerHTML = data.map(project => {
      const isCompleted = project.statusType === 'completed';
      const badgeIcon = isCompleted ? 'check-circle-2' : (project.statusType === 'rd' ? 'code' : 'compass');
      const badgeClass = isCompleted ? 'completed' : 'rd';
      
      const techTags = (project.techStack || []).map(tech => `<span class="tech-tag">${this.escapeHTML(tech)}</span>`).join('');
      
      const githubAction = project.githubUrl ? `
        <a href="${this.escapeHTML(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-link" title="View Source Code" aria-label="View ${this.escapeHTML(project.title)} on GitHub">
          <i data-lucide="github" style="width: 14px; height: 14px;"></i>
          <span>Source</span>
        </a>
      ` : '';

      const demoAction = project.demoUrl ? `
        <a href="${this.escapeHTML(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-link accent" title="View Live Demo" aria-label="View live demo for ${this.escapeHTML(project.title)}">
          <i data-lucide="external-link" style="width: 14px; height: 14px;"></i>
          <span>Live Demo</span>
        </a>
      ` : '';

      const actionsRow = (githubAction || demoAction) ? `
        <div class="project-actions-strip">
          ${githubAction}
          ${demoAction}
        </div>
      ` : '';

      return `
        <article class="blueprint-card upcoming ${badgeClass}" data-type="${this.escapeHTML(project.statusType)}" tabindex="0" aria-label="Project ${this.escapeHTML(project.id)}: ${this.escapeHTML(project.title)}">
          <div>
            <div class="blueprint-badge">
              <i data-lucide="${badgeIcon}" style="width: 12px; height: 12px;"></i>
              ${this.escapeHTML(project.status)}
            </div>
            <div class="blueprint-number">PROJECT ID // ${this.escapeHTML(project.id)}</div>
            <h3 class="blueprint-title">${this.escapeHTML(project.title)}</h3>
            <p class="blueprint-desc">${this.escapeHTML(project.description)}</p>
          </div>

          ${project.focus ? `
            <div class="blueprint-schema-spec">
              <div class="spec-row">
                <span class="spec-key">FOCUS:</span>
                <span class="spec-val">${this.escapeHTML(project.focus)}</span>
              </div>
            </div>
          ` : ''}

          <div class="blueprint-tech-stack">
            ${techTags}
          </div>

          ${actionsRow}
        </article>
      `;
    }).join('');

    // Re-initialize any dynamic Lucide icons rendered
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  bindFilters() {
    if (!this.filterButtons.length) return;

    this.filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');
        this.filterCards(filter);
      });
    });
  }

  filterCards(filter) {
    const cards = this.gridContainer.querySelectorAll('.blueprint-card');
    cards.forEach(card => {
      const type = card.getAttribute('data-type');
      if (filter === 'all' || type === filter) {
        card.style.display = 'flex';
        card.style.opacity = '1';
      } else {
        card.style.display = 'none';
      }
    });
  }

  bindCardInteractions() {
    const cards = document.querySelectorAll('.blueprint-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-4px)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
      });
    });
  }

  escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.projectsDock = new ProjectsBlueprintDock();
});
