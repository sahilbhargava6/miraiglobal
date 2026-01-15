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
