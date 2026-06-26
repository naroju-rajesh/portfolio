document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const hamburger = document.getElementById('hamburgerMenu');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // Dynamic Project Filtering
  const tabFilterBar = document.getElementById('tabFilterBar');
  const projectsGrid = document.getElementById('projectsGrid');

  if (tabFilterBar && projectsGrid) {
    const tabs = tabFilterBar.querySelectorAll('.tab-pill');
    const cards = projectsGrid.querySelectorAll('.yield-card');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Toggle active tab class
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filterVal = tab.getAttribute('data-filter').toLowerCase();

        cards.forEach(card => {
          const categories = card.getAttribute('data-category').toLowerCase().split(' ');
          
          if (filterVal === 'all' || categories.includes(filterVal)) {
            // Smooth reveal
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 10);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(8px)';
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // Contact Form Submission (Mock Terminal Receipt)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('userName').value;
      const email = document.getElementById('userEmail').value;
      const message = document.getElementById('userMessage').value;

      // Create a visual receipt
      const container = contactForm.parentElement;
      container.innerHTML = `
        <div style="text-align: center; font-family: 'Open Sans', sans-serif; padding: 20px 0;">
          <div style="width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--color-spectral-cyan); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px auto; color: var(--color-spectral-cyan); box-shadow: 0 0 10px rgba(106, 228, 255, 0.2);">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <h3 class="text-subheading" style="margin-bottom: 12px;">MESSAGE DELIVERED</h3>
          <p class="text-body-sm text-muted" style="margin-bottom: 24px; max-width: 450px; margin-left: auto; margin-right: auto;">
            Communication route secure. Confirmation receipt generated for <strong>${name}</strong> (${email}). Rajesh Naroju will review and get in touch shortly.
          </p>
          <div style="background-color: var(--color-abyss-navy); border: 1px solid var(--color-carbon-black); border-radius: 4px; padding: 16px; text-align: left; font-family: monospace; font-size: 12px; color: var(--color-fog-gray); max-width: 450px; margin: 0 auto 24px auto;">
            <div>&gt; MSG_STATUS: DELIVERED</div>
            <div>&gt; MSG_HASH: 0x${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}</div>
            <div>&gt; SENDER: ${email}</div>
            <div>&gt; VALUE: TEXT_ENCRYPTED</div>
            <div>&gt; INDEX_BLOCK: ${Math.floor(Math.random() * 10000000 + 17000000)}</div>
          </div>
          <button onclick="window.location.reload()" class="btn-primary">Send Another</button>
        </div>
      `;
    });
  }

  // Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    revealElements.forEach(el => {
      const elTop = el.getBoundingClientRect().top;
      if (elTop < triggerBottom) {
        el.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Run initially
});
