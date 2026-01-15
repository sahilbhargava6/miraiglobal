// Product page dynamic content injector
(function(){
  // Read product param and inject friendly content
  const params = new URLSearchParams(location.search);
  const prod = (params.get('prod') || 'Generic').toUpperCase();
  const info = {
    'PA6': {
      title: 'PA6 / PA66 Compounds',
      sub: 'High-strength glass-filled nylons',
      img: 'https://images.unsplash.com/photo-1581091012184-7f1c4f2d66d1?auto=format&fit=crop&w=1200&q=60',
      desc: 'Glass-filled PA6 and PA66 formulations for structural and under-the-hood applications with excellent stiffness and heat performance.',
      reinforce: 'GF 15–50%',
      flame: 'Varies (V-0 options available)',
      apps: 'Structural components, connectors, brackets'
    },
    'PP': {
      title: 'PP / PPCP Compounds',
      sub: 'Talc and mineral filled PP grades',
      img: 'https://images.unsplash.com/photo-1536305030012-7a2b0f9b6f8f?auto=format&fit=crop&w=1200&q=60',
      desc: 'Impact-modified PP compounds for trim, battery cases and housings with tailored filler loading and colour.',
      reinforce: 'Talc 10–40%',
      flame: 'Typically HB / V-2',
      apps: 'Bumpers, trims, appliance housings'
    },
    'ABS': {
      title: 'ABS / PC-ABS Grades',
      sub: 'Aesthetic & FR surface grades',
      img: 'https://images.unsplash.com/photo-1556761175-129418cb2dfe?auto=format&fit=crop&w=1200&q=60',
      desc: 'High-gloss, paintable and flame-retardant PC-ABS and ABS compounds for visible parts and enclosures.',
      reinforce: 'Typically unfilled',
      flame: 'V-0 available',
      apps: 'Consumer enclosures, bezels, trims'
    }
  };

  const data = info[prod] || {
    title: prod,
    sub: 'Technical grade',
    img: 'https://images.unsplash.com/photo-1581091012184-7f1c4f2d66d1?auto=format&fit=crop&w=1200&q=60',
    desc: 'Information coming soon.',
    reinforce: '-',
    flame: '-',
    apps: '-'
  };

  function safeById(id){ return document.getElementById(id); }
  const titleEl = safeById('prod-title');
  const subEl = safeById('prod-sub');
  const imgEl = safeById('prod-img');
  const descEl = safeById('prod-desc');
  const reinforceEl = safeById('spec-reinforce');
  const flameEl = safeById('spec-flame');
  const appsEl = safeById('spec-app');

  if(titleEl) titleEl.textContent = data.title;
  if(subEl) subEl.textContent = data.sub;
  if(imgEl) imgEl.src = data.img;
  if(descEl) descEl.textContent = data.desc;
  if(reinforceEl) reinforceEl.textContent = data.reinforce;
  if(flameEl) flameEl.textContent = data.flame;
  if(appsEl) appsEl.textContent = data.apps;

  // Update breadcrumb current label if present
  const bc = document.getElementById('breadcrumb-current');
  if(bc) bc.textContent = data.title;
})();
