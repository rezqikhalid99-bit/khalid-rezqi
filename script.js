(function () {
  const config = window.SUPABASE_CONFIG || {};
  const hasSupabase = Boolean(window.supabase && config.url && config.anonKey);
  const client = hasSupabase ? window.supabase.createClient(config.url, config.anonKey) : null;
  const CACHE_KEY = 'prf-public-cache-v2';
  const OLD_CACHE_KEYS = ['prf-public-cache-v1'];
  try { OLD_CACHE_KEYS.forEach(function (k) { localStorage.removeItem(k); }); } catch (_err) { /* ignore */ }
  const PUBLIC_TABLES = ['site_settings', 'offerings', 'resources', 'faqs', 'subjects', 'schedules', 'testimonials'];

  const languageToggle = document.getElementById('language-toggle');
  const form = document.getElementById('registerForm');
  const message = document.getElementById('formMessage');
  const toast = document.getElementById('toast');

  let language = 'ar';
  try {
    const storedLang = localStorage.getItem('prf-language');
    if (storedLang === 'ar' || storedLang === 'fr') language = storedLang;
  } catch (_err) { /* ignore storage restrictions */ }

  let toastTimer;
  let realtimeTimer;
  let publicRealtimeChannel = null;

  const state = {
    settings: null,
    offerings: null,
    resources: null,
    faqs: null,
    subjects: null,
    schedules: null,
    testimonials: null
  };

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
    });
  }

  function safeHttpUrl(value) {
    const raw = String(value || '').trim();
    return /^https?:\/\//i.test(raw) ? raw : '';
  }

  function normalizeMoroccanPhone(raw) {
    let digits = String(raw || '').replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('00')) digits = digits.slice(2);
    if (digits.length === 10 && digits.startsWith('0')) digits = '212' + digits.slice(1);
    return digits;
  }

  function showToast(text) {
    if (!toast || !text) return;
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3200);
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (_err) {
      return null;
    }
  }

  function writeCache() {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        cached_at: Date.now(),
        settings: state.settings,
        offerings: state.offerings,
        resources: state.resources,
        faqs: state.faqs,
        subjects: state.subjects,
        schedules: state.schedules,
        testimonials: state.testimonials
      }));
    } catch (_err) { /* ignore quota/privacy errors */ }
  }

  function localized(row, key, fallback) {
    return row[key + '_' + language] || row[key + (language === 'ar' ? '_fr' : '_ar')] || fallback || '';
  }

  function applySeo() {
    const seo = state.settings && state.settings.seo;
    if (!seo) return;
    const meta = document.querySelector('meta[name="description"]');
    const nextDesc = language === 'ar' ? seo.description_ar : seo.description_fr;
    const nextTitle = language === 'ar' ? seo.title_ar : seo.title_fr;
    if (meta && nextDesc) meta.content = nextDesc;
    if (nextTitle) document.title = nextTitle;
  }

  function renderAllDynamic() {
    if (state.settings) applySettings(state.settings);
    if (Array.isArray(state.offerings)) renderOfferings(state.offerings);
    renderResources();
    if (Array.isArray(state.faqs)) renderFaqs(state.faqs);
    if (Array.isArray(state.subjects)) renderSubjects(state.subjects);
    renderSchedule(Array.isArray(state.schedules) ? state.schedules : []);
    if (Array.isArray(state.testimonials)) renderTestimonials(state.testimonials);
  }

  function setLanguage(next) {
    language = next === 'fr' ? 'fr' : 'ar';
    try { localStorage.setItem('prf-language', language); } catch (_err) { /* ignore */ }
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar][data-fr]').forEach(function (element) {
      element.innerHTML = element.getAttribute('data-' + language);
    });
    document.querySelectorAll('[data-placeholder-ar][data-placeholder-fr]').forEach(function (element) {
      element.placeholder = element.getAttribute('data-placeholder-' + language);
    });
    if (languageToggle) {
      languageToggle.textContent = language === 'ar' ? 'FR' : 'عربي';
      languageToggle.setAttribute('aria-label', language === 'ar' ? 'Passer en français' : 'التبديل إلى العربية');
    }
    applySeo();
    renderAllDynamic();
  }

  function renderOfferings(rows) {
    const grid = document.getElementById('offerings-grid');
    if (!grid) return;
    const active = rows
      .filter(function (row) { return row.active !== false; })
      .sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); });
    if (!active.length) return;
    const fallbackSubjects = language === 'ar' ? 'رياضيات • فيزياء' : 'Maths • Physique';
    grid.innerHTML = active.map(function (row, index) {
      const title = localized(row, 'title', row.level || '');
      const description = localized(row, 'description');
      const meta = ['FONDATIONS', 'PROGRESSION', 'EXCELLENCE'][index] || 'PROGRAMME';
      const subjectsText = Array.isArray(row.subjects) && row.subjects.length ? row.subjects.join(' • ') : fallbackSubjects;
      const priceText = row.price != null && row.price !== ''
        ? '<span class="level-price" translate="no">' + escapeHtml(Number(row.price).toLocaleString(language === 'ar' ? 'ar-MA' : 'fr-FR')) + ' ' + (language === 'ar' ? 'د.م.' : 'DH') + '</span>'
        : '';
      return '<article class="level-card ' + (row.popular ? 'featured-level' : '') + '">'
        + '<div class="level-top"><span class="level-index">' + String(index + 1).padStart(2, '0') + ' / ' + meta + '</span>'
        + (row.popular ? '<span class="popular-tag">' + (language === 'ar' ? 'الأكثر طلباً' : 'Populaire') + '</span>' : '<span class="level-symbol">↗</span>')
        + '</div><div class="level-emoji">' + ['✳', '∠', '⚛'][index % 3] + '</div>'
        + '<h3>' + escapeHtml(title) + '</h3>'
        + '<p>' + escapeHtml(description) + '</p>'
        + priceText
        + '<div class="level-footer"><span>' + escapeHtml(subjectsText) + '</span><span class="level-arrow">↗</span></div></article>';
    }).join('');
    const offersGrid = document.getElementById('offers-grid');
    if (offersGrid) {
      const currency = language === 'ar' ? 'د.م.' : 'DH';
      const period = language === 'ar' ? 'أسبوعياً' : 'semaine';
      const ctaText = language === 'ar' ? 'سجّل في هذه الباقة' : 'Choisir cette formule';
      const summaryFeature = language === 'ar' ? 'ملخصات وتمارين مع التصحيح' : 'Fiches et exercices corrigés';
      const followFeature = language === 'ar' ? 'تتبع مستمر وتواصل مع الأسرة' : 'Suivi régulier et échanges avec la famille';
      offersGrid.innerHTML = active.map(function (row, index) {
        const title = localized(row, 'title', row.level || '');
        const subtitle = row.duration || localized(row, 'description');
        const badge = row.popular
          ? (language === 'ar' ? 'الأكثر طلباً' : 'Populaire')
          : (language === 'ar' ? 'باقة أسبوعية' : 'Formule hebdomadaire');
        const spark = ['✳', '∠', '⚛'][index % 3];
        const hasPrice = row.price != null && row.price !== '';
        const priceHtml = hasPrice
          ? '<div class="price-amount" translate="no"><strong>' + escapeHtml(Number(row.price).toLocaleString(language === 'ar' ? 'ar-MA' : 'fr-FR')) + '</strong><span>' + escapeHtml(currency) + ' / <small>' + escapeHtml(period) + '</small></span></div>'
          : '<div class="price-amount"><span>' + escapeHtml(language === 'ar' ? 'الثمن عند التواصل' : 'Tarif sur demande') + '</span></div>';
        const subjectsItems = Array.isArray(row.subjects) && row.subjects.length
          ? row.subjects.map(function (subject) { return '<li><span>✓</span><span>' + escapeHtml(subject) + '</span></li>'; }).join('')
          : '';
        const levelAttr = row.level ? ' data-select-level="' + escapeHtml(row.level) + '"' : '';
        return '<article class="price-card' + (row.popular ? ' featured-price-card' : '') + '">'
          + '<div class="price-card-top"><span class="gold-label">' + escapeHtml(badge) + '</span><span class="price-spark">' + spark + '</span></div>'
          + '<h3>' + escapeHtml(title) + '</h3>'
          + (subtitle ? '<p>' + escapeHtml(subtitle) + '</p>' : '')
          + priceHtml
          + '<div class="price-divider"></div>'
          + '<ul class="offer-features">' + subjectsItems
          + '<li><span>✓</span><span>' + escapeHtml(summaryFeature) + '</span></li>'
          + '<li><span>✓</span><span>' + escapeHtml(followFeature) + '</span></li></ul>'
          + '<a href="#contact" class="button button-gold price-cta"' + levelAttr + '><span>' + escapeHtml(ctaText) + '</span><span>↗</span></a>'
          + '</article>';
      }).join('');
      offersGrid.querySelectorAll('[data-select-level]').forEach(function (link) {
        link.addEventListener('click', function () {
          const select = document.querySelector('#registerForm select[name="level"]');
          if (select && link.dataset.selectLevel) select.value = link.dataset.selectLevel;
        });
      });
    }
  }

  const LEVELS_PLAYLIST = [
    // التعليم الابتدائي (Primaire) — 6
    { cycle: 'Primaire', code: '1AP', title_ar: 'الأول ابتدائي', title_fr: '1ère année primaire' },
    { cycle: 'Primaire', code: '2AP', title_ar: 'الثاني ابتدائي', title_fr: '2ème année primaire' },
    { cycle: 'Primaire', code: '3AP', title_ar: 'الثالث ابتدائي', title_fr: '3ème année primaire' },
    { cycle: 'Primaire', code: '4AP', title_ar: 'الرابع ابتدائي', title_fr: '4ème année primaire' },
    { cycle: 'Primaire', code: '5AP', title_ar: 'الخامس ابتدائي', title_fr: '5ème année primaire' },
    { cycle: 'Primaire', code: '6AP', title_ar: 'السادس ابتدائي', title_fr: '6ème année primaire' },
    // التعليم الإعدادي (Collège) — 3
    { cycle: 'Collège', code: '1AC', title_ar: 'الأولى إعدادي', title_fr: '1ère année collège' },
    { cycle: 'Collège', code: '2AC', title_ar: 'الثانية إعدادي', title_fr: '2ème année collège' },
    { cycle: 'Collège', code: '3AC', title_ar: 'الثالثة إعدادي', title_fr: '3ème année collège' },
    // الثانوي التأهيلي (Lycée) — 3
    { cycle: 'Lycée', code: 'TC', title_ar: 'الجذع المشترك العلمي', title_fr: 'Tronc commun scientifique' },
    { cycle: 'Lycée', code: '1BAC', title_ar: 'الأولى بكالوريا', title_fr: '1ère année baccalauréat' },
    { cycle: 'Lycée', code: '2BAC', title_ar: 'الثانية بكالوريا', title_fr: '2ème année baccalauréat' }
  ];

  let activeResourceFilter = 'all';

  function renderResources() {
    const container = document.getElementById('resources-grid');
    const filtersEl = document.getElementById('resource-filters');
    if (!container) return;

    const groups = [
      { key: 'Primaire', index: '01', ar: 'التعليم الابتدائي', fr: 'Primaire' },
      { key: 'Collège', index: '02', ar: 'التعليم الإعدادي', fr: 'Collège' },
      { key: 'Lycée', index: '03', ar: 'الثانوي التأهيلي', fr: 'Lycée' }
    ];

    const counts = { all: LEVELS_PLAYLIST.length, Primaire: 0, Collège: 0, Lycée: 0 };
    LEVELS_PLAYLIST.forEach(function (item) {
      counts[item.cycle] = (counts[item.cycle] || 0) + 1;
    });

    if (filtersEl) {
      filtersEl.querySelectorAll('[data-level-filter]').forEach(function (btn) {
        const key = btn.dataset.levelFilter;
        const base = btn.getAttribute('data-' + language) || btn.textContent;
        const n = counts[key] != null ? counts[key] : 0;
        btn.innerHTML = escapeHtml(base) + ' <span class="filter-count">' + n + '</span>';
        btn.classList.toggle('active', activeResourceFilter === key);
        if (!btn.dataset.bound) {
          btn.dataset.bound = '1';
          btn.addEventListener('click', function () {
            activeResourceFilter = key;
            renderResources();
          });
        }
      });
    }

    const visibleGroups = groups.filter(function (g) {
      return activeResourceFilter === 'all' || activeResourceFilter === g.key;
    });

    container.className = 'levels-playlist';
    container.innerHTML = visibleGroups.map(function (group) {
      const items = LEVELS_PLAYLIST.filter(function (item) { return item.cycle === group.key; });
      const groupTitle = language === 'ar' ? group.ar : group.fr;
      const countText = language === 'ar' ? items.length + ' مستويات' : items.length + ' niveaux';
      const rowsHtml = items.map(function (item, idx) {
        const title = language === 'ar' ? item.title_ar : item.title_fr;
        const cta = language === 'ar' ? 'اختر المستوى ↗' : 'Choisir ↗';
        return '<li class="playlist-item">'
          + '<a href="#contact" class="playlist-row" data-pick-cycle="' + escapeHtml(item.cycle) + '" data-pick-label="' + escapeHtml(title + ' (' + item.code + ')') + '">'
          + '<span class="playlist-num">' + String(idx + 1).padStart(2, '0') + '</span>'
          + '<span class="playlist-title">' + escapeHtml(title) + '</span>'
          + '<span class="playlist-code" translate="no">' + escapeHtml(item.code) + '</span>'
          + '<span class="playlist-cta">' + escapeHtml(cta) + '</span>'
          + '</a></li>';
      }).join('');
      return '<section class="playlist-group">'
        + '<div class="playlist-group-head"><h3><span>' + group.index + '</span>' + escapeHtml(groupTitle) + '</h3><small>' + escapeHtml(countText) + '</small></div>'
        + '<ol class="playlist-list">' + rowsHtml + '</ol>'
        + '</section>';
    }).join('');

    container.querySelectorAll('[data-pick-cycle]').forEach(function (link) {
      link.addEventListener('click', function () {
        const select = document.querySelector('#registerForm select[name="level"]');
        const textarea = document.querySelector('#registerForm textarea[name="message"]');
        if (select && link.dataset.pickCycle) select.value = link.dataset.pickCycle;
        if (textarea && link.dataset.pickLabel && !textarea.value.trim()) {
          textarea.value = (language === 'ar' ? 'المستوى المطلوب: ' : 'Niveau souhaité : ') + link.dataset.pickLabel;
        }
      });
    });
  }

  function renderFaqs(rows) {
    const list = document.getElementById('faq-list');
    if (!list) return;
    const active = rows
      .filter(function (row) { return row.active !== false; })
      .sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); });
    if (!active.length) return;
    list.innerHTML = active.map(function (row) {
      return '<details><summary>' + escapeHtml(localized(row, 'question')) + '<span>＋</span></summary><p>' + escapeHtml(localized(row, 'answer')) + '</p></details>';
    }).join('');
  }

  function renderSubjects(rows) {
    const list = document.getElementById('subjects-list');
    if (!list) return;
    const active = rows
      .filter(function (row) { return row.active !== false; })
      .sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); });
    if (!active.length) return;
    list.innerHTML = active.map(function (row) {
      const name = localized(row, 'name', '');
      const program = localized(row, 'program', '');
      return '<span title="' + escapeHtml(program) + '">' + escapeHtml(name) + (row.category ? ' <small>' + escapeHtml(row.category) + '</small>' : '') + '</span>';
    }).join('');
  }

  const DEFAULT_SCHEDULE = [
    { weekday_ar: 'الإثنين', weekday_fr: 'Lundi', start_time: '18:00', end_time: '20:00', format_ar: 'التعليم الابتدائي · رياضيات · عن بُعد أو حضوري', format_fr: 'Primaire · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 1 },
    { weekday_ar: 'الثلاثاء', weekday_fr: 'Mardi', start_time: '18:00', end_time: '20:00', format_ar: 'التعليم الإعدادي · رياضيات · عن بُعد أو حضوري', format_fr: 'Collège · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 2 },
    { weekday_ar: 'الأربعاء', weekday_fr: 'Mercredi', start_time: '18:00', end_time: '20:00', format_ar: 'الثانوي التأهيلي · رياضيات · عن بُعد أو حضوري', format_fr: 'Lycée · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 3 },
    { weekday_ar: 'الخميس', weekday_fr: 'Jeudi', start_time: '18:00', end_time: '20:00', format_ar: 'التعليم الإعدادي · فيزياء وكيمياء · عن بُعد أو حضوري', format_fr: 'Collège · Physique-Chimie · En ligne ou présentiel', seats: 10, active: true, sort_order: 4 },
    { weekday_ar: 'الجمعة', weekday_fr: 'Vendredi', start_time: '18:00', end_time: '20:00', format_ar: 'الثانوي التأهيلي · فيزياء وكيمياء · عن بُعد أو حضوري', format_fr: 'Lycée · Physique-Chimie · En ligne ou présentiel', seats: 10, active: true, sort_order: 5 },
    { weekday_ar: 'السبت', weekday_fr: 'Samedi', start_time: '09:00', end_time: '11:00', format_ar: 'التعليم الابتدائي · رياضيات · عن بُعد أو حضوري', format_fr: 'Primaire · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 6 },
    { weekday_ar: 'السبت', weekday_fr: 'Samedi', start_time: '11:30', end_time: '13:30', format_ar: 'التعليم الإعدادي · رياضيات · عن بُعد أو حضوري', format_fr: 'Collège · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 7 },
    { weekday_ar: 'السبت', weekday_fr: 'Samedi', start_time: '15:00', end_time: '17:00', format_ar: 'الثانوي التأهيلي · رياضيات · عن بُعد أو حضوري', format_fr: 'Lycée · Maths · En ligne ou présentiel', seats: 10, active: true, sort_order: 8 },
    { weekday_ar: 'الأحد', weekday_fr: 'Dimanche', start_time: '09:30', end_time: '11:30', format_ar: 'التعليم الإعدادي · فيزياء وكيمياء · عن بُعد أو حضوري', format_fr: 'Collège · Physique-Chimie · En ligne ou présentiel', seats: 10, active: true, sort_order: 9 },
    { weekday_ar: 'الأحد', weekday_fr: 'Dimanche', start_time: '14:00', end_time: '16:00', format_ar: 'الثانوي التأهيلي · فيزياء وكيمياء · عن بُعد أو حضوري', format_fr: 'Lycée · Physique-Chimie · En ligne ou présentiel', seats: 10, active: true, sort_order: 10 }
  ];

  function renderSchedule(rows) {
    const list = document.getElementById('schedule-list');
    if (!list) return;
    let active = (Array.isArray(rows) ? rows : [])
      .filter(function (row) { return row.active !== false; })
      .sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); });
    if (!active.length) active = DEFAULT_SCHEDULE;
    list.innerHTML = active.map(function (row) {
      const day = localized(row, 'weekday', '');
      const format = localized(row, 'format', '');
      const time = String(row.start_time || '').slice(0, 5) + ' – ' + String(row.end_time || '').slice(0, 5);
      return '<article class="schedule-item"><span class="schedule-day">' + escapeHtml(day) + '</span>'
        + '<strong>' + escapeHtml(time) + '</strong>'
        + '<span class="schedule-format">' + escapeHtml(format) + '</span>'
        + (row.seats != null ? '<span class="schedule-seats">' + (language === 'ar' ? 'المقاعد' : 'Places') + ': ' + escapeHtml(row.seats) + '</span>' : '')
        + '</article>';
    }).join('');
  }

  function renderTestimonials(rows) {
    const grid = document.getElementById('testimonials-grid');
    if (!grid) return;
    const active = rows
      .filter(function (row) { return row.active !== false; })
      .sort(function (a, b) { return (a.sort_order || 0) - (b.sort_order || 0); });
    if (!active.length) return;
    grid.innerHTML = active.slice(0, 6).map(function (row) {
      const quote = localized(row, 'quote', '');
      const rating = Math.max(0, Math.min(5, Math.round(Number(row.rating) || 5)));
      const avatarUrl = safeHttpUrl(row.photo_url);
      const avatar = avatarUrl
        ? '<img class="testimonial-avatar" src="' + escapeHtml(avatarUrl) + '" alt="' + escapeHtml(row.name || '') + '" style="object-fit:cover">'
        : '<span class="testimonial-avatar">' + escapeHtml(row.initials || (row.name || '?').slice(0, 1)) + '</span>';
      return '<article class="testimonial-card"><span class="testimonial-stars">' + '★'.repeat(rating) + '☆'.repeat(5 - rating) + '</span>'
        + '<p>« ' + escapeHtml(quote) + ' »</p>'
        + '<div class="testimonial-person">' + avatar
        + '<span><strong>' + escapeHtml(row.name) + '</strong><small>' + escapeHtml(row.result || row.level || '') + '</small></span></div></article>';
    }).join('');
  }

  function applySettings(data) {
    if (!data || typeof data !== 'object') return;
    if (data.profile) {
      const profile = data.profile;
      const nameEl = document.getElementById('teacher-name');
      const titleEl = document.getElementById('teacher-title');
      const bioEl = document.getElementById('teacher-bio');
      if (nameEl && profile.name) nameEl.textContent = profile.name;
      if (titleEl && profile.title) titleEl.textContent = profile.title;
      if (bioEl && profile.bio) {
        bioEl.textContent = profile.bio;
        bioEl.removeAttribute('data-ar');
        bioEl.removeAttribute('data-fr');
      }
      const photoUrl = safeHttpUrl(profile.photo_url);
      const photo = document.getElementById('teacher-photo');
      const initials = document.getElementById('teacher-initials');
      if (photo && initials) {
        if (photoUrl) {
          photo.alt = profile.name || 'PRF_KHALID_REZQI';
          photo.onerror = function () {
            photo.hidden = true;
            initials.hidden = false;
          };
          photo.src = photoUrl;
          photo.hidden = false;
          initials.hidden = true;
        } else {
          photo.hidden = true;
          initials.hidden = false;
        }
      }
      if (profile.city) {
        const cityLabel = profile.city + (language === 'ar' ? '، المغرب' : ', Maroc');
        const heroCity = document.querySelector('.hero-bottom span:last-child');
        const contactCity = document.getElementById('contact-city');
        if (heroCity) heroCity.textContent = cityLabel;
        if (contactCity) contactCity.textContent = cityLabel;
      }
      const contactLinks = document.getElementById('profile-contact-links');
      if (contactLinks) {
        const links = [];
        if (profile.phone) {
          const tel = String(profile.phone).replace(/[^\d+]/g, '');
          if (tel) links.push('<a href="tel:' + escapeHtml(tel) + '">' + escapeHtml(profile.phone) + '</a>');
        }
        if (profile.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
          links.push('<a href="mailto:' + escapeHtml(profile.email) + '">' + escapeHtml(profile.email) + '</a>');
        }
        ['facebook', 'instagram', 'linkedin'].forEach(function (network) {
          const url = safeHttpUrl(profile[network]);
          if (url) links.push('<a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' + network + ' ↗</a>');
        });
        contactLinks.innerHTML = links.join('');
      }
      if (profile.whatsapp) {
        const phone = normalizeMoroccanPhone(profile.whatsapp);
        const waLink = document.getElementById('whatsapp-link');
        if (waLink && phone) waLink.href = 'https://wa.me/' + phone;
      }
    }

    applySeo();

    const bannerText = data.announcement && data.announcement.enabled && data.announcement.text
      ? String(data.announcement.text[language] || data.announcement.text.ar || data.announcement.text.fr || '').trim()
      : '';
    const currentBanner = document.querySelector('.announcement-banner');
    if (bannerText) {
      const banner = currentBanner || document.createElement('div');
      banner.className = 'announcement-banner';
      banner.setAttribute('role', 'status');
      banner.textContent = bannerText;
      if (!currentBanner) {
        const header = document.querySelector('.site-header');
        if (header) header.after(banner);
      }
    } else if (currentBanner) {
      currentBanner.remove();
    }

    const main = document.querySelector('main');
    if (!main) return;
    if (data.maintenance && data.maintenance.enabled) {
      let maintenanceNotice = document.getElementById('maintenance-notice');
      if (!maintenanceNotice) {
        maintenanceNotice = document.createElement('section');
        maintenanceNotice.id = 'maintenance-notice';
        maintenanceNotice.className = 'maintenance-notice';
        maintenanceNotice.setAttribute('role', 'status');
        main.prepend(maintenanceNotice);
      }
      maintenanceNotice.textContent = data.maintenance.message || (language === 'ar' ? 'الموقع قيد التحديث' : 'Site en cours de maintenance');
      main.classList.add('maintenance-active');
    } else {
      main.classList.remove('maintenance-active');
      const maintenanceNotice = document.getElementById('maintenance-notice');
      if (maintenanceNotice) maintenanceNotice.remove();
    }
  }

  function hydrateFromCache() {
    const cached = readCache();
    if (!cached) return;
    if (cached.settings) state.settings = cached.settings;
    if (Array.isArray(cached.offerings)) state.offerings = cached.offerings;
    if (Array.isArray(cached.resources)) state.resources = cached.resources;
    if (Array.isArray(cached.faqs)) state.faqs = cached.faqs;
    if (Array.isArray(cached.subjects)) state.subjects = cached.subjects;
    if (Array.isArray(cached.schedules)) state.schedules = cached.schedules;
    if (Array.isArray(cached.testimonials)) state.testimonials = cached.testimonials;
    renderAllDynamic();
  }

  function subscribePublicRealtime() {
    if (!client || publicRealtimeChannel) return;
    const channel = client.channel('public-site-live-updates');
    PUBLIC_TABLES.forEach(function (table) {
      channel.on('postgres_changes', { event: '*', schema: 'public', table: table }, function () {
        clearTimeout(realtimeTimer);
        realtimeTimer = setTimeout(function () {
          loadPublicData().catch(function (error) {
            console.error('Unable to refresh public content:', error.message);
          });
        }, 300);
      });
    });
    publicRealtimeChannel = channel.subscribe();
  }

  async function loadPublicData() {
    if (!client) return;
    const results = await Promise.all(PUBLIC_TABLES.map(function (table) {
      return client.from(table).select('*');
    }));
    let loadedAny = false;
    results.forEach(function (result, index) {
      const table = PUBLIC_TABLES[index];
      if (result.error) {
        console.error('Unable to load public content from ' + table + ':', result.error.message);
        return;
      }
      loadedAny = true;
      if (table === 'site_settings') {
        state.settings = (result.data && result.data[0] && result.data[0].data) || {};
      } else {
        state[table] = result.data || [];
      }
    });
    if (loadedAny) {
      renderAllDynamic();
      writeCache();
    }
    subscribePublicRealtime();
  }

  if (languageToggle) {
    languageToggle.addEventListener('click', function () {
      setLanguage(language === 'ar' ? 'fr' : 'ar');
    });
  }
  hydrateFromCache();
  setLanguage(language);

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById('mobile-menu');
  const nav = document.getElementById('nav-links');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.textContent = isOpen ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';
      });
    });
  }

  if (form) {
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      message.textContent = '';
      message.classList.remove('error');

      const fields = new FormData(form);
      // Honeypot check: silently ignore automated bot submissions
      if (String(fields.get('website') || '').trim() !== '') {
        form.reset();
        return;
      }

      const inquiry = {
        student_name: String(fields.get('student_name') || '').trim(),
        level: String(fields.get('level') || '').trim(),
        phone: String(fields.get('phone') || '').trim(),
        message: String(fields.get('message') || '').trim(),
        status: 'new'
      };

      const phoneDigits = inquiry.phone.replace(/\D/g, '');
      if (inquiry.student_name.length < 2 || inquiry.student_name.length > 120) {
        message.textContent = language === 'ar' ? 'يرجى إدخال اسم صحيح (حرفان على الأقل).' : 'Veuillez saisir un nom valide (2 caractères minimum).';
        message.classList.add('error');
        return;
      }
      if (!inquiry.level) {
        message.textContent = language === 'ar' ? 'يرجى اختيار المستوى الدراسي.' : 'Veuillez choisir un niveau scolaire.';
        message.classList.add('error');
        return;
      }
      if (inquiry.phone.length < 6 || inquiry.phone.length > 24 || phoneDigits.length < 8) {
        message.textContent = language === 'ar' ? 'يرجى إدخال رقم هاتف صحيح.' : 'Veuillez saisir un numéro de téléphone valide.';
        message.classList.add('error');
        return;
      }
      if (inquiry.message.length > 1000) {
        message.textContent = language === 'ar' ? 'الرسالة طويلة جداً (الحد الأقصى 1000 حرف).' : 'Message trop long (1000 caractères maximum).';
        message.classList.add('error');
        return;
      }

      if (!client) {
        message.textContent = language === 'ar'
          ? 'نموذج التسجيل جاهز، لكن يجب إعداد Supabase لتفعيل إرسال الطلبات.'
          : 'Le formulaire est prêt ; configurez Supabase pour activer l’envoi des demandes.';
        message.classList.add('error');
        return;
      }

      const submit = form.querySelector('button[type="submit"]');
      submit.disabled = true;
      try {
        const result = await client.from('inquiries').insert(inquiry);
        if (result.error) throw result.error;
        const okText = language === 'ar'
          ? 'شكراً! تم استلام طلبك وسنتواصل معك قريباً.'
          : 'Merci ! Votre demande a bien été reçue.';
        message.textContent = okText;
        showToast(okText);
        form.reset();
      } catch (error) {
        console.error('Unable to submit registration request:', error.message);
        message.textContent = language === 'ar'
          ? 'تعذر إرسال الطلب. يرجى المحاولة لاحقاً أو التواصل عبر واتساب.'
          : 'Envoi impossible. Réessayez ou contactez-nous sur WhatsApp.';
        message.classList.add('error');
      } finally {
        submit.disabled = false;
      }
    });
  }

  loadPublicData().catch(function (error) {
    console.error('Unable to load public content:', error.message);
  });
})();
