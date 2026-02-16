// Robust navbar behavior: scrolled class + dynamic nav offset
(function(){
  const nav = document.querySelector('.navbar');

  function onScroll(){
    if(!nav) return;
    if(window.scrollY>180) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
  }

  function updateOffset(){
    if(!nav){ document.documentElement.style.setProperty('--nav-offset','96px'); return; }
    const h = Math.ceil(nav.getBoundingClientRect().height);
    document.documentElement.style.setProperty('--nav-offset', h + 'px');
  }

  document.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', updateOffset);

  // Recompute when page finishes loading (images, fonts) and a couple of short delays
  window.addEventListener('load', function(){ updateOffset(); onScroll(); setTimeout(updateOffset, 120); setTimeout(updateOffset, 500); });

  // If nav contains images that load later, update after each loads
  if(nav){ const imgs = nav.querySelectorAll('img'); imgs.forEach(img=>{ if(!img.complete) img.addEventListener('load', updateOffset); }); }

  // initial attempt
  updateOffset(); onScroll();
})();

// Mobile navbar slide-out animation with blur effect
(function(){
  const navCollapse = document.querySelector('.navbar-collapse');
  const navToggler = document.querySelector('.navbar-toggler');
  const navbar = document.querySelector('.navbar');

  if (!navCollapse || !navToggler) return;

  // Handle closing animation
  navCollapse.addEventListener('hide.bs.collapse', function() {
    navCollapse.classList.add('collapsing');
    navbar.classList.remove('show');
  });

  navCollapse.addEventListener('hidden.bs.collapse', function() {
    navCollapse.classList.remove('collapsing');
  });

  // Handle opening animation
  navCollapse.addEventListener('show.bs.collapse', function() {
    navCollapse.classList.remove('collapsing');
    navbar.classList.add('show');
  });

  // Close menu when clicking on a nav link
  const navLinks = document.querySelectorAll('.navbar-collapse .nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (navToggler.offsetHeight > 0) { // Only on mobile
        navToggler.click();
      }
    });
  });
})();

// Product Filter Functionality (for products.html)
document.addEventListener('DOMContentLoaded', function() {
  const filterButtons = document.querySelectorAll('[data-filter]');
  const productCards = document.querySelectorAll('[data-category]');

  if (filterButtons.length === 0 || productCards.length === 0) return;

  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const filterValue = this.getAttribute('data-filter');

      // Update active button
      filterButtons.forEach(btn => {
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-outline-primary');
      });
      this.classList.remove('btn-outline-primary');
      this.classList.add('btn-primary');

      // Filter products
      productCards.forEach(card => {
        if (filterValue === 'all') {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          const category = card.getAttribute('data-category');
          if (category === filterValue) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 10);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        }
      });
    });
  });

  // Set initial transition
  productCards.forEach(card => {
    card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
  });
});

// Google Sheets Form Submission Handler
// Replace 'YOUR_GOOGLE_APPS_SCRIPT_URL' with your deployed Google Apps Script URL
(function() {
  const form = document.querySelector('#contactForm');
  if (!form) return;

  const submitBtn = document.querySelector('#submitBtn');
  const scriptURL = 'https://script.google.com/macros/s/YOUR_GOOGLE_APPS_SCRIPT_URL/exec';

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Disable submit button and show loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="bi bi-hourglass-split me-2"></i>Submitting...';

      let requestBody = new FormData(form);

      fetch(scriptURL, { method: 'POST', body: requestBody })
        .then(response => {
          // Reset form
          form.reset();

          // Show success message
          submitBtn.classList.remove('btn-primary');
          submitBtn.classList.add('btn-success');
          submitBtn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Thank You! We\'ll contact you soon.';

          // Reset button after 5 seconds
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.classList.remove('btn-success');
            submitBtn.classList.add('btn-primary');
            submitBtn.innerHTML = originalText;
          }, 5000);
        })
        .catch(error => {
          console.error('Error!', error.message);

          // Show error message
          submitBtn.classList.add('btn-danger');
          submitBtn.innerHTML = '<i class="bi bi-exclamation-circle me-2"></i>Error! Please try again.';

          // Reset button after 3 seconds
          setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.classList.remove('btn-danger');
            submitBtn.classList.add('btn-primary');
            submitBtn.innerHTML = originalText;
          }, 3000);
        });
    }
  });
})();
