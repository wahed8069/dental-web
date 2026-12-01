// DEMO Dental Studio - Core Application Logic
const menu = document.querySelector('.menu');
const nav = document.querySelector('.navlinks');

if (menu && nav) {
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '×' : '☰';
  });

  // Close menu on clicking link
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
        menu.textContent = '☰';
      }
    });
  });
}

// Booking form initialization & WhatsApp submission
const CLINIC_WHATSAPP_NUMBER = '917907077376';
const form = document.querySelector('#bookingform');
if (form) {
  const date = document.querySelector('#date');
  if (date) {
    const today = new Date();
    date.min = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');
  }
  const params = new URLSearchParams(window.location.search);
  const service = params.get('service');
  const branch = params.get('branch');

  const serviceSelect = document.querySelector('#service');
  if (service && serviceSelect) {
    const query = service.trim().toLowerCase();
    const matchedOption = [...serviceSelect.options].find(opt =>
      opt.value && (opt.value.toLowerCase() === query || opt.textContent.toLowerCase().includes(query))
    );
    if (matchedOption) {
      serviceSelect.value = matchedOption.value;
    }
  }
  if (branch && document.querySelector('#branch')) {
    document.querySelector('#branch').value = branch;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const branchSelect = form.querySelector('#branch');
    const branchLabel = branchSelect && branchSelect.selectedIndex >= 0
      ? branchSelect.options[branchSelect.selectedIndex].text
      : String(formData.get('branch') || '').trim();
    const selectedService = String(formData.get('service') || '').trim();
    const preferredDate = String(formData.get('date') || '').trim();
    const notes = String(formData.get('message') || '').trim();

    const messageLines = [
      'Hello DEMO Dental Studio, I would like to book an appointment:',
      '',
      `*Name:* ${name}`,
      ...(phone ? [`*Phone:* ${phone}`] : []),
      `*Email:* ${email}`,
      `*Clinic Location:* ${branchLabel}`,
      `*Service:* ${selectedService}`,
      `*Preferred Date:* ${preferredDate}`,
      ...(notes ? [`*Notes:* ${notes}`] : [])
    ];

    const whatsappUrl = `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(messageLines.join('\n'))}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    const status = document.querySelector('.status');
    if (status) {
      const link = document.createElement('a');
      link.href = whatsappUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open WhatsApp directly ↗';
      link.style.fontWeight = '700';
      link.style.textDecoration = 'underline';

      status.replaceChildren(
        document.createTextNode('Opening WhatsApp with your appointment request. If it did not open automatically, '),
        link,
        document.createTextNode('.')
      );
      status.classList.add('show');
      status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}

// ==================== DYNAMIC LOCATION-BASED LANDING PAGE SYSTEM ====================
let currentLocation = 'edakkara';

function switchLocation(locationKey, updateHistory = true) {
  if (typeof LOCATIONS_DATA === 'undefined') return;
  const data = LOCATIONS_DATA[locationKey];
  if (!data) return;

  currentLocation = locationKey;

  // 1. Update Switcher Pills & Hero Cards
  document.querySelectorAll('.loc-pill').forEach(pill => {
    const isSelected = pill.getAttribute('data-loc') === locationKey;
    pill.classList.toggle('active', isSelected);
    pill.setAttribute('aria-selected', String(isSelected));
  });

  document.querySelectorAll('.hero-loc-card').forEach(card => {
    const isSelected = card.getAttribute('data-loc') === locationKey;
    card.classList.toggle('active', isSelected);
  });

  // 2. Update SEO & Metadata
  if (data.pageTitle) {
    document.title = data.pageTitle;
  }
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && data.metaDesc) {
    metaDesc.setAttribute('content', data.metaDesc);
  }

  // 3. Update URL without page reload
  if (updateHistory && window.history && window.history.pushState) {
    const url = new URL(window.location);
    url.searchParams.set('location', locationKey);
    window.history.pushState({ location: locationKey }, data.pageTitle, url);
  }

  // 4. Smooth content transition
  const dynamicContainers = document.querySelectorAll(
    '.hero-content, .heroimg-wrap, .strip, .studio-spotlight-section, .studio-gallery-section, .homeexperience'
  );
  dynamicContainers.forEach(el => el.classList.add('location-fade', 'fading'));

  setTimeout(() => {
    // A. Hero Section Content
    const heroEyebrow = document.getElementById('hero-eyebrow');
    const heroTitle = document.getElementById('hero-title');
    const heroDesc = document.getElementById('hero-desc');
    const heroPrimaryCta = document.getElementById('hero-primary-cta');
    const heroSecondaryCta = document.getElementById('hero-secondary-cta');
    const heroImg = document.getElementById('hero-img');
    const heroImgCaption = document.getElementById('hero-img-caption');
    const badgeTopTitle = document.getElementById('badge-top-title');
    const badgeTopSub = document.getElementById('badge-top-sub');
    const badgeBottomTitle = document.getElementById('badge-bottom-title');
    const badgeBottomSub = document.getElementById('badge-bottom-sub');

    if (heroEyebrow) heroEyebrow.textContent = data.hero.eyebrow;
    if (heroTitle) heroTitle.innerHTML = data.hero.title;
    if (heroDesc) heroDesc.textContent = data.hero.description;
    if (heroPrimaryCta) {
      heroPrimaryCta.innerHTML = `${data.hero.primaryCta} <span>↗</span>`;
      heroPrimaryCta.href = data.hero.primaryCtaHref;
    }
    if (heroSecondaryCta) {
      heroSecondaryCta.innerHTML = `${data.hero.secondaryCta} <span>↓</span>`;
      heroSecondaryCta.href = data.hero.secondaryCtaHref;
    }
    if (heroImg) {
      heroImg.src = data.hero.image;
      heroImg.alt = data.hero.imageAlt;
    }
    if (heroImgCaption) heroImgCaption.textContent = data.hero.caption;
    if (badgeTopTitle) badgeTopTitle.textContent = data.hero.badgeTop.title;
    if (badgeTopSub) badgeTopSub.textContent = data.hero.badgeTop.subtitle;
    if (badgeBottomTitle) badgeBottomTitle.textContent = data.hero.badgeBottom.title;
    if (badgeBottomSub) badgeBottomSub.textContent = data.hero.badgeBottom.subtitle;

    // B. Strip Banner
    const stripContent = document.getElementById('strip-content');
    if (stripContent && Array.isArray(data.strip)) {
      stripContent.innerHTML = data.strip.map(s => `<span>${s}</span>`).join('');
    }

    // C. Studio Spotlight & Clinic Info Card
    const spotEyebrow = document.getElementById('spotlight-eyebrow');
    const spotTitle = document.getElementById('spotlight-title');
    const spotLead = document.getElementById('spotlight-lead');
    const spotDesc = document.getElementById('spotlight-desc');
    const spotFeaturesList = document.getElementById('spotlight-features-list');
    const infoBadge = document.getElementById('info-card-badge');
    const infoName = document.getElementById('info-card-name');
    const infoAddress = document.getElementById('info-address');
    const infoHours = document.getElementById('info-hours');
    const infoPhone = document.getElementById('info-phone');
    const infoEmail = document.getElementById('info-email');
    const infoMapBtn = document.getElementById('info-map-btn');
    const infoBookBtn = document.getElementById('info-book-btn');

    if (spotEyebrow) spotEyebrow.textContent = data.spotlight.eyebrow;
    if (spotTitle) spotTitle.innerHTML = data.spotlight.title;
    if (spotLead) spotLead.textContent = data.spotlight.lead;
    if (spotDesc) spotDesc.textContent = data.spotlight.description;

    if (spotFeaturesList && Array.isArray(data.spotlight.features)) {
      spotFeaturesList.innerHTML = data.spotlight.features.map(f => `
        <div class="feature-item">
          <span class="feature-icon">${f.icon}</span>
          <div class="feature-body">
            <h4>${f.title}</h4>
            <p>${f.desc}</p>
          </div>
        </div>
      `).join('');
    }

    if (infoBadge) infoBadge.textContent = data.badge;
    if (infoName) infoName.textContent = data.name;
    if (infoAddress) infoAddress.textContent = data.spotlight.address;
    if (infoHours) infoHours.textContent = data.spotlight.hours;
    if (infoPhone) {
      infoPhone.textContent = data.spotlight.phone;
      infoPhone.href = `tel:${data.spotlight.phoneRaw}`;
    }
    if (infoEmail) {
      infoEmail.textContent = data.spotlight.email;
      infoEmail.href = `mailto:${data.spotlight.email}`;
    }
    if (infoMapBtn) infoMapBtn.href = data.spotlight.mapUrl;
    if (infoBookBtn) infoBookBtn.href = `contact.html?branch=${data.id}`;

    // D. Studio Gallery
    const galleryEyebrow = document.getElementById('gallery-eyebrow');
    const galleryDesc = document.getElementById('gallery-desc');
    if (galleryEyebrow) galleryEyebrow.textContent = `${data.name} Spaces`;
    if (galleryDesc) galleryDesc.textContent = `Explore the treatment operatories, diagnostic suites, and patient spaces unique to ${data.name}.`;

    if (Array.isArray(data.gallery)) {
      data.gallery.forEach((g, idx) => {
        const gImg = document.getElementById(`gallery-img-${idx}`);
        const gTag = document.getElementById(`gallery-tag-${idx}`);
        const gName = document.getElementById(`gallery-name-${idx}`);
        if (gImg) {
          gImg.src = g.src;
          gImg.alt = g.alt;
        }
        if (gTag) gTag.textContent = g.tag;
        if (gName) gName.textContent = g.title;
      });
    }

    // E. Experience Spotlight Section
    const expImg = document.getElementById('exp-img');
    const expEyebrow = document.getElementById('exp-eyebrow');
    const expTitle = document.getElementById('exp-title');
    const expDesc = document.getElementById('exp-desc');
    const expLink = document.getElementById('exp-link');

    if (expImg) {
      expImg.src = data.experience.image;
      expImg.alt = data.experience.imageAlt;
    }
    if (expEyebrow) expEyebrow.textContent = data.experience.eyebrow;
    if (expTitle) expTitle.innerHTML = data.experience.title;
    if (expDesc) expDesc.textContent = data.experience.description;
    if (expLink) {
      expLink.textContent = data.experience.linkText;
      expLink.href = data.experience.linkHref;
    }

    // Remove fading effect
    dynamicContainers.forEach(el => el.classList.remove('fading'));
  }, 120);
}

// Attach click listeners to Switcher Pills
document.querySelectorAll('.loc-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    const loc = pill.getAttribute('data-loc');
    if (loc && loc !== currentLocation) {
      switchLocation(loc);
    }
  });
});

// Attach click listeners to Hero Location Cards
document.querySelectorAll('.hero-loc-card').forEach(card => {
  card.addEventListener('click', () => {
    const loc = card.getAttribute('data-loc');
    if (loc && loc !== currentLocation) {
      switchLocation(loc);
    }
  });
});

// Handle browser Back / Forward buttons (history navigation)
window.addEventListener('popstate', (e) => {
  const locFromState = e.state && e.state.location;
  const locFromUrl = new URLSearchParams(window.location.search).get('location');
  const targetLoc = locFromState || locFromUrl || 'edakkara';
  switchLocation(targetLoc, false);
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const locFromUrl = params.get('location');
  const hashLoc = window.location.hash.replace('#', '').toLowerCase();
  
  let initialLoc = 'edakkara';
  if (locFromUrl && ['edakkara', 'nilambur', 'perinthalmanna'].includes(locFromUrl.toLowerCase())) {
    initialLoc = locFromUrl.toLowerCase();
  } else if (hashLoc && ['edakkara', 'nilambur', 'perinthalmanna'].includes(hashLoc)) {
    initialLoc = hashLoc;
  }
  
  switchLocation(initialLoc, false);
});

// Also trigger immediate check if DOM is already ready
if (document.readyState === 'interactive' || document.readyState === 'complete') {
  const params = new URLSearchParams(window.location.search);
  const locFromUrl = params.get('location');
  if (locFromUrl && ['edakkara', 'nilambur', 'perinthalmanna'].includes(locFromUrl.toLowerCase())) {
    switchLocation(locFromUrl.toLowerCase(), false);
  }
}

// Fallback for contact page tabs if any
const locTabs = document.querySelectorAll('.loc-tab-btn');
const locCards = document.querySelectorAll('.location-card');
if (locTabs.length > 0 && locCards.length > 0) {
  locTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-target') || tab.id;
      locTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const targetCard = document.getElementById(targetId);
      if (targetCard) {
        locCards.forEach(c => c.classList.remove('featured-branch'));
        targetCard.classList.add('featured-branch');
      }
    });
  });
}

// Scroll progress & smooth reveal animations
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const header = document.querySelector('header');
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);
  
  let ticking = false;
  function update() {
    const range = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${range > 0 ? Math.min(1, scrollY / range) : 0})`;
    header?.classList.toggle('scrolled', scrollY > 30);
    ticking = false;
  }
  
  addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  
  addEventListener('resize', update);
  update();

  if (!reduce.matches && 'IntersectionObserver' in window) {
    const nodes = document.querySelectorAll(
      'main .sectionhead, main .editorial-split, main .homeintro, main .homeexperience, main .collection-band, main .service, main .person, main .detail-columns article, main .story-grid > a, main .care-paths article, main .faqgrid, main .gallery figure, main .location-card'
    );
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    nodes.forEach((el, i) => {
      el.classList.add('scroll-reveal');
      el.style.setProperty('--reveal-delay', `${(i % 3) * 70}ms`);
      observer.observe(el);
    });
    
    document.documentElement.classList.add('motion-ready');
    reduce.addEventListener('change', () => {
      if (reduce.matches) {
        document.documentElement.classList.remove('motion-ready');
        observer.disconnect();
      }
    });
  }
})();
