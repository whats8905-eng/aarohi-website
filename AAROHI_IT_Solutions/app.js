(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  // Required first-visit form. It validates a name and exactly 10 Indian mobile digits.
  // This is a front-end gate only: the static site does not perform OTP verification.
  const entryGate = $('#required-entry-gate');
  const entryForm = $('#required-entry-form');
  const entryName = $('#required-entry-name');
  const entryPhone = $('#required-entry-phone');
  const entryConsent = $('#required-entry-consent');
  const entryError = $('#required-entry-error');
  const entryStorage = {
    done: 'aarohi-entry-complete',
    name: 'aarohi-entry-name',
    phone: 'aarohi-entry-phone',
    consent: 'aarohi-entry-policy-accepted'
  };

  // Do not let hero/section animation timers run behind the mandatory entry gate.
  // The initial CSS pauses motion until the visitor enters, so animation setup must
  // also wait for that moment or its timers can finish while the gate is still open.
  const entryAccessEventName = 'aarohi:entry-access-granted';
  const afterEntryAccess = callback => {
    if (!entryGate || document.documentElement.getAttribute('data-entry-access') === 'granted') {
      callback();
      return;
    }
    document.addEventListener(entryAccessEventName, callback, { once: true });
  };

  const fillVisitorDetails = (name, mobileDigits) => {
    if (!name || !mobileDigits) return;
    const formattedPhone = `+91 ${mobileDigits}`;
    const fields = [
      [$('#builder-customer-name'), name],
      [$('#builder-customer-phone'), formattedPhone],
      [$('#quote-form input[name="name"]'), name],
      [$('#quote-form input[name="phone"]'), formattedPhone],
      [$('#account-phone'), formattedPhone]
    ];
    fields.forEach(([field, value]) => {
      if (field && !field.value.trim()) field.value = value;
    });
  };

  // Send category navigation to the backend only after the visitor has accepted the Privacy Policy.
  // The server stores the event and emails AAROHI; secrets stay in server-side .env values.
  const trackCategoryVisit = async (category, source) => {
    try {
      const name = sessionStorage.getItem(entryStorage.name) || '';
      const phone = sessionStorage.getItem(entryStorage.phone) || '';
      const consent = sessionStorage.getItem(entryStorage.consent) === 'yes';
      if (!consent || !name || !/^\d{10}$/.test(phone) || !category || category === 'All') return;
      const response = await fetch('/api/track-category', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, category, source, consent: true })
      });
      if (!response.ok) console.warn('AAROHI category notification was not recorded:', response.status);
    } catch (error) {
      // Do not block browsing when backend or email configuration is unavailable.
      console.warn('AAROHI category tracking is currently unavailable.');
    }
  };

  const readEntrySession = () => {
    try {
      if (sessionStorage.getItem(entryStorage.done) === 'yes' && sessionStorage.getItem(entryStorage.consent) === 'yes') {
        return {
          name: sessionStorage.getItem(entryStorage.name) || '',
          phone: sessionStorage.getItem(entryStorage.phone) || ''
        };
      }
    } catch (error) {}
    return null;
  };

  const existingEntry = readEntrySession();
  if (existingEntry && existingEntry.name && /^\d{10}$/.test(existingEntry.phone)) {
    document.documentElement.setAttribute('data-entry-access', 'granted');
    if (entryGate) entryGate.setAttribute('aria-hidden', 'true');
    fillVisitorDetails(existingEntry.name, existingEntry.phone);
  } else if (entryGate) {
    document.body.classList.add('no-scroll');
    window.setTimeout(() => entryName?.focus(), 80);
  }

  entryPhone?.addEventListener('input', () => {
    let digits = entryPhone.value.replace(/\D/g, '');
    // Accept a full +91 number pasted into the national-number box as a convenience.
    if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
    entryPhone.value = digits.slice(0, 10);
    if (entryError && !entryError.hidden) entryError.hidden = true;
  });
  entryName?.addEventListener('input', () => {
    if (entryError && !entryError.hidden) entryError.hidden = true;
  });
  entryConsent?.addEventListener('change', () => {
    if (entryError && !entryError.hidden) entryError.hidden = true;
  });

  entryForm?.addEventListener('submit', event => {
    event.preventDefault();
    const name = (entryName?.value || '').trim().replace(/\s+/g, ' ');
    const digits = (entryPhone?.value || '').replace(/\D/g, '');
    let message = '';
    if (name.length < 2) {
      message = 'Please enter your name to continue.';
      entryName?.focus();
    } else if (!/^\d{10}$/.test(digits)) {
      message = 'Enter exactly 10 digits for your Indian mobile number. The +91 country code is already added.';
      entryPhone?.focus();
    } else if (!entryConsent?.checked) {
      message = 'Please read and accept the Privacy Policy before continuing.';
      entryConsent?.focus();
    }
    if (message) {
      if (entryError) {
        entryError.textContent = message;
        entryError.hidden = false;
      }
      return;
    }

    try {
      sessionStorage.setItem(entryStorage.done, 'yes');
      sessionStorage.setItem(entryStorage.name, name);
      sessionStorage.setItem(entryStorage.phone, digits);
      sessionStorage.setItem(entryStorage.consent, 'yes');
    } catch (error) {}
    fillVisitorDetails(name, digits);
    entryGate?.classList.add('is-closing');
    entryGate?.setAttribute('aria-hidden', 'true');
    // Let the fade-out finish before marking the page as unlocked.
    window.setTimeout(() => {
      document.documentElement.setAttribute('data-entry-access', 'granted');
      document.body.classList.remove('no-scroll');
      entryGate?.classList.remove('is-closing');
      // Start the site entrance animations only after the gate fade has completed.
      document.dispatchEvent(new Event(entryAccessEventName));
    }, 250);
  });
  const overlays = $$('.overlay');
  let toastTimer;
  let lastFocused = null;

  const showToast = (message) => {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3400);
  };

  const openOverlay = (id) => {
    const overlay = document.getElementById(id);
    if (!overlay) return;
    lastFocused = document.activeElement;
    overlays.forEach(item => {
      item.classList.remove('open');
      item.setAttribute('aria-hidden', 'true');
    });
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    const focusable = $('input,select,textarea,button', overlay);
    if (focusable) setTimeout(() => focusable.focus(), 50);
  };

  const closeOverlays = () => {
    overlays.forEach(item => {
      item.classList.remove('open');
      item.setAttribute('aria-hidden', 'true');
    });
    document.body.classList.remove('no-scroll');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  };

  $$('[data-close-overlay]').forEach(el => el.addEventListener('click', closeOverlays));
  overlays.forEach(overlay => overlay.addEventListener('click', event => {
    if (event.target === overlay) closeOverlays();
  }));
  document.addEventListener('keydown', event => {
    const entryLocked = entryGate && document.documentElement.getAttribute('data-entry-access') !== 'granted';
    if (entryLocked) {
      // The required first-visit dialog cannot be escaped or tabbed behind.
      if (event.key === 'Escape') { event.preventDefault(); return; }
      if (event.key === 'Tab') {
        const focusable = $$('input:not([disabled]), button:not([disabled])', entryGate).filter(el => el.offsetParent !== null);
        if (!focusable.length) { event.preventDefault(); return; }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!entryGate.contains(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }
      return;
    }
    if (event.key === 'Escape') {
      closeOverlays();
      $('#mobile-nav-panel').classList.remove('open');
      $('#mobile-menu-btn').setAttribute('aria-expanded', 'false');
    }
  });

  // Mobile navigation
  $('#mobile-menu-btn').addEventListener('click', () => {
    const panel = $('#mobile-nav-panel');
    const isOpen = panel.classList.toggle('open');
    $('#mobile-menu-btn').setAttribute('aria-expanded', String(isOpen));
  });
  $$('#mobile-nav-panel a').forEach(link => link.addEventListener('click', () => {
    $('#mobile-nav-panel').classList.remove('open');
    $('#mobile-menu-btn').setAttribute('aria-expanded', 'false');
  }));

  // Modal entry points
  $('#search-open').addEventListener('click', () => openOverlay('search-overlay'));
  $('#account-open').addEventListener('click', () => openOverlay('account-overlay'));
  $$('[data-open-customizer]').forEach(button => button.addEventListener('click', () => openOverlay('customizer-overlay')));

  // Category navigation and build filters
  const buildCards = $$('.build-card');
  const filterButtons = $$('.filter-chip');
  const clearFilter = $('#clear-filter');
  let selectedFilter = 'All';
  const applyFilter = (filter) => {
    selectedFilter = filter;
    filterButtons.forEach(button => button.classList.toggle('active', button.dataset.filter === filter));
    let visible = 0;
    buildCards.forEach(card => {
      const cats = (card.dataset.category || '').split(/\s+/);
      const match = filter === 'All' || cats.some(category => category.toLowerCase() === filter.toLowerCase()) || (filter === 'Programming' && cats.includes('Creator')) || (filter === 'Upgrades' && cats.includes('Gaming'));
      card.hidden = !match;
      if (match) visible++;
    });
    clearFilter.hidden = filter === 'All';
    const buildHeading = $('.builds-section h2');
    const labels = {All:'Builds worth a closer look', Gaming:'Gaming PCs to explore', Creator:'Builds for creators', Office:'Office PCs for everyday work', Student:'PCs for study and learning', Programming:'PCs for programming', Upgrades:'Builds and upgrade starting points'};
    buildHeading.innerHTML = `${labels[filter] || 'Builds worth a closer look'}<span class="title-dot">.</span>`;
    if (visible === 0) showToast('No example builds are tagged for this category yet. Request a custom quote instead.');
  };
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    if (category !== 'All') trackCategoryVisit(category, 'build-filter');
    applyFilter(category);
  }));
  clearFilter.addEventListener('click', () => applyFilter('All'));


  // Compare up to three pre-built PCs side by side.
  const compareSelection = new Set();
  const compareToggles = $$('[data-compare-build]');
  const compareOpenButton = $('#build-compare-open');
  const compareCountNode = $('#build-compare-count');
  const compareHelpNode = $('#build-compare-help');
  const compareContent = $('#build-compare-content');
  const compareOverlay = $('#build-compare-overlay');
  const compareCardFor = id => buildCards.find(card => card.dataset.buildId === id);
  const cardText = (card, selector, fallback = 'Not specified') => card?.querySelector(selector)?.textContent.trim() || fallback;
  const buildCompareFields = card => {
    const priceNode = card?.querySelector('.build-price');
    const priceText = priceNode
      ? [...priceNode.childNodes].filter(node => node.nodeType === Node.TEXT_NODE).map(node => node.textContent).join('').trim()
      : '';
    return {
      id: card.dataset.buildId,
      name: cardText(card, '.build-details h3'),
      category: cardText(card, '.build-type'),
      badge: cardText(card, '.build-badge'),
      price: priceText || priceNode?.textContent.trim() || 'Price to confirm',
      summary: cardText(card, '.build-summary'),
      specs: [...(card?.querySelectorAll('.spec-list span') || [])].map(node => node.textContent.trim())
    };
  };
  const renderBuildComparison = () => {
    if (!compareContent) return;
    const cards = [...compareSelection].map(compareCardFor).filter(Boolean);
    compareContent.replaceChildren();
    if (cards.length < 2) {
      const empty = document.createElement('div');
      empty.className = 'build-compare-empty';
      empty.textContent = cards.length === 1
        ? 'One build selected. Add one more build from the cards to see a side-by-side comparison.'
        : 'Select at least two builds using the “Compare build” buttons in the build cards.';
      compareContent.appendChild(empty);
      return;
    }
    const datasets = cards.map(buildCompareFields);
    const scroll = document.createElement('div');
    scroll.className = 'build-comparison-scroll';
    const table = document.createElement('table');
    table.className = 'build-comparison-table';
    const thead = document.createElement('thead');
    const headRow = document.createElement('tr');
    const emptyHead = document.createElement('th');
    emptyHead.textContent = 'Compare';
    headRow.appendChild(emptyHead);
    datasets.forEach(item => {
      const th = document.createElement('th');
      const name = document.createElement('div');
      name.className = 'compare-build-name';
      name.textContent = item.name;
      const price = document.createElement('span');
      price.className = 'compare-build-price';
      price.textContent = item.price;
      th.append(name, price);
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    const rows = [
      ['Suggested use', item => item.category],
      ['Badge', item => item.badge],
      ['Summary', item => item.summary],
      ['Listed components', item => item.specs]
    ];
    rows.forEach(([label, read]) => {
      const row = document.createElement('tr');
      const th = document.createElement('td');
      th.textContent = label;
      row.appendChild(th);
      datasets.forEach(item => {
        const td = document.createElement('td');
        const value = read(item);
        if (Array.isArray(value)) {
          const ul = document.createElement('ul');
          ul.className = 'compare-spec-list';
          value.forEach(spec => { const li = document.createElement('li'); li.textContent = spec; ul.appendChild(li); });
          td.appendChild(ul);
        } else td.textContent = value || 'Not specified';
        row.appendChild(td);
      });
      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    scroll.appendChild(table);
    compareContent.appendChild(scroll);
  };
  const updateCompareControls = () => {
    compareToggles.forEach(button => {
      const active = compareSelection.has(button.dataset.compareBuild);
      button.setAttribute('aria-pressed', String(active));
      button.textContent = active ? '✓ Added to comparison' : '＋ Compare build';
      const card = button.closest('.build-card');
      if (card) card.classList.toggle('is-in-comparison', active);
    });
    if (compareCountNode) compareCountNode.textContent = `${compareSelection.size} of 3 selected`;
    if (compareOpenButton) compareOpenButton.disabled = compareSelection.size < 2;
    if (compareHelpNode) compareHelpNode.textContent = compareSelection.size >= 2
      ? 'Ready to compare the selected builds. You can choose up to 3.'
      : 'Choose up to 3 PCs to compare their purpose, estimated price and included specifications.';
  };
  compareToggles.forEach(button => button.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation(); // The budget card itself also opens its details dialog.
    const id = button.dataset.compareBuild;
    if (compareSelection.has(id)) compareSelection.delete(id);
    else if (compareSelection.size >= 3) {
      showToast('Compare up to three builds at a time. Remove one to select another.');
      return;
    } else compareSelection.add(id);
    updateCompareControls();
    if (compareOverlay?.classList.contains('open')) renderBuildComparison();
  }));
  compareOpenButton?.addEventListener('click', () => {
    renderBuildComparison();
    openOverlay('build-compare-overlay');
  });
  $('#build-compare-clear')?.addEventListener('click', () => {
    compareSelection.clear();
    updateCompareControls();
    renderBuildComparison();
  });
  updateCompareControls();
  renderBuildComparison();

  // Add a tooltip to the floating WhatsApp button without making it intrusive on touch devices.
  const whatsAppFloat = $('.whatsapp-float');
  if (whatsAppFloat) {
    whatsAppFloat.setAttribute('aria-describedby', 'whatsapp-float-tooltip');
    const tooltip = document.createElement('span');
    tooltip.id = 'whatsapp-float-tooltip';
    tooltip.className = 'visually-hidden';
    tooltip.textContent = 'Need help choosing a PC? Chat with AAROHI on WhatsApp.';
    whatsAppFloat.appendChild(tooltip);
  }

  // A compact sticky total is enabled on phone-sized, touch-primary screens only.
  const mobileDock = $('#mobile-build-dock');
  const mobileDockOpen = $('#mobile-build-dock-open');
  const phoneViewport = window.matchMedia('(max-width: 640px) and (pointer: coarse)');
  const builderSection = $('#pc-builder');
  let builderVisibleForDock = false;
  const syncMobileDock = () => {
    const active = Boolean(phoneViewport.matches && builderVisibleForDock && $('#pc-builder-layout') && !$('#pc-builder-layout').hidden);
    if (mobileDock) mobileDock.hidden = !active;
    document.body.classList.toggle('mobile-builder-dock-active', active);
  };
  if (builderSection && 'IntersectionObserver' in window) {
    const mobileDockObserver = new IntersectionObserver(entries => {
      builderVisibleForDock = entries.some(entry => entry.isIntersecting && entry.intersectionRatio > .08);
      syncMobileDock();
    }, { threshold: [0, .08, .25] });
    mobileDockObserver.observe(builderSection);
  }
  phoneViewport.addEventListener?.('change', syncMobileDock);
  mobileDockOpen?.addEventListener('click', () => {
    const summary = $('#builder-total')?.closest('.build-summary-card');
    summary?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  // Re-check after a platform has opened the builder, and follow section visibility on phones.
  document.querySelectorAll('[data-platform]').forEach(button => button.addEventListener('click', () => setTimeout(syncMobileDock, 40)));
  syncMobileDock();
  $('#view-all-categories').addEventListener('click', () => {
    $$('.category-card').forEach(card => { card.hidden = false; });
    applyFilter('All');
    replaySectionReveals($('#categories'));
    $('#categories').scrollIntoView({ behavior: 'smooth' });
  });
  $$('.category-card').forEach(card => card.addEventListener('click', () => {
    const category = card.dataset.category;
    trackCategoryVisit(category, 'category-card');
    const supportedFilter = ['Gaming','Office','Student','Creator'].includes(category) ? category : (category === 'Programming' ? 'Programming' : 'Upgrades');
    applyFilter(supportedFilter);
    replaySectionReveals($('#builds'));
    $('#builds').scrollIntoView({ behavior: 'smooth' });
  }));
  $$('.preview-option').forEach(option => option.addEventListener('click', () => {
    const purpose = option.dataset.previewPurpose;
    openOverlay('customizer-overlay');
    const select = $('#planner-purpose');
    select.value = purpose === 'Work & Study' ? 'Student' : purpose === 'Creation' ? 'Creator' : purpose;
  }));

  // Pre-built cards open a specific details screen. No gift/info popup is used.
  const buildDetails = {
    'student-entry': { title:'Student PC — Entry Level', kicker:'STUDENT · ENTRY LEVEL', description:'Affordable setup for web research, PDFs, presentations, online classes and Microsoft Office.', price:15000, priceText:'₹14,500–₹15,500', specs:['Intel Core i3 3rd Gen','H61 motherboard · DDR3','8 GB DDR3 RAM · ₹1,700–₹2,000','128 GB SSD · ₹2,500–₹2,700','250 GB HDD · ₹1,200–₹1,400','Integrated graphics','Basic PSU and cabinet','Keyboard + mouse FREE'], purpose:'Student' },
    'student-mid': { title:'Student PC — Mid Level', kicker:'STUDENT · MID LEVEL', description:'For more multitasking, Office, online learning, basic photo editing and beginner coding.', price:18500, priceText:'₹17,000–₹20,000', specs:['Intel Core i5 3rd Gen','H61 motherboard · DDR3','8 GB DDR3 RAM','256 GB SATA SSD · ₹4,500–₹4,700','Integrated graphics','Basic PSU and cabinet','Keyboard + mouse FREE'], purpose:'Student' },
    'office-entry': { title:'Office PC — Starting Build', kicker:'OFFICE · ENTRY LEVEL', description:'For Word, Excel, billing, email, printing, web browsing and everyday office applications.', price:15250, priceText:'₹14,500–₹16,000', specs:['Intel Core i3 3rd Gen','H61 motherboard · DDR3','8 GB DDR3 RAM','128 GB SSD + 250 GB HDD','Integrated graphics','Basic PSU and cabinet','Keyboard + mouse FREE'], purpose:'Office' },
    'office-mid': { title:'Office PC — Mid Level', kicker:'OFFICE · MID LEVEL', description:'For heavier spreadsheets, accounting applications, video meetings and more simultaneous apps.', price:18500, priceText:'₹17,000–₹20,000', specs:['Intel Core i5 4th Gen','H81 motherboard · DDR3','8 GB DDR3 RAM','256 GB SATA SSD','Integrated graphics','Basic PSU and cabinet','Keyboard + mouse FREE'], purpose:'Office' },
    'programming-entry': { title:'Programming PC — Entry Level', kicker:'PROGRAMMING · ENTRY LEVEL', description:'For VS Code, Python, C/C++, web development, Git and beginner database coursework.', price:18500, priceText:'₹17,000–₹20,000', specs:['Intel Core i5 4th Gen','H81 motherboard · DDR3','8 GB DDR3 RAM','256 GB SATA SSD','Integrated graphics','Basic PSU and cabinet','Keyboard + mouse FREE'], purpose:'Programming' },
    'programming-mid': { title:'Programming PC — Mid Level', kicker:'PROGRAMMING · MID LEVEL', description:'For IDEs, local development servers and more multitasking. Large projects and Android emulators may benefit from extra RAM.', price:25500, priceText:'₹23,000–₹28,000', specs:['Intel Core i5 6th Gen','H110 motherboard · DDR4','8 GB DDR4 RAM · ₹4,200–₹4,500','512 GB NVMe SSD · ₹8,500–₹9,000','Integrated graphics if supported','Basic PSU and cabinet','Keyboard + mouse FREE'], purpose:'Programming' },
    'gaming-entry': { title:'Gaming PC — Entry Level', kicker:'GAMING · ENTRY LEVEL', description:'For lighter esports and older games at low settings; actual FPS depends on the game and exact GPU model.', price:21000, priceText:'₹19,000–₹23,000', specs:['Intel Core i7 3rd Gen','H61 motherboard · DDR3','8 GB DDR3 RAM','GT 740 GPU · ₹4,600–₹5,000','128 GB SSD','PSU matched to GPU','Basic cabinet','Keyboard + mouse FREE'], purpose:'Gaming' },
    'gaming-mid': { title:'Gaming PC — Mid Level', kicker:'GAMING · MID LEVEL', description:'A stronger starting point for modern gaming. Confirm the exact GPU model, PSU and expected performance before ordering.', price:51500, priceText:'₹48,000–₹55,000', specs:['Intel Core i5 6th Gen','H110 motherboard · DDR4','8 GB DDR4 RAM','RTX 3050 GPU · ₹30,000–₹32,000 as supplied','256 GB SSD','PSU matched to GPU','Basic cabinet','Keyboard + mouse FREE'], purpose:'Gaming' }
  };
  let activeBuildId = '';
  const updateBuildDetailsTotal = () => { const b=buildDetails[activeBuildId]; if(!b)return; const m=Number($('#build-details-monitor')?.value||0); $('#build-details-total').textContent=`Approx. ₹${(b.price+m).toLocaleString('en-IN')}`; };
  const renderBuildDetails = id => { const b=buildDetails[id]; if(!b)return; activeBuildId=id; $('#build-details-kicker').textContent=b.kicker; $('#build-details-title').textContent=b.title; $('#build-details-description').textContent=b.description; $('#build-details-price').textContent=b.priceText; const img=$(`[data-build-id="${id}"] .build-image`); $('#build-details-image').src=img?.getAttribute('src')||'assets/cabinet-classic-transparent.png'; $('#build-details-specs').replaceChildren(...b.specs.map(x=>{const n=document.createElement('span');n.textContent=x;return n;})); $('#build-details-monitor').value='0'; updateBuildDetailsTotal(); openOverlay('build-details-overlay'); };
  $$('[data-open-build]').forEach(card=>{card.addEventListener('click',e=>{if(e.target.closest('button,a,input,select'))return;renderBuildDetails(card.dataset.buildId);});card.addEventListener('keydown',e=>{if(e.target!==card)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();renderBuildDetails(card.dataset.buildId);}});});
  $('#build-details-monitor')?.addEventListener('change',updateBuildDetailsTotal);
  $('#build-details-quote')?.addEventListener('click',()=>{const b=buildDetails[activeBuildId];if(!b)return;const m=$('#build-details-monitor')?.selectedOptions[0]?.textContent||'Tower only';const msg=encodeURIComponent(`Hello AAROHI IT SOLUTIONS! I would like a quote for ${b.title}.
Indicative price: ${b.priceText}. Monitor: ${m}. Suggested components: ${b.specs.join('; ')}. Please confirm exact models, compatibility, stock, warranty and final price.`);window.open(`https://wa.me/919404807266?text=${msg}`,'_blank','noopener,noreferrer');});

  // The lowest-cost pre-built PC opens its own details dialog first.
  const budgetBuildCard = $('#budget-build-card');
  const budgetBuildOverlay = $('#budget-build-overlay');
  const budgetGiftInfoToggle = $('#budget-gift-info-toggle');
  const budgetGiftInfoPanel = $('#budget-gift-info');
  let budgetGiftInfoTimer = null;
  const budgetMonitorChoices = $$('input[name="budget-monitor"]');
  const getBudgetMonitorChoice = () => $('input[name="budget-monitor"]:checked')?.value || '';
  const updateBudgetBuildSelection = () => {
    const choice = getBudgetMonitorChoice();
    const continueButton = $('#budget-build-continue');
    if (!choice) {
      $('#budget-selected-price').textContent = 'Choose an option';
      $('#budget-gift-info-title').textContent = 'Free gifts depend on your monitor choice';
      $('#budget-gift-info-text').textContent = 'Choose an option above: with a monitor, keyboard, mouse, mousepad and speaker are free. Without a monitor, a speaker is free.';
      if (continueButton) continueButton.disabled = true;
      return;
    }
    const withMonitor = choice === 'with';
    $('#budget-selected-price').textContent = withMonitor ? '₹18,000' : '₹17,000';
    $('#budget-gift-info-title').textContent = withMonitor ? 'Free accessories with ₹18,000 option' : 'Free item with ₹17,000 option';
    $('#budget-gift-info-text').textContent = withMonitor
      ? 'Keyboard, mouse, mousepad and speaker are included free with the monitor option.'
      : 'A speaker is included free with the no-monitor option.';
    if (continueButton) continueButton.disabled = false;
  };
  const openBudgetBuild = () => {
    budgetMonitorChoices.forEach(choice => { choice.checked = false; });
    if (budgetGiftInfoTimer) clearTimeout(budgetGiftInfoTimer);
    if (budgetGiftInfoPanel) budgetGiftInfoPanel.hidden = false;
    if (budgetGiftInfoToggle) budgetGiftInfoToggle.setAttribute('aria-expanded', 'true');
    updateBudgetBuildSelection();
    openOverlay('budget-build-overlay');
    // Keep the accessory tip visible briefly, then tuck it away without changing layout.
    budgetGiftInfoTimer = setTimeout(() => {
      if (budgetGiftInfoPanel) budgetGiftInfoPanel.hidden = true;
      if (budgetGiftInfoToggle) budgetGiftInfoToggle.setAttribute('aria-expanded', 'false');
    }, 10000);
  };
  budgetBuildCard?.addEventListener('click', event => {
    if (event.target.closest('button, a, input, label, select')) return;
    openBudgetBuild();
  });
  budgetBuildCard?.addEventListener('keydown', event => {
    if (event.target !== budgetBuildCard) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openBudgetBuild();
    }
  });
  budgetMonitorChoices.forEach(choice => choice.addEventListener('change', updateBudgetBuildSelection));
  budgetGiftInfoToggle?.addEventListener('click', () => {
    const willOpen = budgetGiftInfoPanel.hidden;
    updateBudgetBuildSelection();
    budgetGiftInfoPanel.hidden = !willOpen;
    budgetGiftInfoToggle.setAttribute('aria-expanded', String(willOpen));
    if (budgetGiftInfoTimer) clearTimeout(budgetGiftInfoTimer);
    if (willOpen) {
      budgetGiftInfoTimer = setTimeout(() => {
        if (budgetGiftInfoPanel) budgetGiftInfoPanel.hidden = true;
        if (budgetGiftInfoToggle) budgetGiftInfoToggle.setAttribute('aria-expanded', 'false');
      }, 10000);
    }
  });
  $('#budget-build-continue')?.addEventListener('click', () => {
    const monitorChoice = getBudgetMonitorChoice();
    if (!monitorChoice) {
      showToast('Please choose whether you need a monitor first.');
      return;
    }
    const withMonitor = monitorChoice === 'with';
    $('#planner-purpose').value = 'Office';
    $('#planner-budget').value = 'Under ₹30,000';
    $('#planner-includes').value = withMonitor ? 'PC tower + monitor' : 'PC tower only';
    const selectedPrice = withMonitor ? '₹18,000 with monitor' : '₹17,000 without monitor';
    const accessoryDetails = withMonitor
      ? 'Free accessories included: keyboard, mouse, mousepad and speaker.'
      : 'Free item included: speaker.';
    $('#planner-notes').value = `I'm interested in the Lowest & Efficient Build (${selectedPrice}). Specs: Intel Core i3 3rd Gen, H61 motherboard, 8 GB DDR3 RAM, 250 GB HDD, 128 GB SSD, PSU and simple non-RGB cabinet. ${accessoryDetails} Please confirm availability, exact components and warranty before order.`;
    openOverlay('customizer-overlay');
  });

  // Open the planner and prefill it from a featured PC build.
  $$('[data-quote-build]').forEach(button => button.addEventListener('click', () => {
    const buildName = button.dataset.quoteBuild;
    const interest = (buildName.includes('Office') || buildName.includes('Efficient Build')) ? 'Office' : buildName.includes('Study') ? 'Student' : buildName.includes('Creator') ? 'Creator' : 'Gaming';
    $('#planner-purpose').value = interest;
    const budgetBuildNotes = buildName.includes('Lowest & Efficient Build') ? ' Specs requested: Intel Core i3 3rd Gen, H61 motherboard, 8 GB DDR3 RAM, 250 GB HDD, 128 GB SSD, PSU and simple non-RGB cabinet. ₹17,000 without monitor (speaker included free), or ₹18,000 with monitor (keyboard, mouse, mousepad and speaker included free). Customer may choose the no-monitor option if they already own a monitor. New parts only; confirm availability, exact components and warranty before order.' : '';
    $('#planner-notes').value = `I'm interested in the ${buildName}. Please confirm the current parts and final price.${budgetBuildNotes}`;
    openOverlay('customizer-overlay');
  }));

  // Search lets users find categories and filters without requiring a backend.
  const searchInput = $('#build-search');
  const searchResults = $('#search-results');
  const searchItems = [
    { label: 'Gaming PCs', category: 'Gaming', keywords: 'game gaming gpu fps esports' },
    { label: 'Office & business PCs', category: 'Office', keywords: 'office business excel billing work' },
    { label: 'Student PCs', category: 'Student', keywords: 'student college school study classes' },
    { label: 'Programming PCs', category: 'Programming', keywords: 'programming coding developer software' },
    { label: 'Creator & editing PCs', category: 'Creator', keywords: 'creator editing video design blender' },
    { label: 'PC upgrades', category: 'Upgrades', keywords: 'upgrade ram ssd graphics repair' },
  ];
  const renderSearch = (query = '') => {
    const normalized = query.trim().toLowerCase();
    const hits = searchItems.filter(item => !normalized || `${item.label} ${item.keywords}`.toLowerCase().includes(normalized));
    searchResults.innerHTML = '';
    hits.forEach(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = `${item.label.replace(/&/g, '&amp;')} <span>→</span>`;
      button.addEventListener('click', () => {
        closeOverlays();
        applyFilter(item.category);
        replaySectionReveals($('#builds'));
    $('#builds').scrollIntoView({ behavior: 'smooth' });
      });
      searchResults.appendChild(button);
    });
    const plannerButton = document.createElement('button');
    plannerButton.type = 'button';
    plannerButton.innerHTML = 'Plan a custom build <span>→</span>';
    plannerButton.addEventListener('click', () => openOverlay('customizer-overlay'));
    searchResults.appendChild(plannerButton);
    if (!hits.length) {
      const empty = document.createElement('p');
      empty.className = 'form-privacy';
      empty.textContent = 'No exact category found. Try another term or plan a custom build.';
      searchResults.prepend(empty);
    }
  };
  searchInput.addEventListener('input', () => renderSearch(searchInput.value));
  $$('[data-search-category]').forEach(button => button.addEventListener('click', () => {
    closeOverlays();
    applyFilter(button.dataset.searchCategory);
    replaySectionReveals($('#builds'));
    $('#builds').scrollIntoView({ behavior: 'smooth' });
  }));
  renderSearch();

  const quoteBudgetRange = $('#quote-budget-range');
  const quoteBudgetValue = $('#quote-budget-value');
  const updateQuoteBudget = () => {
    if (!quoteBudgetRange || !quoteBudgetValue) return;
    const amount = Number(quoteBudgetRange.value);
    quoteBudgetValue.textContent = `₹${amount.toLocaleString('en-IN')}`;
    const min = Number(quoteBudgetRange.min || 0);
    const max = Number(quoteBudgetRange.max || 100);
    const progress = max > min ? ((amount - min) / (max - min)) * 100 : 0;
    quoteBudgetRange.style.setProperty('--range-progress', `${progress}%`);
    quoteBudgetRange.setAttribute('aria-valuetext', `₹${amount.toLocaleString('en-IN')}`);
  };
  quoteBudgetRange?.addEventListener('input', updateQuoteBudget);
  quoteBudgetRange?.addEventListener('change', updateQuoteBudget);
  updateQuoteBudget();

  // Prepare a WhatsApp enquiry addressed to AAROHI IT SOLUTIONS.
  // WhatsApp opens with a draft; the customer reviews it and presses Send.
  $('#quote-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const enquiry = {
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      interest: String(data.get('interest') || 'General enquiry'),
      budget: data.get('budget') ? `₹${Number(data.get('budget')).toLocaleString('en-IN')}` : 'Not decided',
      message: String(data.get('message') || '').trim()
    };
    const lines = [
      'Hello AAROHI IT SOLUTIONS! I would like to enquire about a PC build.',
      '',
      `Name: ${enquiry.name}`,
      `My contact number: ${enquiry.phone}`,
      `PC requirement: ${enquiry.interest}`,
      `Budget: ${enquiry.budget}`,
      `Additional requirements: ${enquiry.message || 'Not specified'}`
    ];
    // If a custom PC build has been configured, include its current selections as well.
    const builderSummary = document.querySelector('#builder-summary, #builder-feedback');
    if (builderSummary && builderSummary.textContent.trim()) {
      lines.push('', `Build details from website: ${builderSummary.textContent.trim()}`);
    }
    lines.push('', 'Please share suitable components, final pricing and availability. Thank you.');
    const whatsappUrl = `https://wa.me/919404807266?text=${encodeURIComponent(lines.join('\n'))}`;
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    const feedback = $('#form-feedback');
    feedback.textContent = 'WhatsApp is opening with your enquiry drafted. Review the details and press Send in WhatsApp to contact AAROHI IT SOLUTIONS.';
    feedback.classList.add('visible');
    showToast(opened ? 'WhatsApp enquiry prepared. Press Send in WhatsApp.' : 'If WhatsApp did not open, allow pop-ups or use the WhatsApp link again.');
  });

  // Phone login shell. Real OTP must be provided by the future backend/auth provider.
  $('#account-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const phone = $('#account-phone').value.trim();
    const feedback = $('#account-feedback');
    feedback.textContent = `Mobile number entered: ${phone}. OTP sending and verification will be added with the backend; no message has been sent in this preview.`;
    feedback.classList.add('visible');
  });

  // Planner carries answers to the enquiry form, then scrolls to the contact section.
  $('#planner-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const purposeMap = { Gaming: 'Gaming PC', Office: 'Office PC', Student: 'Student PC', Programming: 'Programming PC', Creator: 'Creator & Editing PC', Upgrade: 'PC Upgrade / Repair' };
    const purpose = $('#planner-purpose').value;
    const budget = $('#planner-budget').value;
    const includes = $('#planner-includes').value;
    const notes = $('#planner-notes').value.trim();
    $('#quote-form [name="interest"]').value = purposeMap[purpose] || 'Not sure yet';
    $('#quote-form [name="budget"]').value = budget;
    $('#quote-form [name="message"]').value = [`Use: ${purpose}`, `Budget: ${budget}`, `Includes: ${includes}`, notes ? `Requirements: ${notes}` : ''].filter(Boolean).join('\n');
    closeOverlays();
    $('#contact').scrollIntoView({ behavior: 'smooth' });
    showToast('Your build preferences were copied to the enquiry form. Add your contact details to continue.');
  });



  // Loop two two-line hero headlines with a gentle typewriter/erase effect.
  function initHeroTypewriter() {
    const firstLine = document.getElementById('hero-typewriter-first');
    const secondLine = document.getElementById('hero-typewriter-second');
    if (!firstLine || !secondLine) return;

    const headlines = [
      ['Your dream PC.', 'Built your way.'],
      ['Custom PCs.', 'Smarter solutions.']
    ];
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sleep = ms => new Promise(resolve => window.setTimeout(resolve, ms));

    if (reduceMotion) {
      firstLine.textContent = headlines[0][0];
      secondLine.textContent = headlines[0][1];
      return;
    }

    const typeLine = async (element, text) => {
      element.textContent = '';
      element.classList.add('typewriter-cursor');
      for (const character of text) {
        element.textContent += character;
        // A natural rhythm: punctuation breathes briefly, while normal characters stay snappy.
        const delay = /[.!?]/.test(character) ? 142 : (character === ' ' ? 58 : 42);
        await sleep(delay);
      }
    };

    const eraseLine = async (element) => {
      element.classList.add('typewriter-cursor');
      while (element.textContent.length > 0) {
        element.textContent = element.textContent.slice(0, -1);
        await sleep(21);
      }
    };

    const animateHeadline = async (headline) => {
      firstLine.classList.remove('typewriter-cursor');
      secondLine.classList.remove('typewriter-cursor');
      firstLine.textContent = '';
      secondLine.textContent = '';
      await typeLine(firstLine, headline[0]);
      firstLine.classList.remove('typewriter-cursor');
      await typeLine(secondLine, headline[1]);
      await sleep(2500); // Pause for 2.5 seconds after each completed headline.
      await eraseLine(secondLine);
      secondLine.classList.remove('typewriter-cursor');
      await eraseLine(firstLine);
      firstLine.classList.remove('typewriter-cursor');
      await sleep(260);
    };

    const runLoop = async () => {
      await sleep(220);
      while (true) {
        for (const headline of headlines) {
          await animateHeadline(headline);
        }
      }
    };
    afterEntryAccess(() => {
      // Entering the site starts the typewriter from its first character every time.
      firstLine.textContent = '';
      secondLine.textContent = '';
      runLoop();
    });
  }

  initHeroTypewriter();

  // Lightweight 3D cabinet tilt: desktop mouse only, with a small range so it feels premium rather than distracting.
  function initCabinetTilt() {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduceMotion || !finePointer) return;

    const targets = [
      ...document.querySelectorAll('.builds-section .build-image-wrap'),
      ...document.querySelectorAll('#pc-builder .cabinet-scene')
    ];

    targets.forEach(target => {
      target.addEventListener('pointerenter', event => {
        if (event.pointerType && event.pointerType !== 'mouse') return;
        target.classList.add('aarohi-tilt-active');
      });

      target.addEventListener('pointermove', event => {
        if (event.pointerType && event.pointerType !== 'mouse') return;
        const rect = target.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        const maxAngle = target.matches('.build-image-wrap') ? 2.5 : 1.8;
        target.style.setProperty('--aarohi-tilt-x', `${(x * maxAngle).toFixed(2)}deg`);
        target.style.setProperty('--aarohi-tilt-y', `${(-y * maxAngle).toFixed(2)}deg`);
      });

      target.addEventListener('pointerleave', () => {
        target.classList.remove('aarohi-tilt-active');
        target.style.setProperty('--aarohi-tilt-x', '0deg');
        target.style.setProperty('--aarohi-tilt-y', '0deg');
      });
    });
  }

  initCabinetTilt();

  // Hero entrance sequence: buttons bounce in first, then the assurance features
  // unfold from their blue vertical guide lines. Reduced-motion users see everything immediately.
  function initHeroEntrance() {
    const hero = document.querySelector('.hero-section');
    const actions = hero && hero.querySelector('.hero-actions');
    const assurances = hero && hero.querySelector('.hero-assurances');
    if (!hero || !actions || !assurances) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    hero.classList.add('hero-intro-staged');

    // Give the headline a moment to begin typing before the calls to action enter.
    window.setTimeout(() => {
      hero.classList.add('hero-intro-buttons-play');
    }, 1900);

    // Both buttons are finished landing before the three feature notes reveal in sequence.
    window.setTimeout(() => {
      hero.classList.add('hero-intro-assurances-play');
    }, 3100);

    // Return to the site's normal hover/interaction styles after the entrance completes.
    window.setTimeout(() => {
      hero.classList.remove('hero-intro-staged', 'hero-intro-buttons-play', 'hero-intro-assurances-play');
    }, 4400);
  }

  // The entrance sequence must be scheduled after entry, not on page load;
  // otherwise its 4.4-second cleanup can remove the bounce classes behind the gate.
  afterEntryAccess(initHeroEntrance);

  // Reveal content blocks smoothly whenever a section enters the viewport.
  // Reveal state is intentionally retained so scrolling away and returning
  // replays the animation instead of making each block animate only once.
  let sectionRevealTargets = [];
  let sectionRevealObserver = null;

  function initSectionReveals() {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return;

    const groups = [
      { selector: '#categories .section-heading', direction: 'up' },
      { selector: '#categories .category-card', direction: 'up', stagger: 85 },
      { selector: '#builds .section-heading', direction: 'up' },
      { selector: '#builds .build-filter-row', direction: 'up' },
      { selector: '#builds .build-card', direction: 'up', stagger: 90 },
      { selector: '#builds .disclaimer-line', direction: 'up' },
      { selector: '#our-work .section-heading', direction: 'up' },
      { selector: '#our-work .showcase-card', direction: 'up', stagger: 100 },
      { selector: '#our-work .showcase-disclaimer', direction: 'up' },
      { selector: '#customizer .customizer-copy', direction: 'left' },
      { selector: '#customizer .customizer-preview', direction: 'right' },
      { selector: '#pc-builder .builder-section-heading', direction: 'up' },
      { selector: '#pc-builder .platform-picker', direction: 'up' },
      // Platform options enter from opposite sides inside the processor picker.
      { selector: '#pc-builder .platform-choice[data-platform="intel"]', direction: 'left' },
      { selector: '#pc-builder .platform-choice[data-platform="amd"]', direction: 'right' },
      { selector: '#pc-builder .component-builder-form', direction: 'left' },
      { selector: '#pc-builder .build-summary-card', direction: 'right' },
      { selector: '#services .section-heading', direction: 'up' },
      { selector: '#services .service-card', direction: 'up', stagger: 95 },
      { selector: '#why-choose-us .why-aarohi-copy', direction: 'left' },
      { selector: '#why-choose-us .why-aarohi-point', direction: 'right', stagger: 100 },
      { selector: '#how-it-works .process-intro', direction: 'left' },
      { selector: '#how-it-works .process-step', direction: 'right', stagger: 110 },
      { selector: '#about .about-copy', direction: 'left' },
      { selector: '#about .contact-card', direction: 'right' },
      { selector: '.site-footer .footer-main > *', direction: 'up', stagger: 90 },
      { selector: '.site-footer .footer-bottom', direction: 'up' }
    ];

    const targets = [];
    groups.forEach(group => {
      $$(group.selector).forEach((element, index) => {
        // Do not animate hidden/modal content with the page scroll observer.
        if (element.closest('.overlay, .budget-build-dialog')) return;
        element.classList.add('aarohi-scroll-reveal');
        if (group.direction === 'left') element.classList.add('aarohi-reveal-left');
        else if (group.direction === 'right') element.classList.add('aarohi-reveal-right');
        const delay = group.stagger ? Math.min(index * group.stagger, 420) : 0;
        element.style.setProperty('--aarohi-reveal-delay', `${delay}ms`);
        targets.push(element);
      });
    });

    sectionRevealTargets = targets;
    if (!targets.length) return;

    sectionRevealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const element = entry.target;
        if (entry.isIntersecting) {
          element.classList.add('aarohi-revealed');
        } else {
          // Reset on leaving so the same element animates again on re-entry.
          element.classList.remove('aarohi-revealed');
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    targets.forEach(element => sectionRevealObserver.observe(element));
  }

  // When a navigation link points to a section already on screen, its reveal
  // elements may not cross an observer boundary. Reset/replay those elements
  // explicitly so buttons such as "Build my PC" always bring the destination
  // section back in with its entrance animation.
  function replaySectionReveals(section) {
    if (!section || !sectionRevealTargets.length) return;
    const nowVisible = [];
    sectionRevealTargets.forEach(element => {
      if (element !== section && !section.contains(element)) return;
      element.classList.remove('aarohi-revealed');
      const rect = element.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) nowVisible.push(element);
    });
    requestAnimationFrame(() => {
      nowVisible.forEach(element => {
        // Restart the transition from its initial state in a deterministic way.
        void element.offsetWidth;
        element.classList.add('aarohi-revealed');
      });
    });
  }

  // Do not pre-reveal hidden sections while the entry gate is still covering the site.
  afterEntryAccess(initSectionReveals);

  // Replay reveals whenever a visitor navigates back to a section, including
  // in-page hero buttons and navigation links. Other scroll reveals also repeat
  // naturally as elements leave and re-enter the viewport.
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (target) replaySectionReveals(target);
    });
  });

  // Update the year in one place.
  $('#current-year').textContent = new Date().getFullYear();
})();
