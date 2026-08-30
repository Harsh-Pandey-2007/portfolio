/**
 * Skills Constellation & Domain Interactivity
 * Categorized clusters without fake percentage bars or progress meters.
 */

class SkillsConstellation {
  constructor() {
    this.filterBtns = document.querySelectorAll('.skill-filter-btn');
    this.clusters = document.querySelectorAll('.skill-cluster-card');
    this.pills = document.querySelectorAll('.skill-pill');

    // Ecosystem relationship graph
    this.relationships = {
      'c++': ['c', 'dsa', 'cybersecurity'],
      'c': ['c++', 'dsa'],
      'python': ['cybersecurity', 'ethical-hacking', 'postgresql', 'git'],
      'javascript': ['html', 'css', 'git'],
      'html': ['css', 'javascript'],
      'css': ['html', 'javascript'],
      'dsa': ['c++', 'c', 'python'],
      'postgresql': ['rdbms', 'python', 'c++'],
      'rdbms': ['postgresql'],
      'git': ['github'],
      'github': ['git'],
      'canva': [],
      'cybersecurity': ['ethical-hacking', 'c++', 'python', 'dsa'],
      'ethical-hacking': ['cybersecurity', 'python', 'c++']
    };

    this.init();
  }

  init() {
    this.bindFilters();
    this.bindPillInteractions();
  }

  bindFilters() {
    this.filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');
        this.filterCategory(category);
      });
    });
  }

  filterCategory(category) {
    this.clusters.forEach(cluster => {
      const clusterCat = cluster.getAttribute('data-category');
      if (category === 'all' || clusterCat === category) {
        cluster.style.display = 'block';
        cluster.style.opacity = '1';
        cluster.style.transform = 'translateY(0)';
      } else {
        cluster.style.display = 'none';
      }
    });
  }

  bindPillInteractions() {
    this.pills.forEach(pill => {
      const skillKey = pill.getAttribute('data-skill');

      pill.addEventListener('mouseenter', () => {
        this.highlightRelated(skillKey);
      });

      pill.addEventListener('mouseleave', () => {
        this.clearHighlights();
      });
    });
  }

  highlightRelated(skillKey) {
    const related = this.relationships[skillKey] || [];
    this.pills.forEach(pill => {
      const key = pill.getAttribute('data-skill');
      if (key === skillKey || related.includes(key)) {
        pill.classList.add('highlighted');
      } else {
        pill.style.opacity = '0.35';
      }
    });
  }

  clearHighlights() {
    this.pills.forEach(pill => {
      pill.classList.remove('highlighted');
      pill.style.opacity = '1';
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.skillsConstellation = new SkillsConstellation();
});
