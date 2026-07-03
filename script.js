/* ============================================
   CV PREMIUM — Script
   Scroll Animations + Skill Bars + Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initSkillBars();
  initHoverEffects();
});

/* ── Scroll Animations (Intersection Observer) ── */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add staggered delay for multiple elements
        const delay = entry.target.style.transitionDelay || '0s';
        entry.target.style.transitionDelay = delay;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all fade-in elements
  document.querySelectorAll('.fade-in, .fade-in-left').forEach((el, i) => {
    if (!el.style.transitionDelay) {
      el.style.transitionDelay = `${i * 0.08}s`;
    }
    observer.observe(el);
  });
}

/* ── Animated Skill Bars ── */
function initSkillBars() {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fills = entry.target.querySelectorAll('.skill-bar-fill');
        fills.forEach((fill, index) => {
          const width = fill.getAttribute('data-width');
          setTimeout(() => {
            fill.style.width = width + '%';
            fill.classList.add('animated');
          }, index * 120);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  // Observe skills section
  const skillsSection = document.getElementById('skills-section');
  if (skillsSection) {
    skillObserver.observe(skillsSection);
  }
}

/* ── Hover Effects ── */
function initHoverEffects() {
  // Parallax glow on glass cards
  document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--glow-x', `${x}px`);
      card.style.setProperty('--glow-y', `${y}px`);
      card.style.background = `
        radial-gradient(
          300px circle at ${x}px ${y}px,
          rgba(6, 182, 212, 0.06),
          transparent 60%
        ),
        rgba(255, 255, 255, 0.03)
      `;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = 'rgba(255, 255, 255, 0.03)';
    });
  });

  // Timeline items entrance
  document.querySelectorAll('.timeline-item').forEach((item, index) => {
    const itemObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
          itemObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    item.style.opacity = '0';
    item.style.transform = 'translateX(-15px)';
    item.style.transition = `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`;
    itemObserver.observe(item);
  });

  // Project cards entrance
  document.querySelectorAll('.project-card').forEach((card, index) => {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.15}s`;
    cardObserver.observe(card);
  });
}
