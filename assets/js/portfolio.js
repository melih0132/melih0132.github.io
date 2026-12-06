const LOCALE = document.documentElement.lang.startsWith('fr') ? 'fr' : 'en';

const I18N = {
  en: {
    homePath: '/en/',
    projectFilterUi: {
      searchPlaceholder: 'Search by technology…',
      searchAriaLabel: 'Filter projects by technology',
      filterChipsAriaLabel: 'Active filters (match all)',
      removeFilterChipAriaPrefix: 'Remove filter',
      filterByTagAriaPrefix: 'Filter by',
      sortFeatured: 'Featured',
      sortChrono: 'Chronological',
      sortAriaLabel: 'Sort projects (Featured or Chronological)',
      resultsCount: (n) => `${n} project${n === 1 ? '' : 's'}`,
      indexBtn: (n) => `Index · ${n}`,
      indexTitle: (n) => `Available stack · ${n} technologies`,
      notFound: (q) => `“${q}” is not in this portfolio`,
      closestHint: 'Try one of the available technologies:'
    },
    contactForm: {
      sending: 'Sending…',
      success: 'Thank you! Your message has been sent.',
      error: 'An error occurred. Please try again.'
    },
    spotlight: {
      dialogLabel: 'Image preview',
      close: 'Close',
      previous: 'Previous image',
      next: 'Next image',
      open: 'Enlarge image'
    },
    oceanPower: {
      enable: 'Reduced ocean',
      disable: 'Full ocean',
      forced: 'Ocean reduced (system preference)'
    },
    oceanPause: {
      pause: 'Pause ocean',
      resume: 'Resume ocean'
    },
    commandPalette: {
      dialogLabel: 'Command palette',
      triggerLabel: 'Command palette',
      placeholder: 'Jump to project, technology, or action…',
      empty: 'No matches',
      sections: 'Sections',
      projects: 'Projects',
      technologies: 'Technologies',
      actions: 'Actions',
      home: 'Home',
      projectsSection: 'Projects',
      about: 'About',
      contact: 'Contact',
      langFr: 'Switch to French',
      langEn: 'Switch to English',
      cv: 'Open resume (PDF)',
      copyEmail: 'Copy email address',
      filterByPrefix: 'Filter ·',
      featuredMeta: 'Featured',
      githubMeta: 'GitHub ↗',
      oceanOn: 'Enable reduced ocean',
      oceanOff: 'Disable reduced ocean',
      oceanPause: 'Pause ocean',
      oceanResume: 'Resume ocean',
      feedPond: 'Scatter food for koi',
      feedModeOn: 'Enable feed mode (F)',
      feedModeOff: 'Disable feed mode (F)',
      openTerminal: 'Open mini-terminal',
      pondThemes: 'Pond ambiance',
      footNav: '↑↓ navigate · ↵ open · Esc close'
    },
    projectToc: {
      label: 'On this page',
      toggle: 'Contents'
    },
    toast: {
      oceanPaused: 'Ocean paused · Space to resume',
      oceanResumed: 'Ocean resumed',
      oceanReducedOn: 'Reduced ocean enabled',
      oceanReducedOff: 'Full ocean enabled',
      emailCopied: 'Email copied · m.ctk3201@gmail.com',
      filterApplied: (tech) => `Filter active: ${tech}`,
      feedModeOn: 'Feed mode active · click or drag on pond · F to exit',
      feedModeOff: 'Feed mode disabled',
      foodScattered: 'Golden pellets scattered across the pond',
      themeApplied: (name) => `Pond ambiance: ${name}`,
      koiInspect: (variety, depthPct, eaten) =>
        `${variety} · depth ${depthPct}%${eaten > 0 ? ` · ${eaten} caught` : ''}`
    },
    pondThemes: {
      ink: 'Night Ink',
      momiji: 'Autumn Momiji',
      dawn: 'Golden Dawn',
      mist: 'Blue Mist'
    },
    koiVarieties: {
      kohaku: 'Kohaku (cream & vermillion)',
      showa: 'Showa (ink, cream & red)',
      ogon: 'Ogon (metallic gold)'
    },
    terminal: {
      triggerLabel: 'Mini-terminal',
      dialogLabel: 'Interactive portfolio terminal',
      placeholder: 'Type a command (help, whoami, projects, feed, theme)…',
      welcome: 'melih@pond · type "help" for available commands · Tab to autocomplete · Esc to close',
      unknown: (cmd) => `Command not found: ${cmd}. Type "help".`,
      helpTitle: 'Available commands:',
      helpLines: [
        ['help', 'List available commands'],
        ['whoami', 'About Melih CETINKAYA'],
        ['projects', 'List portfolio projects'],
        ['open <id>', 'Open a project page'],
        ['stack [tech]', 'List skills or filter projects by tech'],
        ['cv', 'Open resume PDF'],
        ['contact', 'Copy email & jump to contact'],
        ['feed', 'Scatter golden pellets for the koi'],
        ['theme [id]', 'Switch pond ambiance (ink, momiji, dawn, mist)'],
        ['pause', 'Pause / resume the koi pond'],
        ['clear', 'Clear terminal output'],
        ['exit', 'Close terminal']
      ],
      whoamiLines: [
        'Melih CETINKAYA — Full-stack & distributed systems developer',
        'Master MIASHS · Grenoble, France',
        'Seeking a 1-year apprenticeship (Fall 2027) in software engineering & application architecture.',
        'GitHub: github.com/melih0132 · LinkedIn: linkedin.com/in/melih-ctk'
      ],
      cvOpening: 'Opening resume (PDF)…',
      contactLine: 'Email copied: m.ctk3201@gmail.com · scrolling to #contact',
      feedDone: 'Scattered golden pellets into the pond.',
      themeUsage: 'Available themes: ink, momiji, dawn, mist (e.g. "theme momiji")',
      projectNotFound: (q) => `No project matching "${q}". Try "projects".`,
      openingProject: (title) => `Opening ${title}…`,
      filteringTech: (tech) => `Filtering projects by ${tech}…`
    },
    heroHint: {
      ripple: 'Click · ripple',
      drag: 'Drag · current',
      feed: 'F · feed koi',
      pause: 'Space · pause',
      paused: 'Space · paused',
      term: '` · terminal',
      cmd: (key) => `${key} · commands`
    },
    contactAside: {
      copy: 'Copy',
      copied: 'Copied ✓',
      projectDraft: (title) => `Hello Melih,\n\nI’m reaching out regarding your project "${title}".\n`
    },
    quickPeek: {
      trigger: 'Peek',
      dialogLabel: 'Project quick preview',
      close: 'Close',
      prev: 'Previous project',
      next: 'Next project',
      loading: 'Loading preview…',
      overview: 'Overview',
      architecture: 'Architecture flows',
      preview: 'Preview',
      stack: 'Technologies',
      openFull: 'Open case study →',
      github: 'GitHub ↗'
    },
    archBlueprint: {
      hint: 'Select or hover a component to inspect its role & stack',
      hintTouch: 'Tap a component to inspect its role & stack',
      filterCta: 'Filter projects →',
      layerIn: '01 · Clients & Edge',
      layerCore: '02 · Core Logic',
      layerOut: '03 · Data & Services',
      allLayers: 'All layers',
      openSvg: 'SVG ↗'
    },
    projectPager: {
      prev: '← Previous project',
      next: 'Next project →',
      discuss: 'Discuss this project',
      shot: 'Shot ↗'
    },
    aboutSkills: {
      hint: 'Hover a technology · click to filter projects',
      hintTouch: 'Tap a technology to filter projects',
      filterCta: 'Filter →',
      more: (n) => `+${n}`
    }
  },
  fr: {
    homePath: '/fr/',
    projectFilterUi: {
      searchPlaceholder: 'Rechercher une technologie…',
      searchAriaLabel: 'Filtrer les projets par technologie',
      filterChipsAriaLabel: 'Filtres actifs (intersection)',
      removeFilterChipAriaPrefix: 'Retirer le filtre',
      filterByTagAriaPrefix: 'Filtrer par',
      sortFeatured: 'Sélection',
      sortChrono: 'Chronologique',
      sortAriaLabel: 'Trier les projets (Sélection ou Chronologique)',
      resultsCount: (n) => `${n} projet${n === 1 ? '' : 's'}`,
      indexBtn: (n) => `Index · ${n}`,
      indexTitle: (n) => `Stack disponible · ${n} technologies`,
      notFound: (q) => `« ${q} » n’est pas présent dans ce portfolio`,
      closestHint: 'Technologies disponibles :'
    },
    contactForm: {
      sending: 'Envoi…',
      success: 'Merci ! Votre message a été envoyé.',
      error: 'Une erreur est survenue. Veuillez réessayer.'
    },
    spotlight: {
      dialogLabel: 'Aperçu de l’image',
      close: 'Fermer',
      previous: 'Image précédente',
      next: 'Image suivante',
      open: 'Agrandir l’image'
    },
    oceanPower: {
      enable: 'Océan réduit',
      disable: 'Océan complet',
      forced: 'Océan réduit (préférence système)'
    },
    oceanPause: {
      pause: 'Pause océan',
      resume: 'Reprendre océan'
    },
    commandPalette: {
      dialogLabel: 'Palette de commandes',
      triggerLabel: 'Palette de commandes',
      placeholder: 'Projet, technologie ou action…',
      empty: 'Aucun résultat',
      sections: 'Sections',
      projects: 'Projets',
      technologies: 'Technologies',
      actions: 'Actions',
      home: 'Accueil',
      projectsSection: 'Projets',
      about: 'À propos',
      contact: 'Contact',
      langFr: 'Passer en français',
      langEn: 'Passer en anglais',
      cv: 'Ouvrir le CV (PDF)',
      copyEmail: 'Copier l’adresse email',
      filterByPrefix: 'Filtrer ·',
      featuredMeta: 'Sélection',
      githubMeta: 'GitHub ↗',
      oceanOn: 'Activer l’océan réduit',
      oceanOff: 'Désactiver l’océan réduit',
      oceanPause: 'Mettre l’océan en pause',
      oceanResume: 'Reprendre l’océan',
      feedPond: 'Nourrir les koïs',
      feedModeOn: 'Activer le mode nourrir (F)',
      feedModeOff: 'Quitter le mode nourrir (F)',
      openTerminal: 'Ouvrir le mini-terminal',
      pondThemes: 'Ambiance de l’étang',
      footNav: '↑↓ naviguer · ↵ ouvrir · Esc fermer'
    },
    projectToc: {
      label: 'Sur cette page',
      toggle: 'Sommaire'
    },
    toast: {
      oceanPaused: 'Océan en pause · Espace pour reprendre',
      oceanResumed: 'Océan relancé',
      oceanReducedOn: 'Mode océan réduit activé',
      oceanReducedOff: 'Océan complet activé',
      emailCopied: 'Email copié · m.ctk3201@gmail.com',
      filterApplied: (tech) => `Filtre actif : ${tech}`,
      feedModeOn: 'Mode nourrir actif · cliquez ou glissez sur l’étang · F pour quitter',
      feedModeOff: 'Mode nourrir désactivé',
      foodScattered: 'Pétales dorés semés dans l’étang',
      themeApplied: (name) => `Ambiance de l’étang : ${name}`,
      koiInspect: (variety, depthPct, eaten) =>
        `${variety} · profondeur ${depthPct}%${eaten > 0 ? ` · ${eaten} prise${eaten > 1 ? 's' : ''}` : ''}`
    },
    pondThemes: {
      ink: 'Encre nocturne',
      momiji: 'Automne Momiji',
      dawn: 'Aube dorée',
      mist: 'Brume bleue'
    },
    koiVarieties: {
      kohaku: 'Kohaku (crème & vermillon)',
      showa: 'Showa (encre, crème & rouge)',
      ogon: 'Ogon (or métallique)'
    },
    terminal: {
      triggerLabel: 'Mini-terminal',
      dialogLabel: 'Terminal interactif du portfolio',
      placeholder: 'Tapez une commande (help, whoami, projects, feed, theme)…',
      welcome: 'melih@pond · tapez « help » pour la liste des commandes · Tab pour compléter · Esc pour fermer',
      unknown: (cmd) => `Commande inconnue : ${cmd}. Tapez « help ».`,
      helpTitle: 'Commandes disponibles :',
      helpLines: [
        ['help', 'Afficher la liste des commandes'],
        ['whoami', 'Présentation de Melih CETINKAYA'],
        ['projects', 'Lister les projets du portfolio'],
        ['open <id>', 'Ouvrir une étude de cas'],
        ['stack [tech]', 'Lister la stack ou filtrer les projets'],
        ['cv', 'Ouvrir le CV (PDF)'],
        ['contact', 'Copier l’email & aller vers #contact'],
        ['feed', 'Semer des pétales dorés pour les koïs'],
        ['theme [id]', 'Changer l’ambiance (ink, momiji, dawn, mist)'],
        ['pause', 'Mettre en pause / relancer l’étang'],
        ['clear', 'Effacer le terminal'],
        ['exit', 'Fermer le terminal']
      ],
      whoamiLines: [
        'Melih CETINKAYA — Développeur full stack & architectures distribuées',
        'Master MIASHS · Grenoble, France',
        'Recherche une alternance d’un an (rentrée 2027) en ingénierie logicielle et architecture applicative.',
        'GitHub : github.com/melih0132 · LinkedIn : linkedin.com/in/melih-ctk'
      ],
      cvOpening: 'Ouverture du CV (PDF)…',
      contactLine: 'Email copié : m.ctk3201@gmail.com · défilement vers #contact',
      feedDone: 'Pétales dorés semés dans l’étang.',
      themeUsage: 'Ambiances disponibles : ink, momiji, dawn, mist (ex. « theme momiji »)',
      projectNotFound: (q) => `Aucun projet correspondant à « ${q} ». Essayez « projects ».`,
      openingProject: (title) => `Ouverture de ${title}…`,
      filteringTech: (tech) => `Filtrage des projets par ${tech}…`
    },
    heroHint: {
      ripple: 'Clic · onde',
      drag: 'Glisser · courant',
      feed: 'F · nourrir',
      pause: 'Espace · pause',
      paused: 'Espace · en pause',
      term: '² · terminal',
      cmd: (key) => `${key} · commandes`
    },
    contactAside: {
      copy: 'Copier',
      copied: 'Copié ✓',
      projectDraft: (title) => `Bonjour Melih,\n\nJe vous contacte au sujet de votre projet « ${title} ».\n`
    },
    quickPeek: {
      trigger: 'Aperçu',
      dialogLabel: 'Aperçu rapide du projet',
      close: 'Fermer',
      prev: 'Projet précédent',
      next: 'Projet suivant',
      loading: 'Chargement de l’aperçu…',
      overview: 'Présentation',
      architecture: 'Flux d’architecture',
      preview: 'Aperçu visuel',
      stack: 'Technologies',
      openFull: 'Ouvrir l’étude de cas →',
      github: 'GitHub ↗'
    },
    archBlueprint: {
      hint: 'Survolez ou cliquez un bloc pour inspecter son rôle et sa stack',
      hintTouch: 'Touchez un bloc pour inspecter son rôle et sa stack',
      filterCta: 'Filtrer les projets →',
      layerIn: '01 · Clients & Edge',
      layerCore: '02 · Orchestration',
      layerOut: '03 · Données & Services',
      allLayers: 'Toutes couches',
      openSvg: 'SVG ↗'
    },
    projectPager: {
      prev: '← Projet précédent',
      next: 'Projet suivant →',
      discuss: 'Discuter de ce projet',
      shot: 'Capture ↗'
    },
    aboutSkills: {
      hint: 'Survolez une technologie · cliquez pour filtrer les projets',
      hintTouch: 'Touchez une technologie pour filtrer les projets',
      filterCta: 'Filtrer →',
      more: (n) => `+${n}`
    }
  }
};

const CONFIG = {
  messageDisplayTime: 3000,
  languageFrameworks: {
    Python: ['FastAPI', 'Tkinter', 'SQLAlchemy', 'Alembic', 'Pytest', 'Flask', 'Django', 'Pydantic', 'scikit-learn', 'Pandas', 'NumPy', 'Pygame'],
    JavaScript: ['React', 'Next', 'Vue.js', 'Vue', 'Express', 'Express.js', 'Fastify', 'Node.js', 'jQuery', 'Vite', 'Zustand', 'Pinia', 'Axios', 'Leaflet', 'Vitest', 'Phaser'],
    TypeScript: ['React', 'Next', 'Vue.js', 'Vue', 'Vite', 'Zustand', 'shadcn/ui', 'Zod', 'Recharts'],
    Kotlin: ['Jetpack Compose', 'Retrofit'],
    PHP: ['Laravel', 'Symfony', 'Blade', 'Livewire', 'Doctrine', 'Twig', 'PHPUnit', 'PHPStan', 'Composer'],
    Swift: ['UIKit', 'iOS'],
    Dart: ['Flutter'],
    'C#': ['ASP.NET Core', '.NET Core', 'WPF', 'WinUI 3', 'Entity Framework Core', 'MSTest', 'xUnit', 'Moq'],
    '.NET': ['ASP.NET Core', '.NET Core', 'WPF', 'WinUI 3', 'Entity Framework Core'],
    '.NET Core': ['ASP.NET Core', '.NET Core', 'WPF', 'WinUI 3', 'Entity Framework Core']
  },
  projectFilterUi: I18N[LOCALE].projectFilterUi,
  contactForm: I18N[LOCALE].contactForm,
  spotlight: I18N[LOCALE].spotlight,
  homePath: I18N[LOCALE].homePath,
  oceanPower: I18N[LOCALE].oceanPower,
  commandPalette: I18N[LOCALE].commandPalette
};

const OCEAN_POWER_KEY = 'ocean-power-save';
const OCEAN_THEME_KEY = 'ocean-pond-theme';

const POND_THEMES = {
  ink: null, // default CSS variables
  momiji: {
    accents: ['#d93829', '#f2e4cf', '#d69f3a', '#e86a2c'],
    bubbleRgb: [224, 186, 138],
    koiRgb: [
      [217, 56, 41],
      [242, 228, 207],
      [40, 28, 30],
      [232, 106, 44],
      [214, 159, 58]
    ]
  },
  dawn: {
    accents: ['#e07a5f', '#f6eee0', '#e9c46a', '#f2a65a'],
    bubbleRgb: [238, 214, 174],
    koiRgb: [
      [224, 122, 95],
      [246, 238, 224],
      [48, 38, 44],
      [242, 166, 90],
      [233, 196, 106]
    ]
  },
  mist: {
    accents: ['#64a6bd', '#e4edf2', '#90c2e7', '#c5b88a'],
    bubbleRgb: [182, 208, 224],
    koiRgb: [
      [100, 166, 189],
      [228, 237, 242],
      [28, 38, 48],
      [144, 194, 231],
      [197, 184, 138]
    ]
  }
};

function readPondThemePref() {
  try {
    const id = localStorage.getItem(OCEAN_THEME_KEY) || 'mist';
    return Object.prototype.hasOwnProperty.call(POND_THEMES, id) ? id : 'mist';
  } catch {
    return 'mist';
  }
}

function setPondTheme(themeId, { animate = true, silent = false } = {}) {
  const id = Object.prototype.hasOwnProperty.call(POND_THEMES, themeId) ? themeId : 'mist';
  try {
    localStorage.setItem(OCEAN_THEME_KEY, id);
  } catch {}
  const targetPalette = POND_THEMES[id] || readOceanPaletteFromElement(document.documentElement);
  syncOceanAtmosphere({
    animate,
    duration: 750,
    preserveFishCount: true,
    fromPalette: window.__oceanCurrentPalette || readOceanPaletteFromCss(),
    toPalette: targetPalette
  });
  syncPondThemeButtons();
  const threePal = readThreeScenesPalette();
  if (window.__arch3DInstances) {
    window.__arch3DInstances.forEach((inst) => inst.setPalette?.(threePal));
  }
  if (window.__threeSceneInstances) {
    window.__threeSceneInstances.forEach((inst) => inst.setPalette?.(threePal));
  }
  if (!silent) {
    const t = uiStrings().toast || {};
    const names = uiStrings().pondThemes || {};
    const label = names[id] || id;
    showToast(typeof t.themeApplied === 'function' ? t.themeApplied(label) : label);
  }
  return id;
}

const POND_THEME_SWATCHES = {
  ink: '#dc382a',
  momiji: '#e86a2c',
  dawn: '#e9c46a',
  mist: '#64a6bd'
};

function syncPondThemeButtons() {
  const id = readPondThemePref();
  const names = uiStrings().pondThemes || {};
  const prefix = uiStrings().commandPalette?.pondThemes || 'Ambiance';
  const label = names[id] || id;
  const color = POND_THEME_SWATCHES[id] || '#d4a84b';
  document.querySelectorAll('[data-pond-theme-cycle]').forEach((btn) => {
    const dot = btn.querySelector('.header__panel-theme-dot');
    const text = btn.querySelector('.header__panel-theme-label');
    if (dot) dot.style.background = color;
    if (text) text.textContent = btn.classList.contains('pond-key-btn--theme') ? label : `${prefix} · ${label}`;
    btn.setAttribute('aria-label', `${prefix} : ${label}`);
  });
}

function cyclePondTheme() {
  const keys = Object.keys(POND_THEMES);
  const cur = readPondThemePref();
  const next = keys[(keys.indexOf(cur) + 1) % keys.length];
  if (navigator.vibrate) navigator.vibrate(10);
  return setPondTheme(next);
}

function toggleOceanFeedMode() {
  const engine = window.__oceanEngine;
  if (!engine || typeof engine.setFeedMode !== 'function' || isOceanEffectivelyStill() || isOceanPaused()) {
    return false;
  }
  const next = !engine.isFeedMode();
  engine.setFeedMode(next);
  document.documentElement.classList.toggle('ocean-feed-mode', next);
  document.querySelectorAll('[data-hero-action="feed"], [data-proj-feed]').forEach((btn) => {
    btn.classList.toggle('is-active', next);
    btn.setAttribute('aria-pressed', next ? 'true' : 'false');
  });
  const t = uiStrings().toast || {};
  if (next) {
    engine.scatterFood(undefined, undefined, 4);
    showToast(t.feedModeOn || 'Feed mode active');
  } else {
    showToast(t.feedModeOff || 'Feed mode disabled');
  }
  return next;
}
const CONTACT_EMAIL = 'm.ctk3201@gmail.com';

function showToast(message) {
  if (!message) return;
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('role', 'status');
    stack.setAttribute('aria-live', 'polite');
    stack.setAttribute('aria-atomic', 'true');
    document.body.appendChild(stack);
  }
  while (stack.children.length >= 2) {
    stack.firstElementChild.remove();
  }
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  stack.appendChild(el);
  requestAnimationFrame(() => el.classList.add('is-visible'));
  window.setTimeout(() => {
    el.classList.remove('is-visible');
    window.setTimeout(() => el.remove(), 220);
  }, 2600);
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

function parseUrlSafe(href, base = location.href) {
  try {
    return new URL(href, base);
  } catch {
    return null;
  }
}

function isSafeSameOriginHref(href) {
  const url = parseUrlSafe(href);
  if (!url) return false;
  if (url.origin !== location.origin) return false;
  return url.protocol === 'http:' || url.protocol === 'https:';
}

function isSafeHttpsHref(href, { hosts = null } = {}) {
  const url = parseUrlSafe(href);
  if (!url) return false;
  if (url.protocol !== 'https:') return false;
  if (url.username || url.password) return false;
  if (hosts && hosts.length) {
    const host = url.hostname.toLowerCase();
    const allowed = hosts.some((h) => host === h || host.endsWith(`.${h}`));
    if (!allowed) return false;
  }
  return true;
}

function resolveSafeSameOriginSrc(src) {
  if (!src) return '';
  const url = parseUrlSafe(src);
  if (!url || url.origin !== location.origin) return '';
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return '';
  return `${url.pathname}${url.search}`;
}

function softNavigateTo(href) {
  if (!href || !isSafeSameOriginHref(href)) return;
  const a = document.createElement('a');
  a.href = href;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function syncHeroHintPause() {
  const el = document.querySelector('[data-hero-pause-hint]');
  if (!el) return;
  const paused = isOceanPaused();
  const ui = uiStrings().heroHint || {};
  el.textContent = paused ? ui.paused || 'Space · paused' : ui.pause || 'Space · pause';
  el.classList.toggle('is-paused', paused);
}

function currentLocale() {
  return document.documentElement.lang.startsWith('fr') ? 'fr' : 'en';
}

function uiStrings() {
  const locale = currentLocale();
  return I18N[locale] || I18N.en;
}

function readOceanPowerPref() {
  try {
    return localStorage.getItem(OCEAN_POWER_KEY) === '1';
  } catch {
    return false;
  }
}

function writeOceanPowerPref(enabled) {
  try {
    localStorage.setItem(OCEAN_POWER_KEY, enabled ? '1' : '0');
  } catch {}
}

function systemReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isDesktopKeyboardEnv() {
  if (typeof window.matchMedia !== 'function') return true;
  return window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 64.01em)').matches;
}

function syncThreeScenesPause() {
  const paused = isOceanEffectivelyStill() || isOceanPaused();
  if (window.__threeSceneInstances) {
    window.__threeSceneInstances.forEach((inst) => inst.setPaused?.(paused));
  }
}

function applyOceanPowerSave(enabled) {
  const engine = window.__oceanEngine;
  if (engine && typeof engine.setPowerSave === 'function') {
    engine.setPowerSave(enabled);
  }
  document.documentElement.classList.toggle('ocean-power-save', enabled);
  document.querySelectorAll('[data-ocean-power]').forEach((btn) => syncOceanPowerButton(btn));
  syncThreeScenesPause();
}

function syncOceanPowerButton(btn) {
  if (!(btn instanceof HTMLElement)) return;
  const ui = uiStrings().oceanPower;
  const forced = systemReducedMotion();
  const on = forced || readOceanPowerPref() || document.documentElement.classList.contains('ocean-power-save');
  btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  if (forced) {
    btn.setAttribute('aria-disabled', 'true');
    btn.disabled = true;
    btn.title = ui.forced;
    btn.textContent = ui.enable;
  } else {
    btn.removeAttribute('aria-disabled');
    btn.disabled = false;
    btn.title = on ? ui.disable : ui.enable;
    btn.textContent = on ? ui.disable : ui.enable;
  }
}

function toggleOceanPowerSave() {
  if (systemReducedMotion()) return readOceanPowerPref();
  const next = !readOceanPowerPref();
  writeOceanPowerPref(next);
  applyOceanPowerSave(next);
  const t = uiStrings().toast || {};
  showToast(next ? t.oceanReducedOn : t.oceanReducedOff);
  return next;
}

function isOceanEffectivelyStill() {
  return systemReducedMotion() || readOceanPowerPref() || document.documentElement.classList.contains('ocean-power-save');
}

function applyOceanPause(enabled) {
  const engine = window.__oceanEngine;
  if (engine && typeof engine.setPaused === 'function') {
    engine.setPaused(enabled);
  }
  document.documentElement.classList.toggle('ocean-paused', enabled);
  syncHeroHintPause();
  syncThreeScenesPause();
}

function isOceanPaused() {
  const engine = window.__oceanEngine;
  if (engine && typeof engine.isPaused === 'function') return !!engine.isPaused();
  return document.documentElement.classList.contains('ocean-paused');
}

function toggleOceanPause() {
  if (isOceanEffectivelyStill()) return isOceanPaused();
  const next = !isOceanPaused();
  applyOceanPause(next);
  const t = uiStrings().toast || {};
  showToast(next ? t.oceanPaused : t.oceanResumed);
  return next;
}

function normalizeFilterKey(str) {
  return str.toLowerCase()
    .replace(/\.net/g, 'net')
    .replace(/c#/g, 'csharp')
    .replace(/[^a-z0-9]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

async function getProjectsCatalog() {
  if (window.__projectsCatalog) return window.__projectsCatalog;
  if (!window.__projectsCatalogPromise) {
    window.__projectsCatalogPromise = fetch('/assets/data/projects.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.projects) {
          window.__projectsCatalog = data;
        }
        return data;
      })
      .catch(() => null);
  }
  return window.__projectsCatalogPromise;
}

class ProjectFilters {
  constructor() {
    this.projectList = document.querySelector('.projects-list');
    this.projectCards = document.querySelectorAll('.project-card');
    this.filterContainer = document.querySelector('.projects-filters');
    this.activeFilters = new Map();
    this.projectTechs = new Map(); // Stocker les technologies de chaque projet
    this.projectsMeta = new Map();
    this.sortMode = 'featured'; // 'featured' | 'chrono'
    this.destroyed = false;
    this.loadToken = 0;

    // Mapping pour regrouper les technologies similaires
    this.techMapping = {
      '.NET': ['.NET', '.NET Core', '.NET/C#', 'C#', 'C# (.NET)', 'ASP.NET Core'],
      'C#': ['.NET', '.NET Core', '.NET/C#', 'C#', 'C# (.NET)', 'ASP.NET Core'],
      '.NET Core': ['.NET', '.NET Core', '.NET/C#', 'C#', 'C# (.NET)', 'ASP.NET Core'],
      '.NET/C#': ['.NET', '.NET Core', '.NET/C#', 'C#', 'C# (.NET)', 'ASP.NET Core'],
      'C# (.NET)': ['.NET', '.NET Core', '.NET/C#', 'C#', 'C# (.NET)', 'ASP.NET Core'],
      'ASP.NET Core': ['.NET', '.NET Core', '.NET/C#', 'C#', 'C# (.NET)', 'ASP.NET Core'],
      'Express': ['Express', 'Express.js'],
      'Express.js': ['Express', 'Express.js'],
      'Vue': ['Vue', 'Vue.js'],
      'Vue.js': ['Vue', 'Vue.js'],
      'VS Code': ['VS Code', 'Visual Studio Code'],
      'Visual Studio Code': ['VS Code', 'Visual Studio Code'],
      'Phaser': ['Phaser', 'Phaser.js'],
      'Phaser.js': ['Phaser', 'Phaser.js'],
      'Next': ['Next', 'Next.js'],
      'Next.js': ['Next', 'Next.js'],
      'Material 3': ['Material 3', 'Material Design 3'],
      'Material Design 3': ['Material 3', 'Material Design 3'],
      'HTML/CSS': ['HTML/CSS', 'HTML', 'CSS', 'HTML5']
    };
    
    if (this.projectCards.length === 0 || !this.filterContainer) {
      return;
    }
    
    this.init();
  }

  async init() {
    const token = ++this.loadToken;
    await this.loadProjectTechnologies();
    if (this.destroyed || token !== this.loadToken) return;
    this.extractTechnologies();
    this.createFilterSearchUi();
    this.bindCardTechTags();
    this.attachEventListeners();
    this.hydrateFromUrl();
    this.applySortOrder();
    this.filterProjects(false);
    document.dispatchEvent(new CustomEvent('portfolio:filters-ready'));
  }

  // Charger les technologies depuis les pages de détails des projets
  async loadProjectTechnologies() {
    const projectsData = await getProjectsCatalog();

    const projectsById = new Map();
    if (projectsData?.projects) {
      projectsData.projects.forEach((project, idx) => {
        projectsById.set(project.id, project);
        this.projectsMeta.set(project.id, {
          featured: !!project.featured,
          featuredOrder: typeof project.featuredOrder === 'number' ? project.featuredOrder : idx,
          order: typeof project.order === 'number' ? project.order : idx
        });
      });
    }

    this.projectCards.forEach((card, domIdx) => {
      const projectId = card.getAttribute('data-project-id');
      const project = projectId ? projectsById.get(projectId) : null;

      if (projectId && !this.projectsMeta.has(projectId)) {
        const attrOrder = Number(card.getAttribute('data-order'));
        this.projectsMeta.set(projectId, {
          featured: card.getAttribute('data-featured') === 'true',
          featuredOrder: domIdx,
          order: Number.isFinite(attrOrder) ? attrOrder : domIdx
        });
      }

      if (project?.technologies?.length) {
        this.projectTechs.set(card, project.technologies);
        card.setAttribute('data-tech', project.technologies.join('|'));
        return;
      }

      this.fallbackToTechTags(card);
    });
  }

  // Fallback : utiliser les tech-tags si projects.json est indisponible
  fallbackToTechTags(card) {
    // Ne pas écraser si les technologies ont déjà été chargées
    if (this.projectTechs.has(card)) {
      return;
    }
    
    const techTags = card.querySelectorAll('.tech-tag');
    const technologies = [];
    
    techTags.forEach(tag => {
      const tech = tag.textContent.trim();
      if (!tech.startsWith('+') && tech !== '') {
        technologies.push(tech);
        return;
      }
      if (tech.startsWith('+')) {
        const extra = tag.getAttribute('title');
        if (extra) {
          extra.split(',').map(t => t.trim()).filter(Boolean).forEach(t => technologies.push(t));
        }
      }
    });
    
    if (technologies.length > 0) {
      this.projectTechs.set(card, technologies);
      card.setAttribute('data-tech', technologies.join('|'));
    }
  }

  // Normaliser une technologie pour le regroupement
  normalizeTech(tech) {
    const normalized = tech.trim();
    
    // Vérifier si la technologie fait partie d'un groupe
    for (const [key, variants] of Object.entries(this.techMapping)) {
      if (variants.includes(normalized)) {
        return key; // Retourner la clé principale
      }
    }
    
    return normalized;
  }

  extractTechnologies() {
    const technologies = new Set();
    const techMap = new Map(); // Pour stocker les technologies normalisées et leurs occurrences
    const techCount = new Map(); // Pour compter les occurrences de chaque variante
    
    // Extraire toutes les technologies depuis les projets
    this.projectTechs.forEach((techs, card) => {
      techs.forEach(tech => {
        const normalized = this.normalizeTech(tech);
        technologies.add(normalized);
        
        // Compter les occurrences de chaque variante
        if (!techCount.has(normalized)) {
          techCount.set(normalized, new Map());
        }
        const variants = techCount.get(normalized);
        variants.set(tech, (variants.get(tech) || 0) + 1);
      });
    });
    
    // Choisir la variante la plus fréquente pour chaque technologie normalisée
    technologies.forEach(normalized => {
      const variants = techCount.get(normalized);
      if (variants) {
        let mostCommon = normalized; // Par défaut, utiliser le nom normalisé
        let maxCount = 0;
        
        variants.forEach((count, variant) => {
          if (count > maxCount) {
            maxCount = count;
            mostCommon = variant;
          }
        });
        
        techMap.set(normalized, mostCommon);
      }
    });
    
    this.technologies = Array.from(technologies).sort();
    this.techMap = techMap; // Stocker le mapping pour l'affichage

    // Compter le nombre de projets distincts par technologie (pour la jauge ASCII)
    const projectCounts = new Map();
    let maxProjects = 1;
    this.technologies.forEach((tech) => {
      const key = normalizeFilterKey(tech);
      const count = this.getProjectsForTech(tech).projects.length;
      projectCounts.set(key, count);
      if (count > maxProjects) maxProjects = count;
    });
    this.techProjectCounts = projectCounts;
    this.maxTechProjects = maxProjects;
  }

  createFilterSearchUi() {
    const allBtn = this.filterContainer.querySelector('.filter-btn[data-filter="all"]');
    if (!allBtn) {
      return;
    }

    const toolbar = document.createElement('div');
    toolbar.className = 'projects-filters-toolbar';
    this.filterContainer.insertBefore(toolbar, this.filterContainer.firstChild);
    toolbar.appendChild(allBtn);

    const ui = uiStrings().projectFilterUi || {};
    const wrap = document.createElement('div');
    wrap.className = 'projects-filters-search';

    const inner = document.createElement('div');
    inner.className = 'projects-filters-search__inner';

    const input = document.createElement('input');
    input.type = 'search';
    input.className = 'projects-filters-search__input';
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('spellcheck', 'false');
    input.placeholder = ui.searchPlaceholder || '…';
    input.setAttribute('aria-label', ui.searchAriaLabel || input.placeholder);
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-haspopup', 'listbox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');

    const indexBtn = document.createElement('button');
    indexBtn.type = 'button';
    indexBtn.className = 'projects-filters-search__index-btn';
    indexBtn.setAttribute('aria-expanded', 'false');
    const techTotal = (this.technologies || []).length;
    indexBtn.textContent = typeof ui.indexBtn === 'function' ? ui.indexBtn(techTotal) : `Index · ${techTotal}`;
    indexBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!list.hidden && !input.value.trim()) {
        this.closeSearchSuggestions();
      } else {
        input.value = '';
        this.refreshSearchSuggestions();
        this.openSearchSuggestions();
        input.focus();
      }
    });
    this.searchIndexBtn = indexBtn;

    const listId = 'projects-filter-suggestions';
    const list = document.createElement('ul');
    list.id = listId;
    list.className = 'projects-filters-search__list';
    list.setAttribute('role', 'listbox');
    list.hidden = true;
    input.setAttribute('aria-controls', listId);

    inner.appendChild(input);
    inner.appendChild(indexBtn);
    inner.appendChild(list);
    wrap.appendChild(inner);

    const sortBtn = document.createElement('button');
    sortBtn.type = 'button';
    sortBtn.className = 'projects-sort-btn';
    sortBtn.setAttribute('data-sort-mode', this.sortMode);
    sortBtn.setAttribute('aria-label', ui.sortAriaLabel || 'Sort projects');
    sortBtn.textContent = this.sortMode === 'featured' ? (ui.sortFeatured || 'Featured') : (ui.sortChrono || 'Chronological');
    sortBtn.addEventListener('click', () => {
      this.sortMode = this.sortMode === 'featured' ? 'chrono' : 'featured';
      this.applySortOrder(true);
      this.syncUrlParams();
    });
    this.sortBtn = sortBtn;

    const resultsCount = document.createElement('p');
    resultsCount.className = 'projects-filters-search__count';
    resultsCount.setAttribute('aria-live', 'polite');
    resultsCount.setAttribute('aria-atomic', 'true');
    this.resultsCountEl = resultsCount;

    toolbar.appendChild(wrap);
    toolbar.appendChild(sortBtn);
    toolbar.appendChild(resultsCount);

    const chipsWrap = document.createElement('div');
    chipsWrap.className = 'projects-filters-chips';
    chipsWrap.setAttribute('role', 'group');
    chipsWrap.setAttribute('aria-label', ui.filterChipsAriaLabel || 'Active filters');
    chipsWrap.hidden = true;
    this.filterContainer.appendChild(chipsWrap);
    this.chipsWrap = chipsWrap;
    chipsWrap.addEventListener('click', (e) => {
      const chip = e.target.closest('.projects-filters-chip');
      if (!chip || !this.chipsWrap.contains(chip)) {
        return;
      }
      const key = chip.getAttribute('data-filter-key');
      if (key && this.activeFilters.has(key)) {
        this.activeFilters.delete(key);
        this.renderFilterChips();
        this.syncAllButtonState();
        this.syncCardTagStates();
        this.syncUrlParams();
        this.filterProjects();
      }
    });

    this.searchInput = input;
    this.searchList = list;
    this.searchWrap = wrap;
    this.searchHighlightIndex = -1;

    this._onSearchDocClick = (e) => {
      if (!this.searchWrap || this.searchWrap.contains(e.target)) {
        return;
      }
      this.closeSearchSuggestions();
    };
    document.addEventListener('click', this._onSearchDocClick);
    this._docClickBound = true;

    input.addEventListener('focus', () => {
      this.refreshSearchSuggestions();
      this.openSearchSuggestions();
    });

    input.addEventListener('input', () => {
      this.searchHighlightIndex = -1;
      this.refreshSearchSuggestions();
      this.openSearchSuggestions();
    });

    list.addEventListener('click', (e) => {
      const li = e.target.closest('[role="option"]');
      if (!li || !this.searchList.contains(li)) {
        return;
      }
      const key = li.getAttribute('data-filter');
      const label = li.getAttribute('data-label') || li.textContent;
      if (key) {
        this.applyTechFromSearch(key, label);
      }
    });

    input.addEventListener('keydown', (e) => {
      const items = this.searchList.querySelectorAll('[role="option"]');
      if (!items.length) {
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        this.searchHighlightIndex = Math.min(this.searchHighlightIndex + 1, items.length - 1);
        this.highlightSearchOption(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        this.searchHighlightIndex = Math.max(this.searchHighlightIndex - 1, 0);
        this.highlightSearchOption(items);
      } else if (e.key === 'Enter' && this.searchHighlightIndex >= 0) {
        e.preventDefault();
        const li = items[this.searchHighlightIndex];
        const key = li.getAttribute('data-filter');
        const label = li.getAttribute('data-label') || li.textContent;
        if (key) {
          this.applyTechFromSearch(key, label);
        }
      } else if (e.key === 'Escape') {
        this.closeSearchSuggestions();
        this.searchInput.blur();
      }
    });
  }

  levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = new Uint16Array(n + 1);
    let curr = new Uint16Array(n + 1);
    for (let j = 0; j <= n; j++) prev[j] = j;
    for (let i = 1; i <= m; i++) {
      curr[0] = i;
      const ca = a.charCodeAt(i - 1);
      for (let j = 1; j <= n; j++) {
        const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      const tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return prev[n];
  }

  getTechAliases(label, key) {
    const base = `${label} ${key}`.toLowerCase();
    const aliases = [];
    if (base.includes('javascript')) aliases.push('js', 'ecmascript');
    if (base.includes('typescript')) aliases.push('ts');
    if (base.includes('python')) aliases.push('py');
    if (base.includes('kubernetes')) aliases.push('k8s', 'kube');
    if (base.includes('postgresql')) aliases.push('pg', 'postgres', 'psql');
    if (base.includes('.net') || base.includes('c#')) aliases.push('dotnet', 'csharp', 'cs');
    if (base.includes('entity framework')) aliases.push('ef', 'efcore', 'orm');
    if (base.includes('tailwind')) aliases.push('tw', 'css');
    if (base.includes('vue')) aliases.push('vuejs');
    if (base.includes('next')) aliases.push('nextjs');
    if (base.includes('node')) aliases.push('nodejs');
    if (base.includes('express')) aliases.push('expressjs');
    if (base.includes('openai') || base.includes('scikit')) aliases.push('ai', 'ia', 'ml', 'llm');
    if (base.includes('docker')) aliases.push('container', 'conteneur');
    if (base.includes('compose')) aliases.push('android', 'jetpack');
    return aliases;
  }

  buildAsciiBar(count) {
    const max = Math.max(1, this.maxTechProjects || 1);
    const slots = 5;
    const filled = Math.max(1, Math.min(slots, Math.round((count / max) * slots)));
    return `${'█'.repeat(filled)}${'░'.repeat(slots - filled)}`;
  }

  getSearchMatches(query) {
    const rawQ = (query || '').trim();
    const q = rawQ.toLowerCase();
    const allRows = (this.technologies || []).map((tech) => {
      const display = this.techMap.get(tech) || tech;
      const key = normalizeFilterKey(tech);
      const count = this.techProjectCounts?.get(key) || 1;
      return { key, label: display, tech, count, aliases: this.getTechAliases(display, key) };
    });

    if (!q) {
      allRows.sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }));
      return { matches: allRows, exactCount: allRows.length, notFound: false };
    }

    const scored = [];
    allRows.forEach((row) => {
      const lowLabel = row.label.toLowerCase();
      const lowKey = row.key.toLowerCase();

      const subIdx = lowLabel.indexOf(q);
      if (subIdx !== -1) {
        const indices = [];
        for (let i = 0; i < q.length; i++) indices.push(subIdx + i);
        scored.push({
          ...row,
          score: (subIdx === 0 ? 120 : 90) + row.count * 2,
          indices,
          approx: false
        });
        return;
      }

      if (row.aliases.some((al) => al === q || al.startsWith(q))) {
        scored.push({ ...row, score: 85 + row.count * 2, indices: [], approx: false });
        return;
      }

      const fz = typeof scoreFuzzyMatch === 'function' ? scoreFuzzyMatch(row.label, q) : null;
      if (fz && fz.score > 0 && q.length >= 2) {
        scored.push({ ...row, score: 50 + fz.score, indices: fz.indices || [], approx: true });
        return;
      }

      if (q.length >= 3) {
        const maxDist = q.length >= 5 ? 2 : 1;
        const targets = [lowLabel, lowKey, ...lowLabel.split(/[\s./-]+/).filter(Boolean)];
        let bestDist = Infinity;
        for (const t of targets) {
          const d = this.levenshtein(q, t.slice(0, Math.max(q.length + 1, t.length)));
          if (d < bestDist) bestDist = d;
        }
        if (bestDist <= maxDist) {
          scored.push({ ...row, score: 35 - bestDist * 10 + row.count, indices: [], approx: true });
        }
      }
    });

    if (scored.length > 0) {
      scored.sort((a, b) => b.score - a.score || b.count - a.count || a.label.localeCompare(b.label));
      return { matches: scored, exactCount: scored.length, notFound: false };
    }

    allRows.sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, undefined, { sensitivity: 'base' }));
    return { matches: allRows.slice(0, 6), exactCount: 0, notFound: true };
  }

  refreshSearchSuggestions() {
    if (!this.searchList || !this.searchInput) {
      return;
    }
    const ui = uiStrings().projectFilterUi || {};
    const rawQuery = this.searchInput.value.trim();
    const { matches, notFound } = this.getSearchMatches(rawQuery);
    this.searchList.innerHTML = '';
    this.searchWrap?.classList.toggle('is-not-found', notFound);

    if (!rawQuery) {
      const head = document.createElement('li');
      head.className = 'projects-filters-search__head';
      head.setAttribute('aria-hidden', 'true');
      head.textContent =
        typeof ui.indexTitle === 'function'
          ? ui.indexTitle((this.technologies || []).length)
          : `Stack · ${(this.technologies || []).length}`;
      this.searchList.appendChild(head);
    } else if (notFound) {
      const empty = document.createElement('li');
      empty.className = 'projects-filters-search__empty';
      empty.setAttribute('role', 'status');
      const msg = typeof ui.notFound === 'function' ? ui.notFound(rawQuery) : `“${rawQuery}” not found`;
      empty.innerHTML = `<span class="projects-filters-search__empty-x" aria-hidden="true">✕</span><span>${msg}</span>`;
      this.searchList.appendChild(empty);

      const hint = document.createElement('li');
      hint.className = 'projects-filters-search__head';
      hint.setAttribute('aria-hidden', 'true');
      hint.textContent = ui.closestHint || 'Available technologies:';
      this.searchList.appendChild(hint);
    }

    matches.forEach((m, i) => {
      const li = document.createElement('li');
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      li.setAttribute('data-filter', m.key);
      li.setAttribute('data-label', m.label);
      li.id = `filter-suggest-${i}`;
      if (this.activeFilters.has(m.key)) {
        li.classList.add('is-already-active');
      }

      const left = document.createElement('span');
      left.className = 'projects-filters-search__opt-name';
      if (m.approx && !notFound) {
        const approx = document.createElement('span');
        approx.className = 'projects-filters-search__approx';
        approx.textContent = '≈ ';
        left.appendChild(approx);
      }
      if (m.indices && m.indices.length && typeof buildHighlightedLabel === 'function') {
        left.appendChild(buildHighlightedLabel(m.label, m.indices));
      } else {
        left.appendChild(document.createTextNode(m.label));
      }

      const right = document.createElement('span');
      right.className = 'projects-filters-search__opt-meta';
      const bar = document.createElement('span');
      bar.className = 'projects-filters-search__bar';
      bar.setAttribute('aria-hidden', 'true');
      bar.textContent = this.buildAsciiBar(m.count);
      const num = document.createElement('span');
      num.className = 'projects-filters-search__num';
      num.textContent = this.activeFilters.has(m.key) ? '✓' : String(m.count);
      right.append(bar, num);

      li.append(left, right);
      this.searchList.appendChild(li);
    });

    this.searchHighlightIndex = !notFound && matches.length ? 0 : -1;
    const items = this.searchList.querySelectorAll('[role="option"]');
    this.highlightSearchOption(items);
  }

  highlightSearchOption(items) {
    items.forEach((el, i) => {
      el.classList.toggle('is-highlighted', i === this.searchHighlightIndex);
      el.setAttribute('aria-selected', i === this.searchHighlightIndex ? 'true' : 'false');
    });
    if (this.searchInput && this.searchHighlightIndex >= 0 && items[this.searchHighlightIndex]) {
      this.searchInput.setAttribute('aria-activedescendant', items[this.searchHighlightIndex].id);
      items[this.searchHighlightIndex].scrollIntoView({ block: 'nearest' });
    } else if (this.searchInput) {
      this.searchInput.removeAttribute('aria-activedescendant');
    }
  }

  openSearchSuggestions() {
    if (!this.searchList || !this.searchInput) {
      return;
    }
    if (this.searchList.children.length === 0) {
      return;
    }
    this.searchList.hidden = false;
    this.searchInput.setAttribute('aria-expanded', 'true');
    if (this.searchIndexBtn) this.searchIndexBtn.setAttribute('aria-expanded', 'true');
  }

  closeSearchSuggestions() {
    if (!this.searchList || !this.searchInput) {
      return;
    }
    this.searchList.hidden = true;
    this.searchInput.setAttribute('aria-expanded', 'false');
    this.searchInput.removeAttribute('aria-activedescendant');
    if (this.searchIndexBtn) this.searchIndexBtn.setAttribute('aria-expanded', 'false');
    this.searchWrap?.classList.remove('is-not-found');
    this.searchHighlightIndex = -1;
  }

  renderFilterChips() {
    if (!this.chipsWrap) {
      return;
    }
    this.chipsWrap.innerHTML = '';
    if (this.activeFilters.size === 0) {
      this.chipsWrap.hidden = true;
      return;
    }
    this.chipsWrap.hidden = false;
    const ui = uiStrings().projectFilterUi || {};
    const prefix = ui.removeFilterChipAriaPrefix || 'Remove filter';
    this.activeFilters.forEach((label, key) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'projects-filters-chip';
      chip.setAttribute('data-filter-key', key);
      chip.setAttribute('aria-label', `${prefix} ${label}`);
      const text = document.createElement('span');
      text.className = 'projects-filters-chip__text';
      text.textContent = label;
      const x = document.createElement('span');
      x.className = 'projects-filters-chip__remove';
      x.setAttribute('aria-hidden', 'true');
      x.textContent = '✕';
      chip.appendChild(text);
      chip.appendChild(x);
      this.chipsWrap.appendChild(chip);
    });

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'projects-filters-reset';
    resetBtn.textContent = currentLocale() === 'fr' ? 'Réinitialiser ×' : 'Reset ×';
    resetBtn.addEventListener('click', () => {
      this.activeFilters.clear();
      this.filterProjects();
      this.syncUrlParams();
    });
    this.chipsWrap.appendChild(resetBtn);
  }

  resolveFilterLabel(rawKeyOrLabel) {
    const targetKey = normalizeFilterKey(rawKeyOrLabel);
    for (const tech of this.technologies || []) {
      if (normalizeFilterKey(tech) === targetKey) {
        return { key: targetKey, label: this.techMap.get(tech) || tech };
      }
      const display = this.techMap.get(tech);
      if (display && normalizeFilterKey(display) === targetKey) {
        return { key: normalizeFilterKey(tech), label: display };
      }
    }
    const normalized = this.normalizeTech(rawKeyOrLabel);
    const key = normalizeFilterKey(normalized);
    const label = (this.techMap && this.techMap.get(normalized)) || rawKeyOrLabel;
    return { key, label };
  }

  bindCardTechTags() {
    const ui = uiStrings().projectFilterUi || {};
    const prefix = ui.filterByTagAriaPrefix || 'Filter by';
    this.projectCards.forEach((card) => {
      card.querySelectorAll('.tech-tag').forEach((tag) => {
        const raw = tag.textContent.trim();
        if (!raw || raw.startsWith('+')) return;
        const { key, label } = this.resolveFilterLabel(raw);
        tag.setAttribute('role', 'button');
        tag.setAttribute('tabindex', '0');
        tag.setAttribute('data-tech-key', key);
        tag.setAttribute('data-tech-label', label);
        tag.setAttribute('aria-label', `${prefix} ${raw}`);
        tag.setAttribute('aria-pressed', 'false');

        const toggleTag = (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (this.activeFilters.has(key)) {
            this.activeFilters.delete(key);
          } else {
            this.activeFilters.set(key, label);
          }
          this.syncAllButtonState();
          this.renderFilterChips();
          this.syncCardTagStates();
          this.syncUrlParams();
          this.filterProjects();
        };

        tag.addEventListener('click', toggleTag);
        tag.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            toggleTag(e);
          }
        });
      });
    });
  }

  syncCardTagStates() {
    this.projectCards.forEach((card) => {
      card.querySelectorAll('.tech-tag[data-tech-key]').forEach((tag) => {
        const key = tag.getAttribute('data-tech-key');
        const active = !!(key && this.activeFilters.has(key));
        tag.classList.toggle('is-active', active);
        tag.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    });
  }

  runGridTransition(mutate) {
    if (!this.projectList || systemReducedMotion()) {
      mutate();
      return;
    }

    const token = (this._reflowToken = (this._reflowToken || 0) + 1);
    if (this._reflowTimer) {
      clearTimeout(this._reflowTimer);
      this._reflowTimer = 0;
    }

    if (window.__oceanEngine?.ripple) {
      const listRect = this.projectList.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      window.__oceanEngine.ripple(
        listRect.left + listRect.width * 0.5,
        Math.max(80, Math.min(vh * 0.55, listRect.top + 120))
      );
    }

    this.projectList.classList.add('is-reflow-out');

    this._reflowTimer = window.setTimeout(() => {
      this._reflowTimer = 0;
      if (this.destroyed || token !== this._reflowToken) return;

      mutate();

      const compact = window.matchMedia('(max-width: 40em)').matches;
      const stepMs = compact ? 42 : 55;
      const maxSteps = compact ? 6 : 8;
      const visibleCards = Array.from(this.projectList.children).filter(
        (el) => el.classList.contains('project-card') && !el.classList.contains('filtered-out')
      );

      visibleCards.forEach((card, idx) => {
        card.classList.remove('is-filter-enter');
        card.classList.add('is-in', 'is-revealed');
        card.style.removeProperty('--reveal-delay');
        card.style.animationDelay = `${Math.min(idx, maxSteps) * stepMs}ms`;
      });

      void this.projectList.offsetWidth;
      this.projectList.classList.remove('is-reflow-out');

      visibleCards.forEach((card) => {
        card.classList.add('is-filter-enter');
        card.addEventListener(
          'animationend',
          () => {
            card.classList.remove('is-filter-enter');
            card.style.animationDelay = '';
          },
          { once: true }
        );
      });
    }, 260);
  }

  applySortOrder(animate = false) {
    if (!this.projectList) return;
    const ui = uiStrings().projectFilterUi || {};
    if (this.sortBtn) {
      this.sortBtn.setAttribute('data-sort-mode', this.sortMode);
      this.sortBtn.textContent =
        this.sortMode === 'featured'
          ? ui.sortFeatured || 'Featured'
          : ui.sortChrono || 'Chronological';
    }
    const cards = Array.from(this.projectCards);
    cards.sort((a, b) => {
      const idA = a.getAttribute('data-project-id') || '';
      const idB = b.getAttribute('data-project-id') || '';
      const metaA = this.projectsMeta.get(idA) || {
        featured: a.getAttribute('data-featured') === 'true',
        featuredOrder: 99,
        order: Number(a.getAttribute('data-order') || 99)
      };
      const metaB = this.projectsMeta.get(idB) || {
        featured: b.getAttribute('data-featured') === 'true',
        featuredOrder: 99,
        order: Number(b.getAttribute('data-order') || 99)
      };
      if (this.sortMode === 'featured') {
        if (metaA.featured !== metaB.featured) {
          return metaA.featured ? -1 : 1;
        }
        if (metaA.featured && metaB.featured) {
          return metaA.featuredOrder - metaB.featuredOrder;
        }
      }
      return metaA.order - metaB.order;
    });
    const current = Array.from(this.projectList.children);
    const orderChanged = cards.some((card, idx) => card !== current[idx]);
    const layoutChanged = this.projectList.classList.contains('projects-list--bento') !== (this.activeFilters.size === 0 && this.sortMode === 'featured');
    const commit = () => {
      if (orderChanged) {
        cards.forEach((card) => this.projectList.appendChild(card));
      }
      this.syncBentoState();
    };
    if (animate && (orderChanged || layoutChanged)) {
      this.runGridTransition(commit);
    } else {
      commit();
    }
  }

  syncBentoState() {
    if (!this.projectList) return;
    const useBento = this.activeFilters.size === 0 && this.sortMode === 'featured';
    this.projectList.classList.toggle('projects-list--bento', useBento);
  }

  hydrateFromUrl() {
    const params = new URLSearchParams(location.search);
    const sortParam = params.get('sort');
    if (sortParam === 'chrono' || sortParam === 'featured') {
      this.sortMode = sortParam;
    }
    const techParam = params.get('tech');
    if (techParam) {
      techParam
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((token) => {
          const { key, label } = this.resolveFilterLabel(token);
          if (key) {
            this.activeFilters.set(key, label);
          }
        });
    }
    this.syncAllButtonState();
    this.renderFilterChips();
    this.syncCardTagStates();
  }

  syncUrlParams() {
    const url = new URL(location.href);
    if (this.activeFilters.size > 0) {
      url.searchParams.set('tech', Array.from(this.activeFilters.keys()).join(','));
    } else {
      url.searchParams.delete('tech');
    }
    if (this.sortMode === 'chrono') {
      url.searchParams.set('sort', 'chrono');
    } else {
      url.searchParams.delete('sort');
    }
    const nextHref = `${url.pathname}${url.search}${url.hash}`;
    if (nextHref !== `${location.pathname}${location.search}${location.hash}`) {
      history.replaceState(history.state, '', nextHref);
    }
  }

  syncAllButtonState() {
    const allBtn = this.filterContainer.querySelector('.filter-btn[data-filter="all"]');
    if (allBtn) {
      if (this.activeFilters.size === 0) {
        allBtn.classList.add('active');
      } else {
        allBtn.classList.remove('active');
      }
    }
  }

  cardMatchesSingleFilter(card, filterKey) {
    let projectTechs = this.projectTechs.get(card) || [];
    if (projectTechs.length === 0) {
      this.fallbackToTechTags(card);
      projectTechs = this.projectTechs.get(card) || [];
    }
    const normalizedFilter = normalizeFilterKey(filterKey);
    let matchingLanguage = null;
    for (const [lang] of Object.entries(CONFIG.languageFrameworks || {})) {
      if (normalizeFilterKey(lang) === normalizedFilter) {
        matchingLanguage = lang;
        break;
      }
    }
    for (const tech of projectTechs) {
      const normalizedTech = this.normalizeTech(tech);
      const normalizedTechForFilter = normalizeFilterKey(normalizedTech);
      if (normalizedTechForFilter === normalizedFilter || normalizeFilterKey(tech) === normalizedFilter) {
        return true;
      }
      if (matchingLanguage && CONFIG.languageFrameworks[matchingLanguage]) {
        const associatedFrameworks = CONFIG.languageFrameworks[matchingLanguage];
        if (associatedFrameworks.some(fw =>
          normalizeFilterKey(fw) === normalizedTechForFilter || tech === fw
        )) {
          return true;
        }
      }
    }
    return false;
  }

  getProjectsForTech(rawTech) {
    const { key, label } = this.resolveFilterLabel(rawTech);
    const projects = [];
    this.projectCards.forEach((card) => {
      if (this.cardMatchesSingleFilter(card, key)) {
        const title = card.querySelector('.project-title')?.textContent?.trim();
        if (title) projects.push(title);
      }
    });
    return { key, label, projects };
  }

  filterSingleTech(filterKey, displayLabel) {
    if (!filterKey) return;
    const { key, label } = this.resolveFilterLabel(displayLabel || filterKey);
    this.activeFilters.clear();
    this.activeFilters.set(key, (displayLabel || label || '').trim() || key);
    if (this.searchInput) this.searchInput.value = '';
    this.closeSearchSuggestions();
    this.syncAllButtonState();
    this.renderFilterChips();
    this.syncCardTagStates();
    this.syncUrlParams();
    this.filterProjects();
  }

  applyTechFromSearch(filterKey, displayLabel) {
    if (!filterKey) {
      return;
    }
    const { key, label } = this.resolveFilterLabel(displayLabel || filterKey);
    if (this.activeFilters.has(key)) {
      this.closeSearchSuggestions();
      if (this.searchInput) {
        this.searchInput.value = '';
      }
      return;
    }
    this.activeFilters.set(key, (displayLabel || label || '').trim() || key);
    if (this.searchInput) {
      this.searchInput.value = '';
    }
    this.closeSearchSuggestions();
    this.syncAllButtonState();
    this.renderFilterChips();
    this.syncCardTagStates();
    this.syncUrlParams();
    this.filterProjects();
  }

  resetSearchFilter() {
    this.activeFilters.clear();
    if (this.searchInput) {
      this.searchInput.value = '';
    }
    if (this.searchList) {
      this.searchList.innerHTML = '';
    }
    this.closeSearchSuggestions();
    this.renderFilterChips();
    this.syncAllButtonState();
    this.syncCardTagStates();
    this.syncUrlParams();
    this.filterProjects();
  }

  attachEventListeners() {
    const filterButtons = this.filterContainer.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const filter = button.getAttribute('data-filter');
        if (filter === 'all') {
          this.resetSearchFilter();
        }
      });
    });
  }

  filterProjects(animate = true) {
    const keys = Array.from(this.activeFilters.keys());
    const shouldAnimate = animate && !systemReducedMotion();
    let visibleCount = 0;

    this.projectCards.forEach((card) => {
      if (card.closest('.projects__btn-container')) return;
      if (keys.length === 0 || keys.every((k) => this.cardMatchesSingleFilter(card, k))) {
        visibleCount++;
      }
    });

    const applyFilterDom = () => {
      this.projectCards.forEach((card) => {
        if (card.closest('.projects__btn-container')) {
          return;
        }
        const match = keys.length === 0 || keys.every((k) => this.cardMatchesSingleFilter(card, k));

        card.classList.remove('is-filter-enter');
        card.style.display = '';
        card.style.opacity = '';
        card.style.transform = '';
        card.style.transition = '';
        card.style.animationDelay = '';

        if (match) {
          card.classList.remove('filtered-out');
          if (shouldAnimate || keys.length > 0) {
            card.classList.add('is-in', 'is-revealed');
            card.style.removeProperty('--reveal-delay');
          }
        } else {
          card.classList.add('filtered-out');
        }
      });

      this.syncBentoState();
    };

    this.updateResultsCount(visibleCount, shouldAnimate);

    if (shouldAnimate) {
      this.runGridTransition(applyFilterDom);
    } else {
      applyFilterDom();
    }
  }

  updateResultsCount(count) {
    if (!this.resultsCountEl) {
      return;
    }
    const ui = uiStrings().projectFilterUi || {};
    const total = this.projectCards ? this.projectCards.length : count;
    if (this.activeFilters && this.activeFilters.size > 0 && total > 0) {
      const noun = currentLocale() === 'fr'
        ? (count === 1 ? 'projet' : 'projets')
        : (count === 1 ? 'project' : 'projects');
      this.resultsCountEl.textContent = `${count} / ${total} ${noun}`;
      this.resultsCountEl.classList.add('is-filtered');
    } else {
      const formatter = ui.resultsCount || ((n) => `${n}`);
      this.resultsCountEl.textContent = formatter(count);
      this.resultsCountEl.classList.remove('is-filtered');
    }
  }

  destroy() {
    this.destroyed = true;
    this.loadToken += 1;
    if (this._reflowTimer) {
      clearTimeout(this._reflowTimer);
      this._reflowTimer = 0;
    }
    if (this._docClickBound && this._onSearchDocClick) {
      document.removeEventListener('click', this._onSearchDocClick);
      this._docClickBound = false;
    }
  }
}

class ContactForm {
  constructor() {
    this.form = document.querySelector('.contact__form');
    this.submitBtn = this.form ? this.form.querySelector('button[type="submit"], .contact__btn') : null;
    this.submitting = false;
    if (this.form) {
      this.init();
    }
  }

  init() {
    this.form.addEventListener('submit', (event) => this.handleSubmit(event));
    this.hydrateProjectContext();
  }

  async hydrateProjectContext() {
    const params = new URLSearchParams(location.search);
    const projectId = (params.get('project') || '').trim();
    if (!projectId) return;

    const locale = currentLocale();
    let title = '';
    const card = document.querySelector(`.project-card[data-project-id="${CSS.escape(projectId)}"]`);
    if (card) {
      title = card.querySelector('.project-title')?.textContent?.trim() || '';
    }
    if (!title) {
      const catalog = await getProjectsCatalog();
      const match = catalog?.projects?.find((p) => p.id === projectId);
      if (match) title = (match.titles && match.titles[locale]) || match.id;
    }
    if (!title) title = projectId;

    const reason = this.form.querySelector('#reason');
    if (reason && reason.querySelector('option[value="project_inquiry"]')) {
      reason.value = 'project_inquiry';
    }
    const msg = this.form.querySelector('#message');
    if (msg && !msg.value.trim()) {
      const asideUi = uiStrings().contactAside || {};
      msg.value = typeof asideUi.projectDraft === 'function' ? asideUi.projectDraft(title) : title;
    }

    const url = new URL(location.href);
    url.searchParams.delete('project');
    history.replaceState(history.state, '', `${url.pathname}${url.search}${url.hash}`);
  }

  async handleSubmit(event) {
    event.preventDefault();
    if (this.submitting) return;

    const contactUi = uiStrings().contactForm || CONFIG.contactForm;
    const originalLabel = this.submitBtn ? this.submitBtn.textContent : '';

    this.submitting = true;
    this.form.setAttribute('aria-busy', 'true');
    if (this.submitBtn) {
      this.submitBtn.disabled = true;
      this.submitBtn.setAttribute('aria-busy', 'true');
      this.submitBtn.textContent = contactUi.sending || '…';
    }

    try {
      const response = await fetch(this.form.action, {
        method: this.form.method,
        body: new FormData(this.form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        this.showMessage(contactUi.success, 'success');
        if (typeof showToast === 'function') showToast(contactUi.success);
        this.form.reset();
        document.querySelectorAll('[data-dispatch-preset].is-selected').forEach((p) => {
          p.classList.remove('is-selected');
          p.setAttribute('aria-pressed', 'false');
        });
      } else {
        this.showMessage(contactUi.error, 'error');
      }
    } catch (error) {
      this.showMessage(contactUi.error, 'error');
    } finally {
      this.submitting = false;
      this.form.removeAttribute('aria-busy');
      if (this.submitBtn) {
        this.submitBtn.disabled = false;
        this.submitBtn.removeAttribute('aria-busy');
        this.submitBtn.textContent = originalLabel;
      }
    }
  }

  showMessage(message, type) {
    // Supprimer l'ancien message s'il existe
    const existingMessage = this.form.querySelector('.contact__message');
    if (existingMessage) {
      existingMessage.classList.add('fade-out');
      setTimeout(() => {
        existingMessage.remove();
      }, 400);
    }

    const messageElement = document.createElement('div');
    messageElement.className = `contact__message ${type}`;
    messageElement.setAttribute('role', 'status');
    messageElement.setAttribute('aria-live', 'polite');
    messageElement.setAttribute('aria-atomic', 'true');
    messageElement.textContent = message;

    // Insérer le message à la fin du formulaire (en bas à gauche)
    this.form.appendChild(messageElement);

    // Attendre un peu avant de commencer la disparition pour laisser le temps de voir le message
    const visibleMs = type === 'success' ? 7000 : CONFIG.messageDisplayTime;
    setTimeout(() => {
      messageElement.classList.add('fade-out');
      setTimeout(() => {
        messageElement.remove();
      }, 400);
    }, visibleMs - 400);
  }
}

class AboutSkills {
  constructor(signal) {
    this.container = document.querySelector('#about .skills-lines');
    this.readout = document.querySelector('[data-skills-readout]');
    this.signal = signal;
    this.hydrated = false;
    if (!this.container || !this.readout) return;

    this.textEl = this.readout.querySelector('.skills-readout__text');
    this.ctaEl = this.readout.querySelector('.skills-readout__cta');
    this.setDefaultReadout();

    if (window.__projectFilters?.technologies?.length) {
      this.hydrate();
    } else {
      document.addEventListener('portfolio:filters-ready', () => this.hydrate(), { once: true, signal });
    }
  }

  setDefaultReadout() {
    const ui = uiStrings().aboutSkills || {};
    const isTouch = typeof window.matchMedia === 'function' && window.matchMedia('(hover: none)').matches;
    if (this.textEl) {
      this.textEl.textContent = (isTouch ? ui.hintTouch : ui.hint) || 'Hover a technology · click to filter projects';
      this.textEl.removeAttribute('title');
    }
    if (this.ctaEl) this.ctaEl.textContent = '';
  }

  hydrate() {
    if (this.hydrated || this.signal.aborted) return;
    const filters = window.__projectFilters;
    if (!filters || typeof filters.getProjectsForTech !== 'function') return;
    this.hydrated = true;

    const ui = uiStrings().aboutSkills || {};
    const toastUi = uiStrings().toast || {};
    const chips = Array.from(this.container.querySelectorAll('.skill-chip[data-skill]'));

    chips.forEach((chip) => {
      const rawTech = chip.getAttribute('data-skill');
      if (!rawTech) return;
      const displayName = chip.textContent.trim();
      const { key, label, projects } = filters.getProjectsForTech(rawTech);
      if (!projects.length) return;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'skill-chip is-interactive';
      btn.setAttribute('data-skill', rawTech);
      const filterPrefix = (uiStrings().projectFilterUi || {}).filterByTagAriaPrefix || 'Filter by';
      btn.setAttribute('aria-label', `${filterPrefix} ${displayName} (${projects.length})`);

      const nameSpan = document.createElement('span');
      nameSpan.textContent = displayName;
      const countSpan = document.createElement('span');
      countSpan.className = 'skill-chip__count';
      countSpan.setAttribute('aria-hidden', 'true');
      countSpan.textContent = String(projects.length);
      btn.append(nameSpan, countSpan);

      const showInfo = () => {
        if (!this.textEl) return;
        this.textEl.innerHTML = '';
        const strong = document.createElement('strong');
        strong.textContent = displayName;
        this.textEl.appendChild(strong);
        const shown = projects.slice(0, 4).join(', ');
        const extra = projects.length > 4 ? ` ${typeof ui.more === 'function' ? ui.more(projects.length - 4) : `+${projects.length - 4}`}` : '';
        this.textEl.appendChild(document.createTextNode(` — ${shown}${extra}`));
        this.textEl.title = `${displayName} — ${projects.join(', ')}`;
        if (this.ctaEl) this.ctaEl.textContent = ui.filterCta || 'Filter →';
      };

      const clearInfo = () => this.setDefaultReadout();

      btn.addEventListener('pointerenter', showInfo, { signal: this.signal });
      btn.addEventListener('pointerleave', clearInfo, { signal: this.signal });
      btn.addEventListener('focus', showInfo, { signal: this.signal });
      btn.addEventListener('blur', clearInfo, { signal: this.signal });
      btn.addEventListener(
        'click',
        (e) => {
          if (window.__oceanEngine?.ripple) {
            window.__oceanEngine.ripple(e.clientX, e.clientY);
          }
          filters.filterSingleTech(key, label);
          if (window.__koiOs) {
            window.__koiOs.openWindow('projects');
          } else {
            const target = document.getElementById('projects');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
          }
          if (typeof toastUi.filterApplied === 'function') showToast(toastUi.filterApplied(displayName));
        },
        { signal: this.signal }
      );

      chip.replaceWith(btn);
    });
  }
}

class ContactAside {
  constructor(signal) {
    const clock = document.querySelector('[data-local-clock]');
    if (clock) {
      const locale = currentLocale() === 'fr' ? 'fr-FR' : 'en-GB';
      const fmt = new Intl.DateTimeFormat(locale, {
        timeZone: 'Europe/Paris',
        hour: '2-digit',
        minute: '2-digit'
      });
      const updateClock = () => {
        const now = new Date();
        clock.textContent = fmt.format(now);
        clock.setAttribute('datetime', now.toISOString());
      };
      updateClock();
      const timer = window.setInterval(updateClock, 15000);
      signal.addEventListener('abort', () => window.clearInterval(timer));
    }

    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      let resetTimer = 0;
      btn.addEventListener(
        'click',
        async () => {
          const email = btn.getAttribute('data-copy-email') || CONTACT_EMAIL;
          const ok = await copyToClipboard(email);
          if (!ok) return;
          const ui = uiStrings().contactAside || {};
          const toastUi = uiStrings().toast || {};
          btn.textContent = ui.copied || 'Copied ✓';
          btn.classList.add('is-copied');
          showToast(toastUi.emailCopied || email);
          window.clearTimeout(resetTimer);
          resetTimer = window.setTimeout(() => {
            btn.textContent = ui.copy || 'Copy';
            btn.classList.remove('is-copied');
          }, 2000);
        },
        { signal }
      );
      signal.addEventListener('abort', () => window.clearTimeout(resetTimer));
    });
  }
}

class HeroHint {
  constructor(signal) {
    const hero = document.querySelector('.hero');
    if (!hero || hero.querySelector('.hero__hint')) return;
    const ui = uiStrings().heroHint || {};
    const isApple = /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent || '');
    const cmdKey = isApple ? '⌘K' : 'Ctrl+K';

    const bar = document.createElement('div');
    bar.className = 'hero__hint';
    bar.setAttribute('aria-hidden', 'true');

    const parts = [
      { text: ui.ripple || 'Click · ripple' },
      { text: ui.drag || 'Drag · current' },
      { text: ui.feed || 'F · feed koi' },
      { text: isOceanPaused() ? ui.paused || 'Space · paused' : ui.pause || 'Space · pause', pauseAttr: true },
      { text: ui.term || '` · terminal' },
      { text: typeof ui.cmd === 'function' ? ui.cmd(cmdKey) : `${cmdKey} · commands` }
    ];

    parts.forEach((part, idx) => {
      if (idx > 0) {
        const sep = document.createElement('span');
        sep.className = 'hero__hint-sep';
        sep.textContent = '/';
        bar.appendChild(sep);
      }
      const span = document.createElement('span');
      span.className = 'hero__hint-item';
      span.textContent = part.text;
      if (part.pauseAttr) {
        span.setAttribute('data-hero-pause-hint', '');
        if (isOceanPaused()) span.classList.add('is-paused');
      }
      bar.appendChild(span);
    });

    hero.appendChild(bar);

    const onScroll = () => {
      bar.classList.toggle('is-hidden', window.scrollY > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true, signal });
    signal.addEventListener('abort', () => bar.remove());
  }
}

class SiteChrome {
  constructor(signal) {
    this.header = document.querySelector('.header');
    this.toggle = document.querySelector('[data-nav-toggle]');
    this.panel = document.querySelector('[data-nav-panel]');
    this.navList = document.querySelector('.header__links');
    this.navIndicator = null;
    this.hoveredNavLink = null;
    this.sectionObserver = null;
    this.onScroll = this.onScroll.bind(this);
    const opts = { passive: true, signal };
    this.onScroll();
    window.addEventListener('scroll', this.onScroll, opts);
    this.initNavIndicator(signal);
    this.bindHomeLinks(signal);
    this.initScrollSpy(signal);
    if (location.hash === '#home') {
      window.scrollTo(0, 0);
    }
    if (this.toggle && this.panel) {
      const setPanelOpen = (open, restoreFocus = false) => {
        this.panel.classList.toggle('is-open', open);
        this.toggle.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('nav-open', open);
        if (!open && restoreFocus) this.toggle.focus();
      };
      const closePanel = (restoreFocus = false) => {
        if (!this.panel.classList.contains('is-open')) return;
        setPanelOpen(false, restoreFocus);
      };
      this.toggle.addEventListener('click', () => {
        setPanelOpen(!this.panel.classList.contains('is-open'));
      }, { signal });
      this.panel.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => closePanel(false), { signal });
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closePanel(true);
      }, { signal });
      document.addEventListener('click', (e) => {
        if (!this.panel.classList.contains('is-open')) return;
        if (this.panel.contains(e.target) || this.toggle.contains(e.target)) return;
        closePanel(false);
      }, { signal });
      signal.addEventListener('abort', () => {
        document.body.classList.remove('nav-open');
      });
      const desktopMq = window.matchMedia('(min-width: 64.01em)');
      const onMqChange = (e) => {
        if (e.matches) closePanel(false);
      };
      if (typeof desktopMq.addEventListener === 'function') {
        desktopMq.addEventListener('change', onMqChange, { signal });
      }
    }
    document.querySelectorAll('[data-set-lang]').forEach((a) => {
      a.addEventListener('click', () => {
        try {
          localStorage.setItem('preferredLanguage', a.getAttribute('data-set-lang'));
        } catch (e) {}
      }, { signal });
    });
  }

  initNavIndicator(signal) {
    if (!this.navList) return;
    let bar = this.navList.querySelector('.header__indicator');
    if (!bar) {
      bar = document.createElement('span');
      bar.className = 'header__indicator';
      bar.setAttribute('aria-hidden', 'true');
      this.navList.appendChild(bar);
    }
    this.navIndicator = bar;
    this.navList.classList.add('has-indicator');

    const links = Array.from(this.navList.querySelectorAll('.header__link'));
    links.forEach((link) => {
      link.addEventListener(
        'pointerenter',
        (e) => {
          if (e.pointerType === 'touch') return;
          this.hoveredNavLink = link;
          this.syncNavIndicator(link);
        },
        { signal }
      );
      link.addEventListener('focus', () => this.syncNavIndicator(link), { signal });
    });

    this.navList.addEventListener(
      'pointerleave',
      () => {
        this.hoveredNavLink = null;
        this.syncNavIndicator();
      },
      { signal }
    );
    this.navList.addEventListener(
      'focusout',
      (e) => {
        if (e.relatedTarget && this.navList.contains(e.relatedTarget)) return;
        this.hoveredNavLink = null;
        this.syncNavIndicator();
      },
      { signal }
    );

    const onResize = () => this.syncNavIndicator();
    window.addEventListener('resize', onResize, { passive: true, signal });
    document.fonts?.ready?.then(() => {
      if (!signal.aborted) this.syncNavIndicator();
    });
    requestAnimationFrame(() => this.syncNavIndicator());
  }

  getActiveDesktopNavLink() {
    if (!this.navList) return null;
    return (
      this.navList.querySelector('.header__link.is-active') ||
      this.navList.querySelector('.header__link[aria-current="page"]') ||
      this.navList.querySelector('.header__link')
    );
  }

  syncNavIndicator(explicitLink = null) {
    if (!this.navIndicator || !this.navList) return;
    const target = explicitLink || this.hoveredNavLink || this.getActiveDesktopNavLink();
    if (!target || target.offsetWidth < 1) {
      this.navIndicator.classList.remove('is-ready');
      return;
    }
    const listRect = this.navList.getBoundingClientRect();
    const linkRect = target.getBoundingClientRect();
    const left = linkRect.left - listRect.left;
    const width = linkRect.width;
    this.navIndicator.style.transform = `translateX(${left.toFixed(1)}px) scaleX(${width.toFixed(1)})`;
    this.navIndicator.classList.add('is-ready');
  }

  navLinks() {
    return Array.from(document.querySelectorAll('.header__link, .header__panel a'));
  }

  clearNavActive() {
    this.navLinks().forEach((a) => {
      a.classList.remove('is-active');
      if (a.getAttribute('aria-current') === 'location') {
        a.removeAttribute('aria-current');
      }
    });
    this.syncNavIndicator();
  }

  setNavActiveByHash(hash) {
    this.clearNavActive();
    if (!hash) return;
    this.navLinks().forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (href.endsWith(hash) || href === hash) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'location');
      }
    });
    this.syncNavIndicator();
  }

  setProjectsNavActive() {
    this.clearNavActive();
    this.navLinks().forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (href.includes('#projects')) {
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'location');
      }
    });
    this.syncNavIndicator();
  }

  initScrollSpy(signal) {
    const path = location.pathname || '';
    if (/\/(fr\/projets|en\/projects)\//.test(path)) {
      this.setProjectsNavActive();
      return;
    }

    const ids = ['projects', 'about', 'contact'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0) return;

    const ratios = new Map();
    this.sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let bestId = null;
        let bestRatio = 0;
        ratios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId && bestRatio > 0) this.setNavActiveByHash(`#${bestId}`);
        else this.clearNavActive();
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((section) => this.sectionObserver.observe(section));
    signal.addEventListener('abort', () => {
      if (this.sectionObserver) this.sectionObserver.disconnect();
      this.sectionObserver = null;
    });

    this.navLinks().forEach((a) => {
      a.addEventListener(
        'click',
        () => {
          const href = a.getAttribute('href') || '';
          const hashIdx = href.indexOf('#');
          if (hashIdx >= 0) {
            const hash = href.slice(hashIdx);
            if (hash === '#projects' || hash === '#about' || hash === '#contact') {
              this.setNavActiveByHash(hash);
            }
          }
        },
        { signal }
      );
    });
  }

  bindHomeLinks(signal) {
    document.querySelectorAll('a[href="#home"]').forEach((a) => {
      a.addEventListener('click', (event) => {
        event.preventDefault();
        const top = document.getElementById('home');
        if (top) top.focus({ preventScroll: true });
        history.pushState({ soft: true }, '', `${location.pathname}${location.search}#home`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        this.clearNavActive();
      }, { signal });
    });
  }

  onScroll() {
    if (!this.header) return;
    this.header.classList.toggle('header--scrolled', window.scrollY > 24);
  }
}

function parseCssHexToRgb(color, fallback) {
  const raw = (color || '').trim();
  const rgbMatch = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(raw);
  if (rgbMatch) {
    return [
      Math.max(0, Math.min(255, Math.round(Number(rgbMatch[1])))),
      Math.max(0, Math.min(255, Math.round(Number(rgbMatch[2])))),
      Math.max(0, Math.min(255, Math.round(Number(rgbMatch[3]))))
    ];
  }
  const clean = raw.replace(/^#/, '');
  if (/^[0-9a-f]{6}$/i.test(clean)) {
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  }
  if (/^[0-9a-f]{3}$/i.test(clean)) {
    return [
      parseInt(clean[0] + clean[0], 16),
      parseInt(clean[1] + clean[1], 16),
      parseInt(clean[2] + clean[2], 16)
    ];
  }
  return fallback;
}

function readOceanPaletteFromElement(el = document.body) {
  const cs = getComputedStyle(el);
  const beni = parseCssHexToRgb(cs.getPropertyValue('--koi-beni'), [220, 56, 42]);
  const shiro = parseCssHexToRgb(cs.getPropertyValue('--koi-shiro'), [240, 236, 228]);
  const orange = parseCssHexToRgb(cs.getPropertyValue('--koi-orange'), [232, 140, 36]);
  const kin = parseCssHexToRgb(cs.getPropertyValue('--koi-kin'), [210, 168, 58]);
  return {
    accents: [rgbToHex(beni), rgbToHex(shiro), rgbToHex(kin), rgbToHex(orange)],
    bubbleRgb: [
      Math.round((shiro[0] + kin[0]) / 2),
      Math.round((shiro[1] + kin[1]) / 2),
      Math.round((shiro[2] + kin[2]) / 2)
    ],
    koiRgb: [beni, shiro, [36, 34, 38], orange, kin]
  };
}

function readOceanPaletteFromCss() {
  const universe = document.body?.dataset?.universe || '';
  if (universe) return readOceanPaletteForUniverse(universe);
  const themeId = readPondThemePref();
  if (themeId && POND_THEMES[themeId]) return POND_THEMES[themeId];
  return readOceanPaletteFromElement(document.documentElement);
}

function readOceanPaletteForUniverse(universe) {
  if (!universe) return readOceanPaletteFromElement(document.documentElement);
  let probe = document.querySelector('[data-ocean-probe]');
  if (!probe) {
    probe = document.createElement('span');
    probe.className = 'visually-hidden';
    probe.style.transition = 'none';
    probe.setAttribute('aria-hidden', 'true');
    probe.setAttribute('data-ocean-probe', '');
    document.body.appendChild(probe);
  }
  probe.setAttribute('data-universe', universe);
  const palette = readOceanPaletteFromElement(probe);
  probe.removeAttribute('data-universe');
  return palette;
}

function readTargetFishCount() {
  const fishAttr = document.body.dataset.oceanFish;
  const parsedFish = fishAttr ? Number(fishAttr) : NaN;
  return Number.isFinite(parsedFish) && parsedFish > 0 ? parsedFish : undefined;
}

function applyOceanPalette(palette, fishCount, updateFish = true) {
  const engine = window.__oceanEngine;
  if (!engine) return;
  window.__oceanCurrentPalette = palette;
  if (updateFish && typeof engine.setFishCount === 'function') {
    engine.setFishCount(fishCount);
  }
  if (typeof engine.setPalette === 'function') {
    const [br, bg, bb] = palette.bubbleRgb;
    engine.setPalette({
      accents: palette.accents,
      bubble: `rgb(${br},${bg},${bb})`,
      koiRgb: palette.koiRgb
    });
  }
}

function lerpChannel(a, b, t) {
  return Math.round(a + (b - a) * t);
}

function lerpRgb(a, b, t) {
  return [lerpChannel(a[0], b[0], t), lerpChannel(a[1], b[1], t), lerpChannel(a[2], b[2], t)];
}

function rgbToHex(rgb) {
  return `#${rgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function cancelOceanPaletteLerp() {
  if (window.__oceanPaletteLerpRaf) {
    cancelAnimationFrame(window.__oceanPaletteLerpRaf);
    window.__oceanPaletteLerpRaf = 0;
  }
}

function syncOceanAtmosphere(options = {}) {
  const engine = window.__oceanEngine;
  if (!engine) return;

  const animate = !!options.animate;
  const preserveFishCount = !!options.preserveFishCount;
  const fromPalette = options.fromPalette || null;
  const fromFish = options.fromFish;
  const toPalette = options.toPalette || readOceanPaletteFromCss();
  const toFish = readTargetFishCount();

  cancelOceanPaletteLerp();

  const skipLerp =
    !animate ||
    !fromPalette ||
    systemReducedMotion() ||
    document.documentElement.classList.contains('ocean-power-save');

  if (skipLerp) {
    applyOceanPalette(toPalette, toFish, !preserveFishCount);
    return;
  }

  const duration = typeof options.duration === 'number' ? options.duration : 400;
  const start = performance.now();
  const updateFish = !preserveFishCount && (typeof fromFish === 'number' || typeof toFish === 'number');
  const fromFishNum = typeof fromFish === 'number' ? fromFish : toFish || 120;
  const toFishNum = typeof toFish === 'number' ? toFish : fromFishNum;

  const tick = (now) => {
    const t = easeInOutCubic(Math.min(1, (now - start) / duration));
    const koiRgb = fromPalette.koiRgb.map((rgb, i) => lerpRgb(rgb, toPalette.koiRgb[i], t));
    const accents = fromPalette.accents.map((hex, i) => {
      const a = parseCssHexToRgb(hex, toPalette.koiRgb[i] || [200, 200, 200]);
      const b = parseCssHexToRgb(toPalette.accents[i], a);
      return rgbToHex(lerpRgb(a, b, t));
    });
    const bubbleRgb = lerpRgb(fromPalette.bubbleRgb, toPalette.bubbleRgb, t);
    applyOceanPalette(
      { accents, bubbleRgb, koiRgb },
      updateFish ? Math.round(fromFishNum + (toFishNum - fromFishNum) * t) : undefined,
      updateFish
    );
    if (t < 1) {
      window.__oceanPaletteLerpRaf = requestAnimationFrame(tick);
    } else {
      window.__oceanPaletteLerpRaf = 0;
      applyOceanPalette(toPalette, toFish, !preserveFishCount);
    }
  };
  window.__oceanPaletteLerpRaf = requestAnimationFrame(tick);
}

class FeaturedOceanPreview {
  constructor(signal) {
    if (document.body.dataset.universe) return;
    const featuredCards = Array.from(document.querySelectorAll('.project-card')).filter(
      (card) => card.getAttribute('data-featured') === 'true' && card.getAttribute('data-project-id')
    );
    if (!featuredCards.length) return;

    this.activeUniverse = null;
    this.revertTimer = 0;
    this.lastLureAt = 0;

    const preview = (universe, card = null) => {
      if (!universe || !window.__oceanEngine) return;
      if (isOceanEffectivelyStill() || isOceanPaused()) return;
      if (document.documentElement.classList.contains('is-soft-nav')) return;
      clearTimeout(this.revertTimer);
      this.revertTimer = 0;
      if (this.activeUniverse === universe) return;
      this.activeUniverse = universe;
      syncOceanAtmosphere({
        animate: true,
        duration: 750,
        preserveFishCount: true,
        fromPalette: window.__oceanCurrentPalette || readOceanPaletteFromCss(),
        toPalette: readOceanPaletteForUniverse(universe)
      });
      const now = performance.now();
      if (card && now - this.lastLureAt > 2400) {
        this.lastLureAt = now;
        const rect = card.getBoundingClientRect();
        const lx = rect.left > window.innerWidth * 0.45 ? rect.left * 0.45 : Math.min(window.innerWidth - 90, rect.right + 80);
        const ly = Math.max(90, Math.min(window.innerHeight - 90, rect.top + rect.height * 0.5));
        if (typeof window.__oceanEngine.dropLure === 'function') {
          window.__oceanEngine.dropLure(lx, ly);
        }
      }
    };

    const scheduleRevert = () => {
      if (!this.activeUniverse) return;
      if (document.documentElement.classList.contains('is-soft-nav')) return;
      clearTimeout(this.revertTimer);
      this.revertTimer = window.setTimeout(() => {
        this.revertTimer = 0;
        if (document.documentElement.classList.contains('is-soft-nav')) return;
        if (window.__quickPeek?.open) return;
        if (!this.activeUniverse) return;
        this.activeUniverse = null;
        if (isOceanEffectivelyStill() || isOceanPaused()) return;
        syncOceanAtmosphere({
          animate: true,
          duration: 850,
          preserveFishCount: true,
          fromPalette: window.__oceanCurrentPalette || readOceanPaletteFromCss(),
          toPalette: readOceanPaletteFromCss()
        });
      }, 300);
    };

    featuredCards.forEach((card) => {
      const universe = card.getAttribute('data-project-id');
      if (!universe) return;
      card.addEventListener(
        'pointerenter',
        (e) => {
          if (e.pointerType === 'touch') return;
          preview(universe, card);
        },
        { signal }
      );
      card.addEventListener(
        'pointerleave',
        (e) => {
          if (e.pointerType === 'touch') return;
          scheduleRevert();
        },
        { signal }
      );
      card.addEventListener('focusin', () => preview(universe, card), { signal });
      card.addEventListener(
        'focusout',
        (e) => {
          if (e.relatedTarget && card.contains(e.relatedTarget)) return;
          scheduleRevert();
        },
        { signal }
      );
    });

    signal.addEventListener('abort', () => {
      clearTimeout(this.revertTimer);
      this.revertTimer = 0;
      this.activeUniverse = null;
    });
  }
}

class OceanBoot {
  constructor() {
    if (window.__oceanEngine) return;
    const canvas = document.querySelector('[data-ocean]');
    if (!canvas || typeof OceanEngine !== 'function') return;
    const fishAttr = document.body.dataset.oceanFish;
    const parsedFish = fishAttr ? Number(fishAttr) : NaN;
    const fishCount = Number.isFinite(parsedFish) && parsedFish > 0 ? parsedFish : undefined;
    window.__oceanEngine = new OceanEngine(canvas, undefined, {
      fishCount
    });
    syncOceanAtmosphere();
    const powerOn = systemReducedMotion() || readOceanPowerPref();
    applyOceanPowerSave(powerOn);
  }
}

class CommandPaletteTrigger {
  constructor(signal) {
    this.mount();
    const ui = uiStrings().commandPalette;
    const isApple = /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform || navigator.userAgent || '');
    const shortcut = isApple ? '⌘K' : 'Ctrl+K';

    const btn = document.querySelector('[data-cmd-trigger]');
    if (btn) {
      btn.textContent = shortcut;
      btn.title = `${ui.triggerLabel || ui.dialogLabel} (${shortcut})`;
      btn.setAttribute('aria-label', `${ui.triggerLabel || ui.dialogLabel} (${shortcut})`);
      btn.addEventListener(
        'click',
        () => {
          if (!isDesktopKeyboardEnv()) return;
          if (window.__commandPalette) {
            window.__commandPalette.show();
          }
        },
        { signal }
      );
    }
  }

  mount() {
    const content = document.querySelector('.header__content');
    if (content && !content.querySelector('[data-cmd-trigger]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'header__cmd-trigger';
      btn.setAttribute('data-cmd-trigger', '');
      const powerBtn = content.querySelector('[data-ocean-power]');
      const lang = content.querySelector('.header__lang');
      const toggle = content.querySelector('[data-nav-toggle]');
      if (powerBtn) content.insertBefore(btn, powerBtn);
      else if (lang) content.insertBefore(btn, lang);
      else if (toggle) content.insertBefore(btn, toggle);
      else content.appendChild(btn);
    }
  }
}

class OceanPowerToggle {
  constructor(signal) {
    this.mount();
    const btn = document.querySelector('[data-ocean-power]');
    if (!btn) return;
    syncOceanPowerButton(btn);
    btn.addEventListener(
      'click',
      () => {
        toggleOceanPowerSave();
      },
      { signal }
    );
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => {
      if (mq.matches) applyOceanPowerSave(true);
      else applyOceanPowerSave(readOceanPowerPref());
      syncOceanPowerButton(btn);
    };
    if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onMq, { signal });
    else mq.addListener(onMq);
  }

  mount() {
    const content = document.querySelector('.header__content');
    if (!content || content.querySelector('[data-ocean-power]')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'header__ocean-power';
    btn.setAttribute('data-ocean-power', '');
    const lang = content.querySelector('.header__lang');
    const toggle = content.querySelector('[data-nav-toggle]');
    if (lang) content.insertBefore(btn, lang);
    else if (toggle) content.insertBefore(btn, toggle);
    else content.appendChild(btn);
  }
}

class ScrollReveal {
  constructor(signal) {
    this.observer = null;
    this.timers = new Set();
    const selectors = [
      '.section__head',
      '.project-card',
      '.about-col',
      '.about-timeline__item',
      '.skills-group',
      '.project-block',
      '.contact-panel',
      '.contact-aside'
    ];
    const nodes = Array.from(document.querySelectorAll(selectors.join(', ')));
    if (!nodes.length) return;

    nodes.forEach((el) => el.classList.add('scroll-reveal'));

    if (systemReducedMotion() || typeof IntersectionObserver !== 'function') {
      nodes.forEach((el) => el.classList.add('is-in', 'is-revealed'));
      return;
    }

    const revealNow = (el, delayMs = 0) => {
      if (delayMs > 0) {
        el.style.setProperty('--reveal-delay', `${delayMs}ms`);
      } else {
        el.style.removeProperty('--reveal-delay');
      }
      el.classList.add('is-in');
      const timer = window.setTimeout(() => {
        this.timers.delete(timer);
        el.classList.add('is-revealed');
        el.style.removeProperty('--reveal-delay');
      }, delayMs + 1040);
      this.timers.add(timer);
    };

    const compact = window.matchMedia('(max-width: 40em)').matches;
    const stepMs = compact ? 85 : 115;
    const maxSteps = compact ? 4 : 6;

    this.observer = new IntersectionObserver(
      (entries) => {
        const incoming = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => {
            const rowDiff =
              Math.round(a.boundingClientRect.top / 32) -
              Math.round(b.boundingClientRect.top / 32);
            if (rowDiff !== 0) return rowDiff;
            return a.boundingClientRect.left - b.boundingClientRect.left;
          });

        incoming.forEach((entry, idx) => {
          const el = entry.target;
          const delay = Math.min(idx, maxSteps) * stepMs;
          revealNow(el, delay);
          this.observer?.unobserve(el);
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -10% 0px' }
    );

    nodes.forEach((el) => {
      if (el.closest('.os-window, .proj-os-shell')) {
        el.classList.add('is-in', 'is-revealed');
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.bottom <= 0) {
        el.classList.add('is-in', 'is-revealed');
        return;
      }
      this.observer.observe(el);
    });

    signal.addEventListener('abort', () => {
      if (this.observer) this.observer.disconnect();
      this.observer = null;
      this.timers.forEach((t) => clearTimeout(t));
      this.timers.clear();
    });
  }
}

class OceanPauseHotkey {
  constructor(signal) {
    document.addEventListener(
      'keydown',
      (e) => {
        if (e.code !== 'Space' && e.key !== ' ') return;
        if (e.shiftKey || e.altKey || e.ctrlKey || e.metaKey) return;
        const t = e.target;
        if (
          t instanceof HTMLElement &&
          (t.closest('input, textarea, select, [contenteditable="true"]') ||
            t.isContentEditable)
        ) {
          return;
        }
        if (document.body.classList.contains('cmd-palette-open')) return;
        if (document.body.classList.contains('spotlight-open')) return;
        if (document.body.classList.contains('quick-peek-open')) return;
        e.preventDefault();
        toggleOceanPause();
      },
      { signal }
    );
  }
}

function scoreFuzzyMatch(text, query) {
  if (!query) return { match: true, score: 0, indices: [] };
  const hay = text.toLowerCase();
  const q = query.toLowerCase();
  const subIdx = hay.indexOf(q);
  if (subIdx >= 0) {
    const indices = [];
    for (let i = 0; i < q.length; i += 1) indices.push(subIdx + i);
    return { match: true, score: 100 - subIdx * 0.5, indices };
  }
  let qi = 0;
  let score = 0;
  let lastIdx = -2;
  const indices = [];
  for (let i = 0; i < hay.length && qi < q.length; i += 1) {
    if (hay[i] === q[qi]) {
      indices.push(i);
      score += i === lastIdx + 1 ? 6 : 2;
      if (i === 0 || /[\s·\-_/]/.test(hay[i - 1])) score += 4;
      lastIdx = i;
      qi += 1;
    }
  }
  if (qi < q.length) return { match: false, score: -1, indices: [] };
  return { match: true, score, indices };
}

function buildHighlightedLabel(label, indices) {
  const frag = document.createDocumentFragment();
  if (!indices || !indices.length) {
    frag.appendChild(document.createTextNode(label));
    return frag;
  }
  const set = new Set(indices);
  let buf = '';
  let inMark = false;
  const flush = () => {
    if (!buf) return;
    if (inMark) {
      const m = document.createElement('mark');
      m.textContent = buf;
      frag.appendChild(m);
    } else {
      frag.appendChild(document.createTextNode(buf));
    }
    buf = '';
  };
  for (let i = 0; i < label.length; i += 1) {
    const hit = set.has(i);
    if (hit !== inMark) {
      flush();
      inMark = hit;
    }
    buf += label[i];
  }
  flush();
  return frag;
}

class CommandPalette {
  constructor() {
    if (window.__commandPalette) return window.__commandPalette;
    this.open = false;
    this.activeIndex = 0;
    this.items = [];
    this.filtered = [];
    this.lastFocus = null;
    this.previewedUniverse = null;
    this.ui = () => uiStrings().commandPalette;
    this.build();
    document.addEventListener('keydown', (e) => this.onGlobalKey(e));
    window.__commandPalette = this;
  }

  build() {
    this.root = document.createElement('div');
    this.root.className = 'cmd-palette';
    this.root.hidden = true;
    this.root.setAttribute('role', 'dialog');
    this.root.setAttribute('aria-modal', 'true');

    this.backdrop = document.createElement('button');
    this.backdrop.type = 'button';
    this.backdrop.className = 'cmd-palette__backdrop';
    this.backdrop.setAttribute('aria-label', 'Close');

    this.panel = document.createElement('div');
    this.panel.className = 'cmd-palette__panel';

    this.input = document.createElement('input');
    this.input.type = 'search';
    this.input.className = 'cmd-palette__input';
    this.input.autocomplete = 'off';
    this.input.spellcheck = false;

    this.list = document.createElement('ul');
    this.list.className = 'cmd-palette__list';
    this.list.id = 'cmd-palette-list';
    this.list.setAttribute('role', 'listbox');

    this.empty = document.createElement('p');
    this.empty.className = 'cmd-palette__empty';
    this.empty.hidden = true;

    this.foot = document.createElement('div');
    this.foot.className = 'cmd-palette__foot';

    this.panel.append(this.input, this.list, this.empty, this.foot);
    this.root.append(this.backdrop, this.panel);
    document.body.appendChild(this.root);

    this.backdrop.addEventListener('click', () => this.close());
    this.input.addEventListener('input', () => {
      this.activeIndex = 0;
      this.renderList();
    });
    this.input.addEventListener('keydown', (e) => this.onInputKey(e));
    window.addEventListener('resize', () => {
      if (this.open && !isDesktopKeyboardEnv()) this.close();
    }, { passive: true });
  }

  onGlobalKey(e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      if (!isDesktopKeyboardEnv()) return;
      e.preventDefault();
      if (this.open) this.close();
      else this.show();
      return;
    }
    if (!this.open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      this.close();
    }
  }

  collectItems() {
    const ui = this.ui();
    const filterUi = uiStrings().projectFilterUi || {};
    const locale = currentLocale();
    const homeBase = locale === 'fr' ? '/fr/' : '/en/';
    const items = [];

    items.push(
      { group: ui.sections, label: ui.home, href: homeBase, keywords: 'home accueil', meta: 'Section' },
      { group: ui.sections, label: ui.projectsSection, href: `${homeBase}#projects`, keywords: 'projects projets', meta: 'Section' },
      { group: ui.sections, label: ui.about, href: `${homeBase}#about`, keywords: 'about propos', meta: 'Section' },
      { group: ui.sections, label: ui.contact, href: `${homeBase}#contact`, keywords: 'contact', meta: 'Section' }
    );

    const catalog = window.__projectsCatalog;
    if (catalog?.projects?.length) {
      const projects = catalog.projects.slice().sort((a, b) => {
        const fa = !!a.featured;
        const fb = !!b.featured;
        if (fa !== fb) return fa ? -1 : 1;
        if (fa && fb) {
          const foa = typeof a.featuredOrder === 'number' ? a.featuredOrder : 0;
          const fob = typeof b.featuredOrder === 'number' ? b.featuredOrder : 0;
          if (foa !== fob) return foa - fob;
        }
        const oa = typeof a.order === 'number' ? a.order : 0;
        const ob = typeof b.order === 'number' ? b.order : 0;
        return oa - ob;
      });
      const techCounts = new Map();
      projects.forEach((proj) => {
        const title = (proj.titles && proj.titles[locale]) || proj.id;
        const rawHref = proj.githubOnly
          ? proj.githubUrl
          : proj.detailPaths && proj.detailPaths[locale];
        if (!title || !rawHref) return;
        const external = !!proj.githubOnly;
        if (external && !isSafeHttpsHref(rawHref, { hosts: ['github.com'] })) return;
        if (!external && !isSafeSameOriginHref(rawHref)) return;
        const techKeywords = (proj.technologies || []).join(' ');
        items.push({
          group: ui.projects,
          label: title,
          href: rawHref,
          external,
          universe: proj.githubOnly ? null : proj.id,
          meta: proj.githubOnly ? ui.githubMeta || 'GitHub ↗' : proj.featured ? ui.featuredMeta || 'Featured' : '→',
          keywords: `${title} ${proj.id} ${techKeywords}`
        });
        const seen = new Set();
        (proj.technologies || []).forEach((tech) => {
          const key = normalizeFilterKey(tech);
          if (!key || seen.has(key)) return;
          seen.add(key);
          const entry = techCounts.get(key) || { label: tech, count: 0 };
          entry.count += 1;
          techCounts.set(key, entry);
        });
      });

      Array.from(techCounts.entries())
        .sort((a, b) => b[1].count - a[1].count || a[1].label.localeCompare(b[1].label))
        .forEach(([key, info]) => {
          const countLabel = typeof filterUi.resultsCount === 'function' ? filterUi.resultsCount(info.count) : `${info.count}`;
          items.push({
            group: ui.technologies || 'Technologies',
            label: `${ui.filterByPrefix || 'Filter ·'} ${info.label}`,
            action: 'filter-tech',
            techKey: key,
            techLabel: info.label,
            meta: countLabel,
            keywords: `${info.label} ${key} filter filtre tech stack`
          });
        });
    } else {
      const cards = Array.from(document.querySelectorAll('.project-card'));
      cards.forEach((card) => {
        const title = card.querySelector('.project-title')?.textContent?.trim();
        const link = card.querySelector('.project-link');
        if (!title || !link) return;
        items.push({
          group: ui.projects,
          label: title,
          href: link.getAttribute('href'),
          external: link.target === '_blank',
          universe: link.target === '_blank' ? null : card.getAttribute('data-project-id'),
          meta: link.target === '_blank' ? ui.githubMeta || 'GitHub ↗' : '→',
          keywords: title
        });
      });
    }

    items.push({
      group: ui.actions,
      label: ui.copyEmail || 'Copy email',
      action: 'copy-email',
      meta: CONTACT_EMAIL,
      keywords: 'email mail contact copy copier gmail'
    });

    const otherLang = locale === 'fr' ? 'en' : 'fr';
    const langLink = document.querySelector(`[data-set-lang="${otherLang}"]`);
    items.push({
      group: ui.actions,
      label: otherLang === 'fr' ? ui.langFr : ui.langEn,
      href: langLink ? langLink.getAttribute('href') : otherLang === 'fr' ? '/fr/' : '/en/',
      meta: otherLang.toUpperCase(),
      keywords: 'lang language langue fr en'
    });

    const cvHref =
      locale === 'fr'
        ? '/assets/cv/melih-cetinkaya-cv.pdf'
        : '/assets/cv/melih-cetinkaya-resume.pdf';
    items.push({
      group: ui.actions,
      label: ui.cv,
      href: cvHref,
      external: true,
      meta: 'PDF',
      keywords: 'cv resume pdf'
    });

    const powerOn = systemReducedMotion() || readOceanPowerPref();
    items.push({
      group: ui.actions,
      label: powerOn ? ui.oceanOff : ui.oceanOn,
      action: 'ocean-toggle',
      meta: 'Ocean',
      keywords: 'ocean océan battery performance power',
      disabled: systemReducedMotion()
    });

    const paused = isOceanPaused();
    items.push({
      group: ui.actions,
      label: paused ? ui.oceanResume : ui.oceanPause,
      action: 'ocean-pause',
      meta: 'Space',
      keywords: 'pause ocean océan space espace lecture',
      disabled: isOceanEffectivelyStill()
    });

    const feeding = !!window.__oceanEngine?.isFeedMode?.();
    items.push({
      group: ui.actions,
      label: feeding ? ui.feedModeOff || 'Disable feed mode' : ui.feedModeOn || 'Enable feed mode',
      action: 'ocean-feed-mode',
      meta: 'F',
      keywords: 'feed nourrir koi koï food lure leurre pond étang',
      disabled: isOceanEffectivelyStill() || paused
    });

    items.push({
      group: ui.actions,
      label: ui.openTerminal || 'Open mini-terminal',
      action: 'open-terminal',
      meta: '>_',
      keywords: 'terminal cli console shell bash command commande'
    });

    const themeNames = uiStrings().pondThemes || {};
    const activeTheme = readPondThemePref();
    Object.keys(POND_THEMES).forEach((id) => {
      items.push({
        group: ui.pondThemes || 'Pond ambiance',
        label: themeNames[id] || id,
        action: 'pond-theme',
        themeId: id,
        meta: activeTheme === id ? '✓' : 'Palette',
        keywords: `theme ambiance palette ocean pond étang ${id} ${themeNames[id] || ''}`
      });
    });

    return items;
  }

  previewOceanForActive() {
    if (document.body.dataset.universe || !window.__oceanEngine) return;
    if (isOceanEffectivelyStill() || isOceanPaused()) return;
    const active = this.filtered[this.activeIndex];
    const nextUniverse = active?.item?.universe || null;
    if (nextUniverse === this.previewedUniverse) return;
    this.previewedUniverse = nextUniverse;
    syncOceanAtmosphere({
      animate: true,
      preserveFishCount: true,
      fromPalette: window.__oceanCurrentPalette || readOceanPaletteFromCss(),
      toPalette: nextUniverse ? readOceanPaletteForUniverse(nextUniverse) : readOceanPaletteFromCss()
    });
  }

  revertOceanPreview() {
    if (!this.previewedUniverse) return;
    this.previewedUniverse = null;
    if (document.body.dataset.universe || !window.__oceanEngine) return;
    if (isOceanEffectivelyStill() || isOceanPaused()) return;
    syncOceanAtmosphere({
      animate: true,
      preserveFishCount: true,
      fromPalette: window.__oceanCurrentPalette || readOceanPaletteFromCss(),
      toPalette: readOceanPaletteFromCss()
    });
  }

  show() {
    if (!isDesktopKeyboardEnv()) return;
    const ui = this.ui();
    if (window.__quickPeek?.open) window.__quickPeek.close(true);
    this.items = this.collectItems();
    if (!window.__projectsCatalog) {
      getProjectsCatalog().then((data) => {
        if (data && this.open) {
          this.items = this.collectItems();
          this.renderList();
        }
      });
    }
    this.root.setAttribute('aria-label', ui.dialogLabel);
    this.input.placeholder = ui.placeholder;
    this.empty.textContent = ui.empty;
    this.foot.textContent = ui.footNav || '';
    this.input.value = '';
    this.activeIndex = 0;
    this.lastFocus = document.activeElement;
    this.open = true;
    this.root.hidden = false;
    document.body.classList.add('cmd-palette-open');
    this.renderList();
    requestAnimationFrame(() => this.input.focus());
  }

  close(skipRevert = false) {
    if (!this.open) return;
    this.open = false;
    this.root.hidden = true;
    document.body.classList.remove('cmd-palette-open');
    if (!skipRevert) this.revertOceanPreview();
    else this.previewedUniverse = null;
    if (this.lastFocus && typeof this.lastFocus.focus === 'function') {
      this.lastFocus.focus();
    }
    this.lastFocus = null;
  }

  renderList() {
    const q = this.input.value.trim();
    const ui = this.ui();
    const scored = [];
    this.items.forEach((item, idx) => {
      if (!q) {
        // Keep the initial list focused: show top 6 techs only when typing
        if (item.group === (ui.technologies || 'Technologies')) return;
        scored.push({ item, score: 0, indices: [], idx });
        return;
      }
      const labelHit = scoreFuzzyMatch(item.label, q);
      if (labelHit.match) {
        scored.push({ item, score: labelHit.score + 20, indices: labelHit.indices, idx });
        return;
      }
      const kwHit = scoreFuzzyMatch(`${item.keywords || ''} ${item.group}`, q);
      if (kwHit.match) {
        scored.push({ item, score: kwHit.score, indices: [], idx });
      }
    });
    if (q) {
      scored.sort((a, b) => b.score - a.score || a.idx - b.idx);
    }
    this.filtered = scored;
    this.list.innerHTML = '';
    this.empty.hidden = this.filtered.length > 0;
    if (this.activeIndex >= this.filtered.length) this.activeIndex = Math.max(0, this.filtered.length - 1);

    let lastGroup = '';
    this.filtered.forEach((entry, index) => {
      const { item, indices } = entry;
      if (item.group !== lastGroup) {
        lastGroup = item.group;
        const head = document.createElement('li');
        head.className = 'cmd-palette__group';
        head.textContent = item.group;
        head.setAttribute('role', 'presentation');
        this.list.appendChild(head);
      }
      const li = document.createElement('li');
      li.className = 'cmd-palette__item';
      li.setAttribute('role', 'option');
      li.id = `cmd-opt-${index}`;
      li.setAttribute('aria-selected', index === this.activeIndex ? 'true' : 'false');
      if (item.disabled) li.setAttribute('aria-disabled', 'true');
      if (index === this.activeIndex) li.classList.add('is-active');

      const labelSpan = document.createElement('span');
      labelSpan.className = 'cmd-palette__item-label';
      labelSpan.appendChild(buildHighlightedLabel(item.label, indices));
      li.appendChild(labelSpan);

      if (item.meta) {
        const metaSpan = document.createElement('span');
        metaSpan.className = 'cmd-palette__item-meta';
        metaSpan.textContent = item.meta;
        li.appendChild(metaSpan);
      }

      li.addEventListener('pointerenter', () => {
        if (this.activeIndex === index) return;
        this.activeIndex = index;
        this.syncActiveClasses();
        this.previewOceanForActive();
      });
      li.addEventListener('click', () => this.run(item));
      this.list.appendChild(li);
    });
    this.input.setAttribute('aria-activedescendant', this.filtered.length ? `cmd-opt-${this.activeIndex}` : '');
    this.scrollActiveIntoView();
    this.previewOceanForActive();
  }

  syncActiveClasses() {
    const items = this.list.querySelectorAll('.cmd-palette__item');
    items.forEach((el, idx) => {
      const active = idx === this.activeIndex;
      el.classList.toggle('is-active', active);
      el.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    this.input.setAttribute('aria-activedescendant', this.filtered.length ? `cmd-opt-${this.activeIndex}` : '');
  }

  scrollActiveIntoView() {
    const active = this.list.querySelector('.cmd-palette__item.is-active');
    if (!active) return;
    const listRect = this.list.getBoundingClientRect();
    const itemRect = active.getBoundingClientRect();
    if (itemRect.top < listRect.top) {
      this.list.scrollTop -= listRect.top - itemRect.top;
    } else if (itemRect.bottom > listRect.bottom) {
      this.list.scrollTop += itemRect.bottom - listRect.bottom;
    }
  }

  onInputKey(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!this.filtered.length) return;
      this.activeIndex = (this.activeIndex + 1) % this.filtered.length;
      this.syncActiveClasses();
      this.scrollActiveIntoView();
      this.previewOceanForActive();
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!this.filtered.length) return;
      this.activeIndex = (this.activeIndex - 1 + this.filtered.length) % this.filtered.length;
      this.syncActiveClasses();
      this.scrollActiveIntoView();
      this.previewOceanForActive();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      const entry = this.filtered[this.activeIndex];
      if (entry) this.run(entry.item);
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      this.input.focus();
    }
  }

  run(item) {
    if (item.disabled) return;
    if (item.action === 'ocean-toggle') {
      toggleOceanPowerSave();
      this.close();
      return;
    }
    if (item.action === 'ocean-pause') {
      toggleOceanPause();
      this.close();
      return;
    }
    if (item.action === 'ocean-feed-mode') {
      this.close();
      toggleOceanFeedMode();
      return;
    }
    if (item.action === 'open-terminal') {
      this.close();
      window.__miniTerminal?.show();
      return;
    }
    if (item.action === 'pond-theme' && item.themeId) {
      this.close(true);
      setPondTheme(item.themeId);
      return;
    }
    if (item.action === 'copy-email') {
      this.close();
      copyToClipboard(CONTACT_EMAIL).then((ok) => {
        if (ok) showToast((uiStrings().toast || {}).emailCopied || CONTACT_EMAIL);
      });
      return;
    }
    if (item.action === 'filter-tech' && item.techKey) {
      this.close();
      const toastUi = uiStrings().toast || {};
      if (window.__projectFilters) {
        window.__projectFilters.applyTechFromSearch(item.techKey, item.techLabel);
        const target = document.getElementById('projects');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        if (typeof toastUi.filterApplied === 'function') showToast(toastUi.filterApplied(item.techLabel));
      } else {
        const locale = currentLocale();
        softNavigateTo(`/${locale}/?tech=${encodeURIComponent(item.techKey)}#projects`);
      }
      return;
    }
    if (!item.href) return;
    const keepPreview = !item.external && !!item.universe;
    this.close(keepPreview);
    if (item.external) {
      if (!isSafeHttpsHref(item.href, { hosts: ['github.com'] })) return;
      window.open(item.href, '_blank', 'noopener,noreferrer');
      return;
    }
    softNavigateTo(item.href);
  }
}

function syncCopyrightYears() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('.copyright-year').forEach((el) => {
    el.textContent = year;
  });
}

/** Quiet Isparta rose mark: five overlapping circles, hairline, footer only. */
function ensureFooterRoseMark() {
  const inner = document.querySelector('.footer__inner');
  if (!inner || inner.querySelector('.footer__rose')) return;

  const mark = document.createElement('span');
  mark.className = 'footer__rose';
  mark.setAttribute('role', 'img');
  mark.setAttribute('aria-label', 'Isparta');
  mark.title = 'Isparta';

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 16 16');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');

  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('fill', 'none');
  g.setAttribute('stroke', 'currentColor');
  g.setAttribute('stroke-width', '0.85');
  g.setAttribute('stroke-linecap', 'round');

  const petalR = 2.35;
  const ring = 2.15;
  for (let i = 0; i < 5; i += 1) {
    const a = ((-90 + i * 72) * Math.PI) / 180;
    const petal = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    petal.setAttribute('cx', String(8 + ring * Math.cos(a)));
    petal.setAttribute('cy', String(8 + ring * Math.sin(a)));
    petal.setAttribute('r', String(petalR));
    g.appendChild(petal);
  }

  const core = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  core.setAttribute('cx', '8');
  core.setAttribute('cy', '8');
  core.setAttribute('r', '1.15');
  g.appendChild(core);

  svg.appendChild(g);
  mark.appendChild(svg);

  const children = Array.from(inner.children);
  if (children.length >= 2) {
    inner.insertBefore(mark, children[1]);
  } else {
    inner.appendChild(mark);
  }
}

class GallerySpotlight {
  constructor() {
    this.gallery = document.querySelector('.project-gallery');
    this.items = [];
    this.index = 0;
    this.open = false;
    this.lastFocus = null;
    const locale = document.documentElement.lang.startsWith('fr') ? 'fr' : 'en';
    this.ui = (I18N[locale] && I18N[locale].spotlight) || CONFIG.spotlight || {};
    this.onKeyDown = this.onKeyDown.bind(this);

    if (!this.gallery) return;

    this.items = Array.from(this.gallery.querySelectorAll('figure')).filter((figure) =>
      figure.querySelector('img')
    );
    if (this.items.length === 0) return;

    this.build();
    this.bindTriggers();
  }

  build() {
    this.root = document.createElement('div');
    this.root.className = 'spotlight';
    this.root.hidden = true;
    this.root.setAttribute('role', 'dialog');
    this.root.setAttribute('aria-modal', 'true');
    this.root.setAttribute('aria-label', this.ui.dialogLabel || 'Image preview');

    this.backdrop = document.createElement('button');
    this.backdrop.type = 'button';
    this.backdrop.className = 'spotlight__backdrop';
    this.backdrop.setAttribute('aria-label', this.ui.close || 'Close');

    this.panel = document.createElement('div');
    this.panel.className = 'spotlight__panel';

    this.img = document.createElement('img');
    this.img.className = 'spotlight__img';
    this.img.alt = '';

    this.caption = document.createElement('p');
    this.caption.className = 'spotlight__caption';

    this.counter = document.createElement('span');
    this.counter.className = 'spotlight__counter';
    this.counter.setAttribute('aria-live', 'polite');

    this.closeBtn = document.createElement('button');
    this.closeBtn.type = 'button';
    this.closeBtn.className = 'spotlight__close';
    this.closeBtn.setAttribute('aria-label', this.ui.close || 'Close');
    this.closeBtn.textContent = '✕';

    this.prevBtn = document.createElement('button');
    this.prevBtn.type = 'button';
    this.prevBtn.className = 'spotlight__nav spotlight__nav--prev';
    this.prevBtn.setAttribute('aria-label', this.ui.previous || 'Previous image');
    this.prevBtn.textContent = '‹';

    this.nextBtn = document.createElement('button');
    this.nextBtn.type = 'button';
    this.nextBtn.className = 'spotlight__nav spotlight__nav--next';
    this.nextBtn.setAttribute('aria-label', this.ui.next || 'Next image');
    this.nextBtn.textContent = '›';

    this.thumbs = document.createElement('div');
    this.thumbs.className = 'spotlight__thumbs';
    this.thumbs.setAttribute('aria-label', this.ui.dialogLabel || 'Gallery thumbnails');
    this.thumbBtns = this.items.map((fig, idx) => {
      const srcImg = fig.querySelector('img');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'spotlight__thumb';
      btn.setAttribute('aria-label', `${idx + 1} / ${this.items.length}`);
      if (srcImg) {
        const tImg = document.createElement('img');
        tImg.src = srcImg.currentSrc || srcImg.src;
        tImg.alt = '';
        tImg.loading = 'lazy';
        btn.appendChild(tImg);
      }
      btn.addEventListener('click', () => this.show(idx, idx > this.index ? 1 : -1));
      this.thumbs.appendChild(btn);
      return btn;
    });

    this.panel.append(this.img, this.caption);
    this.root.append(this.backdrop, this.counter, this.prevBtn, this.panel, this.nextBtn, this.closeBtn, this.thumbs);
    document.body.appendChild(this.root);

    this.backdrop.addEventListener('click', () => this.close());
    this.closeBtn.addEventListener('click', () => this.close());
    this.prevBtn.addEventListener('click', () => this.show(this.index - 1, -1));
    this.nextBtn.addEventListener('click', () => this.show(this.index + 1, 1));

    // Click image to toggle 1:1 native zoom
    this.img.addEventListener('click', () => {
      const zoomed = this.img.classList.toggle('is-zoomed');
      this.panel.classList.toggle('is-zoomed', zoomed);
    });

    // Touch swipe left/right on mobile
    let touchStartX = 0;
    let touchStartY = 0;
    this.panel.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    this.panel.addEventListener(
      'touchend',
      (e) => {
        if (this.img.classList.contains('is-zoomed') || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4 && this.items.length > 1) {
          this.show(dx < 0 ? this.index + 1 : this.index - 1, dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  bindTriggers() {
    this.items.forEach((figure, i) => {
      const img = figure.querySelector('img');
      if (!img) return;

      figure.classList.add('project-gallery__item');
      img.classList.add('project-gallery__img');
      img.setAttribute('tabindex', '0');
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', this.ui.open || 'Enlarge image');

      const openAt = () => this.show(i);
      img.addEventListener('click', openAt);
      img.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openAt();
        }
      });
    });
  }

  show(index, dir = 0) {
    if (!this.root || this.items.length === 0) return;

    const wasOpen = this.open;
    const nextIndex = (index + this.items.length) % this.items.length;
    const figure = this.items[nextIndex];
    const source = figure.querySelector('img');
    const caption = figure.querySelector('figcaption');
    if (!source) return;

    if (!this.open) {
      this.lastFocus = document.activeElement;
      this.open = true;
      this.root.hidden = false;
      document.body.classList.add('spotlight-open');
      document.addEventListener('keydown', this.onKeyDown);
      requestAnimationFrame(() => {
        this.root.classList.add('is-active');
        this.closeBtn.focus();
      });
    }

    this.index = nextIndex;
    this.img.classList.remove('is-zoomed');
    this.panel.classList.remove('is-zoomed');
    this.img.src = source.currentSrc || source.src;
    this.img.alt = source.alt || '';
    this.caption.textContent = caption ? caption.textContent.trim() : '';
    this.caption.hidden = !this.caption.textContent;

    if (wasOpen && dir !== 0 && !systemReducedMotion() && typeof this.img.animate === 'function') {
      this.img.animate(
        [
          { opacity: 0, transform: `translateX(${dir * 28}px)` },
          { opacity: 1, transform: 'translateX(0)' }
        ],
        { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    }

    const multi = this.items.length > 1;
    this.prevBtn.hidden = !multi;
    this.nextBtn.hidden = !multi;
    if (this.thumbs) {
      this.thumbs.hidden = !multi;
      this.thumbBtns?.forEach((btn, idx) => {
        const active = idx === nextIndex;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-current', active ? 'true' : 'false');
        if (active) btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
    }
    if (this.counter) {
      this.counter.hidden = !multi;
      const num = String(nextIndex + 1).padStart(2, '0');
      const tot = String(this.items.length).padStart(2, '0');
      this.counter.textContent = `${num} / ${tot}`;
    }
  }

  close() {
    if (!this.open || !this.root) return;
    this.open = false;
    this.img.classList.remove('is-zoomed');
    this.panel.classList.remove('is-zoomed');
    this.root.classList.remove('is-active');
    document.body.classList.remove('spotlight-open');
    document.removeEventListener('keydown', this.onKeyDown);

    const finish = () => {
      this.root.hidden = true;
      this.img.removeAttribute('src');
      if (this.lastFocus && typeof this.lastFocus.focus === 'function') {
        this.lastFocus.focus();
      }
      this.lastFocus = null;
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    window.setTimeout(finish, 420);
  }

  getFocusableElements() {
    if (!this.root) return [];
    const nodes = [this.closeBtn, this.prevBtn, this.nextBtn].filter(
      (el) => el && !el.hidden && !el.disabled
    );
    return nodes;
  }

  trapFocus(e) {
    const focusable = this.getFocusableElements();
    if (focusable.length === 0) {
      e.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (e.shiftKey) {
      if (active === first || !this.root.contains(active)) {
        e.preventDefault();
        last.focus();
      }
    } else if (active === last || !this.root.contains(active)) {
      e.preventDefault();
      first.focus();
    }
  }

  onKeyDown(e) {
    if (!this.open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      this.close();
      return;
    }
    if (e.key === 'Tab') {
      this.trapFocus(e);
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.show(this.index - 1, -1);
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.show(this.index + 1, 1);
    }
  }

  destroy() {
    document.removeEventListener('keydown', this.onKeyDown);
    document.body.classList.remove('spotlight-open');
    if (this.root) this.root.remove();
    this.root = null;
    this.items = [];
    this.open = false;
  }
}

class ProjectToc {
  constructor(signal) {
    this.root = null;
    this.observer = null;
    const body = document.querySelector('.project-body');
    if (!body) return;
    const headings = Array.from(
      body.querySelectorAll('.project-block > .wrap > h2, .project-block > .wrap--wide > h2')
    );
    if (headings.length < 2) return;

    const existing = body.querySelector('.project-toc');
    if (existing) existing.remove();

    const ui = uiStrings().projectToc || { label: 'On this page', toggle: 'Contents' };
    const nav = document.createElement('nav');
    nav.className = 'project-toc';
    nav.setAttribute('aria-label', ui.label);

    const list = document.createElement('ul');
    list.className = 'project-toc__list';
    list.id = 'project-toc-list';

    const links = [];
    headings.forEach((h2) => {
      const text = (h2.textContent || '').trim();
      if (!text) return;
      if (/^actions$/i.test(text)) return;
      const block = h2.closest('.project-block') || h2;
      let id = block.id || h2.id;
      if (!id) {
        id = text
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');
        id = id || `section-${links.length}`;
      }
      block.id = id;
      if (h2.id === id) h2.removeAttribute('id');
      const idx = links.length + 1;
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'project-toc__link';
      a.href = `#${id}`;

      const idxEl = document.createElement('span');
      idxEl.className = 'project-toc__idx';
      idxEl.setAttribute('aria-hidden', 'true');
      idxEl.textContent = String(idx).padStart(2, '0');

      const textEl = document.createElement('span');
      textEl.className = 'project-toc__text';
      textEl.textContent = text;

      a.append(idxEl, textEl);
      li.appendChild(a);
      list.appendChild(li);
      links.push({ a, id, text, el: block });
    });

    if (links.length < 2) return;

    const totalPad = String(links.length).padStart(2, '0');
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'project-toc__toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', list.id);

    const currentWrap = document.createElement('span');
    currentWrap.className = 'project-toc__current';

    const counterEl = document.createElement('span');
    counterEl.className = 'project-toc__counter';
    counterEl.textContent = `01/${totalPad}`;

    const sepEl = document.createElement('span');
    sepEl.className = 'project-toc__sep';
    sepEl.setAttribute('aria-hidden', 'true');
    sepEl.textContent = '·';

    const activeLabelEl = document.createElement('span');
    activeLabelEl.className = 'project-toc__active-label';
    activeLabelEl.textContent = links[0].text;

    currentWrap.append(counterEl, sepEl, activeLabelEl);

    const caretWrap = document.createElement('span');
    caretWrap.className = 'project-toc__caret';

    const caretText = document.createElement('span');
    caretText.textContent = ui.toggle || 'Contents';

    const chevron = document.createElement('span');
    chevron.className = 'project-toc__chevron';
    chevron.setAttribute('aria-hidden', 'true');
    chevron.textContent = '▾';

    caretWrap.append(caretText, chevron);
    toggle.append(currentWrap, caretWrap);

    nav.append(toggle, list);

    const progress = document.createElement('span');
    progress.className = 'project-toc__progress';
    progress.setAttribute('aria-hidden', 'true');
    nav.appendChild(progress);

    body.insertBefore(nav, body.firstChild);
    this.root = nav;

    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener(
      'click',
      () => {
        setOpen(!nav.classList.contains('is-open'));
      },
      { signal }
    );

    document.addEventListener(
      'click',
      (e) => {
        if (nav.classList.contains('is-open') && !nav.contains(e.target)) {
          setOpen(false);
        }
      },
      { signal }
    );

    document.addEventListener(
      'keydown',
      (e) => {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) {
          e.preventDefault();
          setOpen(false);
          toggle.focus();
        }
      },
      { signal }
    );

    let progressRaf = 0;
    const syncProgress = () => {
      progressRaf = 0;
      const rect = body.getBoundingClientRect();
      const total = Math.max(1, body.scrollHeight - window.innerHeight * 0.7);
      const passed = Math.max(0, -rect.top + window.innerHeight * 0.15);
      const ratio = Math.min(1, Math.max(0, passed / total));
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!progressRaf) progressRaf = requestAnimationFrame(syncProgress);
    };
    syncProgress();
    window.addEventListener('scroll', onScroll, { passive: true, signal });
    window.addEventListener(
      'resize',
      () => {
        onScroll();
        if (nav.classList.contains('is-open') && window.innerWidth > 672) setOpen(false);
      },
      { passive: true, signal }
    );

    const setCurrent = (id) => {
      let activeIdx = -1;
      links.forEach((item, idx) => {
        const active = item.id === id;
        if (active) {
          item.a.setAttribute('aria-current', 'true');
          activeIdx = idx;
        } else {
          item.a.removeAttribute('aria-current');
        }
      });
      if (activeIdx >= 0) {
        counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')}/${totalPad}`;
        activeLabelEl.textContent = links[activeIdx].text;
      }
    };

    links.forEach((item) => {
      item.a.addEventListener(
        'click',
        () => {
          setCurrent(item.id);
          setOpen(false);
        },
        { signal }
      );
    });

    if (links[0]?.id) {
      setCurrent(links[0].id);
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (!visible.length) return;
        const id = visible[0].target.id;
        if (id) setCurrent(id);
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0, 0.2, 0.5, 1] }
    );
    links.forEach(({ el }) => this.observer.observe(el));

    signal.addEventListener('abort', () => {
      if (progressRaf) cancelAnimationFrame(progressRaf);
      if (this.observer) this.observer.disconnect();
      this.observer = null;
      this.root?.remove();
      this.root = null;
    });
  }
}

class ArchDiagram {
  constructor(signal) {
    const sections = document.querySelectorAll('[data-arch-section]');
    sections.forEach((section) => this.bindSection(section, signal));
  }

  parseSvgNode(g) {
    const transform = g.getAttribute('transform') || '';
    const match = /translate\(\s*([-\d.]+)/.exec(transform);
    const x = match ? Number(match[1]) : 0;
    const layer = g.getAttribute('data-arch-node') || '';
    const techs = (g.getAttribute('data-arch-techs') || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const eyebrows = [];
    const titles = [];
    const items = [];
    g.querySelectorAll('text').forEach((t) => {
      const text = (t.textContent || '').trim();
      if (!text) return;
      const fill = (t.getAttribute('fill') || '').trim();
      if (fill.includes('--accent')) eyebrows.push(text);
      else if (fill.includes('--koi-shiro')) titles.push(text);
      else items.push(text);
    });

    const col = x < 260 ? 0 : x < 620 ? 1 : 2;
    return {
      col,
      layer,
      techs,
      eyebrow: eyebrows.join(' '),
      title: titles.join(' '),
      items
    };
  }

  bindSection(section, signal) {
    const diagram = section.querySelector('.arch-diagram');
    const svg = section.querySelector('.arch-svg');
    if (!diagram || !svg || !svg.querySelector('[data-arch-node]')) return;

    const existing = diagram.querySelector('.arch-bp, .arch-ascii-box');
    if (existing) existing.remove();

    const ui = uiStrings().archBlueprint || {};
    const legendMap = new Map();
    section.querySelectorAll('[data-arch-legend]').forEach((li) => {
      const id = li.getAttribute('data-arch-legend');
      if (id) legendMap.set(id, li.textContent.trim());
    });

    const rawNodes = Array.from(svg.querySelectorAll('[data-arch-node]')).map((g) => this.parseSvgNode(g));
    const colsData = [[], [], []];
    rawNodes.forEach((n) => colsData[n.col].push(n));

    const leftNodes = colsData[0];
    const coreNode = colsData[1][0];
    const rightNodes = colsData[2];
    if (!coreNode || !leftNodes.length || !rightNodes.length) return;

    const leftFlows = [];
    const rightFlows = [];
    svg.querySelectorAll('g').forEach((g) => {
      if (g.hasAttribute('data-arch-node')) return;
      const line = g.querySelector('line');
      const label = g.querySelector('text')?.textContent?.trim();
      if (!line || !label) return;
      const x1 = Number(line.getAttribute('x1') || 0);
      if (x1 < 420) leftFlows.push(label);
      else rightFlows.push(label);
    });

    const svgHref = diagram.querySelector('.arch-link')?.getAttribute('href') || '';

    // Build clean 2D Interactive Blueprint
    const bp = document.createElement('div');
    bp.className = 'arch-bp';
    bp.setAttribute('role', 'region');
    bp.setAttribute('aria-label', svg.getAttribute('aria-label') || 'Architecture');

    // Header bar with layer tabs (desktop) + compact label (mobile) + standalone SVG link
    const head = document.createElement('div');
    head.className = 'arch-bp__head';
    const mobileTitle = document.createElement('span');
    mobileTitle.className = 'arch-bp__mobile-head-title';
    mobileTitle.textContent = currentLocale() === 'fr' ? '01 → 03 · FLUX SYSTÈME' : '01 → 03 · SYSTEM FLOW';
    head.appendChild(mobileTitle);

    const layerMeta = [
      { col: 0, key: 'in', label: ui.layerIn || '01 · Clients & Edge' },
      { col: 1, key: 'core', label: ui.layerCore || '02 · Core Logic' },
      { col: 2, key: 'out', label: ui.layerOut || '03 · Data & Services' }
    ];
    const tabsWrap = document.createElement('div');
    tabsWrap.className = 'arch-bp__layers';
    const layerBtns = layerMeta.map((lm) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `arch-bp__layer-pill is-${lm.key}`;
      b.dataset.bpCol = String(lm.col);
      b.textContent = lm.label;
      tabsWrap.appendChild(b);
      return b;
    });
    head.appendChild(tabsWrap);

    if (svgHref) {
      const link = document.createElement('a');
      link.className = 'arch-bp__svg-link';
      link.href = svgHref;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = ui.openSvg || 'SVG ↗';
      head.appendChild(link);
    }

    // Stage with SVG connector layer + 3-column node grid
    const stage = document.createElement('div');
    stage.className = 'arch-bp__stage';

    const wiresSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    wiresSvg.classList.add('arch-bp__wires');
    wiresSvg.setAttribute('aria-hidden', 'true');

    const flowLayer = document.createElement('div');
    flowLayer.className = 'arch-bp__flow-labels';
    flowLayer.setAttribute('aria-hidden', 'true');

    const grid = document.createElement('div');
    grid.className = 'arch-bp__grid';

    const nodeRecords = [];

    const createNodeCard = (node, roleClass) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `arch-bp__node is-${roleClass}`;
      btn.setAttribute('aria-pressed', 'false');

      const top = document.createElement('div');
      top.className = 'arch-bp__node-top';
      const dot = document.createElement('span');
      dot.className = 'arch-bp__dot';
      dot.setAttribute('aria-hidden', 'true');
      const eye = document.createElement('span');
      eye.className = 'arch-bp__eyebrow';
      eye.textContent = node.eyebrow || '';
      top.append(dot, eye);

      const title = document.createElement('div');
      title.className = 'arch-bp__title';
      title.textContent = node.title;

      btn.append(top, title);

      if (node.items.length) {
        const list = document.createElement('ul');
        list.className = 'arch-bp__items';
        node.items.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          list.appendChild(li);
        });
        btn.appendChild(list);
      }

      const rec = { btn, node, roleClass };
      nodeRecords.push(rec);
      return rec;
    };

    const col0 = document.createElement('div');
    col0.className = 'arch-bp__col arch-bp__col--in';
    const leftRecs = leftNodes.map((n) => {
      const r = createNodeCard(n, 'in');
      col0.appendChild(r.btn);
      return r;
    });

    const col1 = document.createElement('div');
    col1.className = 'arch-bp__col arch-bp__col--core';
    const coreRec = createNodeCard(coreNode, 'core');
    col1.appendChild(coreRec.btn);

    const col2 = document.createElement('div');
    col2.className = 'arch-bp__col arch-bp__col--out';
    const rightRecs = rightNodes.map((n) => {
      const r = createNodeCard(n, 'out');
      col2.appendChild(r.btn);
      return r;
    });

    grid.append(col0, col1, col2);
    stage.append(wiresSvg, flowLayer, grid);

    // Connections definition
    const connections = [];
    leftRecs.forEach((lr, idx) => {
      connections.push({ from: lr, to: coreRec, label: leftFlows[idx] || '' });
    });
    rightRecs.forEach((rr, idx) => {
      connections.push({ from: coreRec, to: rr, label: rightFlows[idx] || '' });
    });

    const goFilter = (techs) => {
      if (!techs || !techs.length) return;
      const locale = currentLocale();
      softNavigateTo(`/${locale}/?tech=${encodeURIComponent(techs.join(','))}#projects`);
    };

    // Dedicated Mobile Vertical Pipeline (clean timeline rail + inline accordion details)
    const mobileWrap = document.createElement('div');
    mobileWrap.className = 'arch-bp__mobile';

    const buildMobileStage = (num, label, roleClass, items) => {
      const sec = document.createElement('div');
      sec.className = `arch-m__stage is-${roleClass}`;

      const stageHead = document.createElement('div');
      stageHead.className = 'arch-m__stage-head';
      stageHead.innerHTML = `<span class="arch-m__step">${num}</span><span class="arch-m__stage-label">${label.replace(/^\d+\s*·\s*/, '')}</span>`;
      sec.appendChild(stageHead);

      const cards = document.createElement('div');
      cards.className = 'arch-m__cards';

      items.forEach(({ node, flow, flowPos }) => {
        const card = document.createElement('details');
        card.className = `arch-m__card is-${roleClass}`;

        const summary = document.createElement('summary');
        summary.className = 'arch-m__summary';

        const mainCol = document.createElement('div');
        mainCol.className = 'arch-m__main';

        if (flow && flowPos === 'top') {
          const fl = document.createElement('span');
          fl.className = 'arch-m__flow';
          fl.textContent = `⇄ ${flow}`;
          mainCol.appendChild(fl);
        }

        const metaRow = document.createElement('div');
        metaRow.className = 'arch-m__eyebrow';
        metaRow.textContent = node.eyebrow || '';

        const titleEl = document.createElement('div');
        titleEl.className = 'arch-m__title';
        titleEl.textContent = node.title;

        mainCol.append(metaRow, titleEl);

        if (node.items.length) {
          const specs = document.createElement('div');
          specs.className = 'arch-m__specs';
          specs.textContent = node.items.join(' · ');
          mainCol.appendChild(specs);
        }

        if (flow && flowPos === 'bottom') {
          const fl = document.createElement('span');
          fl.className = 'arch-m__flow is-out';
          fl.textContent = `↳ ${flow}`;
          mainCol.appendChild(fl);
        }

        const chev = document.createElement('span');
        chev.className = 'arch-m__chev';
        chev.setAttribute('aria-hidden', 'true');
        chev.textContent = '+';

        summary.append(mainCol, chev);
        card.appendChild(summary);

        const body = document.createElement('div');
        body.className = 'arch-m__detail';
        const leg = legendMap.get(node.layer) || '';
        if (leg) {
          const p = document.createElement('p');
          p.className = 'arch-m__desc';
          p.textContent = leg;
          body.appendChild(p);
        }
        if (node.techs.length) {
          const tagsRow = document.createElement('div');
          tagsRow.className = 'arch-m__tags';
          node.techs.slice(0, 6).forEach((t) => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'arch-bp__tech-chip';
            chip.textContent = t;
            chip.addEventListener('click', () => goFilter([t]), { signal });
            tagsRow.appendChild(chip);
          });
          body.appendChild(tagsRow);
        }
        card.appendChild(body);
        cards.appendChild(card);
      });

      sec.appendChild(cards);
      return sec;
    };

    mobileWrap.append(
      buildMobileStage(
        '01',
        layerMeta[0].label,
        'in',
        leftNodes.map((n, i) => ({ node: n, flow: leftFlows[i] || '', flowPos: 'bottom' }))
      ),
      buildMobileStage('02', layerMeta[1].label, 'core', [{ node: coreNode, flow: '', flowPos: '' }]),
      buildMobileStage(
        '03',
        layerMeta[2].label,
        'out',
        rightNodes.map((n, i) => ({ node: n, flow: rightFlows[i] || '', flowPos: 'top' }))
      )
    );

    // Inspector panel (desktop)
    const inspector = document.createElement('div');
    inspector.className = 'arch-bp__inspector';
    inspector.setAttribute('aria-live', 'polite');

    const inspBody = document.createElement('div');
    inspBody.className = 'arch-bp__insp-body';
    const inspTitle = document.createElement('div');
    inspTitle.className = 'arch-bp__insp-title';
    const inspDesc = document.createElement('p');
    inspDesc.className = 'arch-bp__insp-desc';
    const inspTags = document.createElement('div');
    inspTags.className = 'arch-bp__insp-tags';
    inspBody.append(inspTitle, inspDesc, inspTags);

    const inspCta = document.createElement('button');
    inspCta.type = 'button';
    inspCta.className = 'arch-bp__insp-cta';
    inspCta.hidden = true;

    inspector.append(inspBody, inspCta);

    bp.append(head, stage, mobileWrap, inspector);
    diagram.insertBefore(bp, diagram.firstChild);
    diagram.classList.add('is-blueprint');

    let selectedRec = coreRec;
    let activeLayerCol = null;
    const wireEls = [];

    const drawWires = () => {
      wiresSvg.innerHTML = '';
      flowLayer.innerHTML = '';
      wireEls.length = 0;

      const stageRect = stage.getBoundingClientRect();
      if (stageRect.width < 10 || window.matchMedia('(max-width: 52em)').matches) return;

      wiresSvg.setAttribute('viewBox', `0 0 ${stageRect.width} ${stageRect.height}`);
      wiresSvg.setAttribute('width', String(stageRect.width));
      wiresSvg.setAttribute('height', String(stageRect.height));

      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      defs.innerHTML = `
        <marker id="bp-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 7 4 L 0 7 z" fill="currentColor" />
        </marker>
      `;
      wiresSvg.appendChild(defs);

      connections.forEach((conn) => {
        const r1 = conn.from.btn.getBoundingClientRect();
        const r2 = conn.to.btn.getBoundingClientRect();
        const x1 = r1.right - stageRect.left;
        const y1 = r1.top + r1.height / 2 - stageRect.top;
        const x2 = r2.left - stageRect.left;
        const y2 = r2.top + r2.height / 2 - stageRect.top;
        const dx = Math.max(24, (x2 - x1) * 0.48);
        const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.classList.add('arch-bp__wire');

        const basePath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        basePath.setAttribute('d', d);
        basePath.classList.add('arch-bp__wire-base');
        basePath.setAttribute('marker-end', 'url(#bp-arrow)');
        basePath.setAttribute('marker-start', 'url(#bp-arrow)');

        const flowPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        flowPath.setAttribute('d', d);
        flowPath.classList.add('arch-bp__wire-flow');

        g.append(basePath, flowPath);
        wiresSvg.appendChild(g);

        let badge = null;
        if (conn.label) {
          badge = document.createElement('span');
          badge.className = 'arch-bp__flow-badge';
          badge.textContent = conn.label;
          badge.style.left = `${(x1 + x2) / 2}px`;
          badge.style.top = `${(y1 + y2) / 2}px`;
          flowLayer.appendChild(badge);
        }

        wireEls.push({ conn, g, badge });
      });

      applyVisualState(selectedRec, activeLayerCol);
    };

    const renderInspector = (rec) => {
      if (!rec) return;
      const { node } = rec;
      inspTitle.innerHTML = '';
      const eyeSpan = document.createElement('span');
      eyeSpan.className = 'arch-bp__insp-eyebrow';
      eyeSpan.textContent = node.eyebrow || '';
      const nameStrong = document.createElement('strong');
      nameStrong.textContent = node.title;
      inspTitle.append(eyeSpan, nameStrong);

      const leg = legendMap.get(node.layer) || '';
      inspDesc.textContent = leg || (node.items.length ? node.items.join(' · ') : '');

      inspTags.innerHTML = '';
      node.techs.slice(0, 6).forEach((t) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'arch-bp__tech-chip';
        chip.textContent = t;
        chip.addEventListener('click', () => goFilter([t]), { signal });
        inspTags.appendChild(chip);
      });

      if (node.techs.length) {
        inspCta.textContent = ui.filterCta || 'Filter projects →';
        inspCta.hidden = false;
      } else {
        inspCta.hidden = true;
      }
    };

    const applyVisualState = (focusRec, layerCol = null) => {
      nodeRecords.forEach((rec) => {
        let isHot = false;
        let isConnected = false;
        let isDim = false;

        if (layerCol !== null) {
          isHot = rec.node.col === layerCol;
          isDim = !isHot;
        } else if (focusRec) {
          isHot = rec === focusRec;
          isConnected = connections.some(
            (c) => (c.from === focusRec && c.to === rec) || (c.to === focusRec && c.from === rec)
          );
          isDim = !isHot && !isConnected;
        }

        rec.btn.classList.toggle('is-hot', isHot);
        rec.btn.classList.toggle('is-connected', isConnected);
        rec.btn.classList.toggle('is-dim', isDim);
        rec.btn.setAttribute('aria-pressed', isHot ? 'true' : 'false');
      });

      wireEls.forEach(({ conn, g, badge }) => {
        let active = false;
        let dim = false;
        if (layerCol !== null) {
          active = conn.from.node.col === layerCol || conn.to.node.col === layerCol;
          dim = !active;
        } else if (focusRec) {
          active = conn.from === focusRec || conn.to === focusRec;
          dim = !active;
        }
        g.classList.toggle('is-hot', active);
        g.classList.toggle('is-dim', dim);
        if (badge) {
          badge.classList.toggle('is-hot', active);
          badge.classList.toggle('is-dim', dim);
        }
      });

      layerBtns.forEach((b) => {
        const c = Number(b.dataset.bpCol);
        const active = layerCol !== null ? c === layerCol : focusRec?.node.col === c;
        b.classList.toggle('is-active', active);
      });
    };

    inspCta.addEventListener(
      'click',
      () => {
        if (selectedRec?.node?.techs?.length) goFilter(selectedRec.node.techs);
      },
      { signal }
    );

    layerBtns.forEach((b) => {
      b.addEventListener(
        'click',
        () => {
          const col = Number(b.dataset.bpCol);
          if (activeLayerCol === col) {
            activeLayerCol = null;
            applyVisualState(selectedRec, null);
            renderInspector(selectedRec);
          } else {
            activeLayerCol = col;
            const firstInCol = nodeRecords.find((r) => r.node.col === col) || selectedRec;
            selectedRec = firstInCol;
            applyVisualState(null, col);
            renderInspector(firstInCol);
          }
        },
        { signal }
      );
    });

    nodeRecords.forEach((rec) => {
      rec.btn.addEventListener(
        'pointerenter',
        (e) => {
          if (e.pointerType === 'touch') return;
          activeLayerCol = null;
          applyVisualState(rec, null);
          renderInspector(rec);
        },
        { signal }
      );
      rec.btn.addEventListener(
        'pointerleave',
        (e) => {
          if (e.pointerType === 'touch') return;
          applyVisualState(selectedRec, activeLayerCol);
          renderInspector(selectedRec);
        },
        { signal }
      );
      rec.btn.addEventListener(
        'click',
        () => {
          activeLayerCol = null;
          selectedRec = rec;
          applyVisualState(rec, null);
          renderInspector(rec);
        },
        { signal }
      );
    });

    renderInspector(coreRec);
    applyVisualState(coreRec, null);

    let rafId = 0;
    const scheduleDraw = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        drawWires();
      });
    };

    const ro = new ResizeObserver(scheduleDraw);
    ro.observe(stage);
    window.addEventListener('resize', scheduleDraw, { signal });
    scheduleDraw();

    signal.addEventListener('abort', () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      bp.remove();
      diagram.classList.remove('is-blueprint');
    });
  }
}

class ProjectFeatures {
  constructor(signal) {
    const blocks = document.querySelectorAll('.project-body .project-block');
    if (!blocks.length) return;

    const figures = Array.from(document.querySelectorAll('.project-gallery figure')).filter((f) =>
      f.querySelector('img')
    );
    const figTokens = figures.map((fig, idx) => {
      const cap = fig.querySelector('figcaption')?.textContent || '';
      const src = fig.querySelector('img')?.getAttribute('src') || '';
      const file = src.split('/').pop()?.replace(/\.\w+$/, '') || '';
      return { idx, hay: this.normalize(`${cap} ${file}`) };
    });
    const usedFigs = new Set();
    const ui = uiStrings().projectPager || {};
    const shotLabel = ui.shot || 'Shot ↗';

    blocks.forEach((block) => {
      const h2 = block.querySelector('h2');
      const ul = block.querySelector('ul');
      if (!h2 || !ul || ul.classList.contains('project-features')) return;
      if (!/^(fonctionnalit[eé]s|features)$/i.test((h2.textContent || '').trim())) return;

      const items = Array.from(ul.children).filter((li) => li.tagName === 'LI' && li.querySelector('strong'));
      if (!items.length) return;

      ul.classList.add('project-features');
      items.forEach((li, i) => {
        const strong = li.querySelector('strong');
        const title = strong.textContent.trim();
        const clone = li.cloneNode(true);
        clone.querySelector('strong')?.remove();
        const desc = clone.textContent.replace(/^[\s·:\-–—]+/, '').trim();

        li.textContent = '';
        const idxEl = document.createElement('span');
        idxEl.className = 'project-features__idx';
        idxEl.textContent = String(i + 1).padStart(2, '0');

        const titleEl = document.createElement('span');
        titleEl.className = 'project-features__title';
        titleEl.textContent = title;

        const descEl = document.createElement('span');
        descEl.className = 'project-features__desc';
        descEl.textContent = desc;

        li.append(idxEl, titleEl, descEl);

        const matchIdx = this.findMatchingFigure(title, figTokens, usedFigs);
        if (matchIdx >= 0 && window.__gallerySpotlight) {
          usedFigs.add(matchIdx);
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'project-features__shot';
          btn.textContent = shotLabel;
          btn.setAttribute('aria-label', `${shotLabel.replace('↗', '').trim()} — ${title}`);
          btn.addEventListener(
            'click',
            () => {
              if (window.__gallerySpotlight) window.__gallerySpotlight.show(matchIdx);
            },
            { signal }
          );
          li.appendChild(btn);
        }
      });
    });
  }

  normalize(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  findMatchingFigure(title, figTokens, usedFigs) {
    if (!figTokens.length) return -1;
    const stop = new Set(['les', 'des', 'une', 'pour', 'avec', 'dans', 'the', 'and', 'for', 'with', 'spa', 'app', 'web']);
    const shortAllow = new Set(['ia', 'ai', 'api', 'sql', 'mcd', 'mld', 'bi', 'ui', 'otp', '2fa', 'jwt']);
    const tokens = this.normalize(title)
      .split(' ')
      .filter((t) => (t.length >= 4 || shortAllow.has(t)) && !stop.has(t));
    if (!tokens.length) return -1;

    let bestIdx = -1;
    let bestScore = 0;
    figTokens.forEach(({ idx, hay }) => {
      if (usedFigs.has(idx)) return;
      const words = hay.split(' ');
      let score = 0;
      tokens.forEach((tok) => {
        if (words.includes(tok)) score += 2;
        else if (tok.length >= 4 && hay.includes(tok)) score += 1;
      });
      if (score > bestScore) {
        bestScore = score;
        bestIdx = idx;
      }
    });
    return bestScore >= 2 ? bestIdx : -1;
  }
}

class ProjectDiscussAction {
  constructor(signal) {
    const body = document.querySelector('.project-body');
    if (!body) return;
    this.mount(body, signal);
  }

  async mount(body, signal) {
    const catalog = await getProjectsCatalog();
    if (signal.aborted || !catalog?.projects?.length) return;

    const actions =
      document.querySelector('.proj-os-meta .hero__actions') ||
      body.querySelector('.project-actions');
    if (!actions || actions.querySelector('[data-discuss-project]')) return;

    const locale = currentLocale();
    const ui = uiStrings().projectPager || {};
    const curPath = normalizePathname(location.pathname);

    const current = catalog.projects.find(
      (p) => !p.githubOnly && p.detailPaths && p.detailPaths[locale] && normalizePathname(p.detailPaths[locale]) === curPath
    );
    if (!current) return;

    const discuss = document.createElement('a');
    discuss.className = 'btn';
    discuss.setAttribute('data-discuss-project', '');
    discuss.href = `/${locale}/?project=${encodeURIComponent(current.id)}#contact`;
    discuss.textContent = ui.discuss || 'Discuss this project';
    actions.appendChild(discuss);
  }
}

class OceanInteractHotkeys {
  constructor(signal) {
    const onKoiInspect = (e) => {
      const info = e?.detail;
      if (!info) return;
      const varieties = uiStrings().koiVarieties || {};
      const toastUi = uiStrings().toast || {};
      const variety = varieties[info.kind] || info.kind;
      const depthPct = Math.round(Math.max(0, Math.min(1, info.depth || 0.5)) * 100);
      const msg =
        typeof toastUi.koiInspect === 'function'
          ? toastUi.koiInspect(variety, depthPct, info.eaten || 0)
          : variety;
      showToast(msg);
    };

    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target;
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [contenteditable="true"], .cmd-palette, .mini-term, .quick-peek, .spotlight')
      ) {
        return;
      }
      if (e.key === 'f' || e.key === 'F') {
        if (isOceanEffectivelyStill() || isOceanPaused()) return;
        e.preventDefault();
        toggleOceanFeedMode();
      } else if (e.key === 'Escape' && window.__oceanEngine?.isFeedMode?.()) {
        toggleOceanFeedMode();
      }
    };

    const onTouchFeed = () => {
      const toastUi = uiStrings().toast || {};
      showToast(toastUi.foodScattered || 'Golden pellets scattered');
    };

    window.addEventListener('ocean:koi-inspect', onKoiInspect, { signal });
    window.addEventListener('ocean:touch-feed', onTouchFeed, { signal });
    document.addEventListener('keydown', onKeyDown, { signal });
  }
}

class PondThemeCycle {
  constructor(signal) {
    const panel = document.querySelector('[data-nav-panel]');
    if (!panel) return;
    let btn = panel.querySelector('[data-pond-theme-cycle]');
    if (!btn) {
      btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'header__panel-theme';
      btn.setAttribute('data-pond-theme-cycle', '');
      const dot = document.createElement('span');
      dot.className = 'header__panel-theme-dot';
      dot.setAttribute('aria-hidden', 'true');
      const text = document.createElement('span');
      text.className = 'header__panel-theme-label';
      btn.append(dot, text);
      const langList = panel.querySelector('.header__lang');
      if (langList) panel.insertBefore(btn, langList);
      else panel.appendChild(btn);
    }
    syncPondThemeButtons();
    btn.addEventListener(
      'click',
      () => {
        cyclePondTheme();
      },
      { signal }
    );
  }
}

class AsciiScramble {
  constructor(signal) {
    if (systemReducedMotion()) return;
    if (typeof window.matchMedia === 'function' && !window.matchMedia('(hover: hover)').matches) return;

    const GLYPHS = ':;t%SX#@~·';
    const selector = [
      '.hero__brand',
      '.hero__title',
      '.hero__actions .btn',
      '.section__title',
      '.project-kicker',
      '.header__brand',
      '.header__cmd-trigger',
      '.header__term-trigger'
    ].join(', ');

    const targets = Array.from(document.querySelectorAll(selector)).filter((el) => {
      if (el.children.length > 0) return false;
      const text = el.textContent?.trim();
      return !!text && text.length >= 2 && text.length <= 48;
    });

    const active = new Map();

    const restore = (el) => {
      const state = active.get(el);
      if (!state) return;
      cancelAnimationFrame(state.raf);
      el.textContent = state.original;
      active.delete(el);
    };

    const run = (el) => {
      const existing = active.get(el);
      const original = existing ? existing.original : el.textContent;
      if (!original) return;
      if (existing) cancelAnimationFrame(existing.raf);

      const len = original.length;
      const duration = Math.min(340, Math.max(180, len * 16));
      const start = performance.now();

      const state = { original, raf: 0 };
      const tick = (now) => {
        if (signal.aborted) {
          el.textContent = original;
          active.delete(el);
          return;
        }
        const progress = Math.min(1, (now - start) / duration);
        const revealed = Math.floor(progress * len);
        let out = '';
        for (let i = 0; i < len; i++) {
          const ch = original[i];
          if (i < revealed || /\s/.test(ch)) {
            out += ch;
          } else {
            out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
          }
        }
        el.textContent = out;
        if (progress < 1) {
          state.raf = requestAnimationFrame(tick);
        } else {
          el.textContent = original;
          active.delete(el);
        }
      };

      active.set(el, state);
      state.raf = requestAnimationFrame(tick);
    };

    targets.forEach((el) => {
      el.addEventListener('pointerenter', () => run(el), { signal });
      el.addEventListener('pointerleave', () => restore(el), { signal });
    });

    signal.addEventListener('abort', () => {
      active.forEach((state, el) => {
        cancelAnimationFrame(state.raf);
        el.textContent = state.original;
      });
      active.clear();
    });
  }
}

class ProjectBuoyancy {
  constructor(signal) {
    if (systemReducedMotion()) return;
    const list = document.querySelector('.projects-list');
    if (!list) return;

    const weights = [0.72, 1.26, 0.96];
    let lastY = window.scrollY;
    let lag = 0;
    let raf = 0;

    const resetAll = () => {
      list.querySelectorAll('.project-card').forEach((card) => {
        card.style.removeProperty('--buoy-y');
      });
    };

    const tick = () => {
      if (isOceanEffectivelyStill() || isOceanPaused()) {
        lag = 0;
        raf = 0;
        resetAll();
        return;
      }

      lag *= 0.9;
      if (Math.abs(lag) < 0.08) {
        lag = 0;
        raf = 0;
        resetAll();
        return;
      }

      const vh = window.innerHeight || 800;
      const compact = window.matchMedia('(max-width: 40em)').matches;
      const cards = list.querySelectorAll('.project-card:not(.filtered-out)');
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) return;
        const w = compact ? 0.65 : weights[idx % weights.length];
        const y = Math.max(-15, Math.min(15, lag * w));
        card.style.setProperty('--buoy-y', `${y.toFixed(2)}px`);
      });

      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (isOceanEffectivelyStill() || isOceanPaused()) return;
      if (Math.abs(delta) > 420 || Math.abs(delta) < 0.5) return;
      const compact = window.matchMedia('(max-width: 40em)').matches;
      const maxLag = compact ? 6 : 13;
      lag = Math.max(-maxLag, Math.min(maxLag, lag - delta * 0.14));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true, signal });

    signal.addEventListener('abort', () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      resetAll();
    });
  }
}

class TerminalTrigger {
  constructor(signal) {
    this.mount();
    const ui = uiStrings().terminal || {};
    const label = ui.triggerLabel || 'Mini-terminal';

    const btn = document.querySelector('[data-term-trigger]');
    if (btn) {
      const termKey = currentLocale() === 'fr' ? '²' : '`';
      btn.textContent = '>_';
      btn.title = `${label} (${termKey})`;
      btn.setAttribute('aria-label', `${label} (${termKey})`);
      btn.addEventListener(
        'click',
        () => {
          if (!isDesktopKeyboardEnv()) return;
          window.__miniTerminal?.toggle();
        },
        { signal }
      );
    }
  }

  mount() {
    const content = document.querySelector('.header__content');
    if (content && !content.querySelector('[data-term-trigger]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'header__term-trigger';
      btn.setAttribute('data-term-trigger', '');
      const cmdBtn = content.querySelector('[data-cmd-trigger]');
      const powerBtn = content.querySelector('[data-ocean-power]');
      const lang = content.querySelector('.header__lang');
      if (cmdBtn && cmdBtn.nextSibling) content.insertBefore(btn, cmdBtn.nextSibling);
      else if (powerBtn) content.insertBefore(btn, powerBtn);
      else if (lang) content.insertBefore(btn, lang);
      else content.appendChild(btn);
    }
  }
}

class MiniTerminal {
  constructor() {
    if (window.__miniTerminal) return;
    window.__miniTerminal = this;
    this.open = false;
    this.history = [];
    this.histIdx = -1;
    this.lastFocus = null;
    this.commands = ['help', 'whoami', 'projects', 'open', 'stack', 'cv', 'contact', 'feed', 'theme', 'pause', 'clear', 'exit'];
    this.buildDom();
    this.bindEvents();
  }

  ui() {
    return uiStrings().terminal || {};
  }

  buildDom() {
    const root = document.createElement('div');
    root.className = 'mini-term';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'false');
    root.innerHTML = `
      <div class="mini-term__head">
        <span class="mini-term__title">&gt;_ melih@pond</span>
        <div class="mini-term__head-actions">
          <span class="mini-term__hint">Tab · ↑↓ · Esc</span>
          <button type="button" class="mini-term__close" data-term-close aria-label="Close">×</button>
        </div>
      </div>
      <div class="mini-term__log" data-term-log role="log" aria-live="polite"></div>
      <form class="mini-term__form" data-term-form autocomplete="off">
        <span class="mini-term__prompt" aria-hidden="true">melih@pond:~$</span>
        <input class="mini-term__input" type="text" spellcheck="false" autocapitalize="off" autocomplete="off" data-term-input />
      </form>
    `;
    document.body.appendChild(root);
    this.root = root;
    this.log = root.querySelector('[data-term-log]');
    this.form = root.querySelector('[data-term-form]');
    this.input = root.querySelector('[data-term-input]');
    this.closeBtn = root.querySelector('[data-term-close]');
  }

  bindEvents() {
    this.closeBtn.addEventListener('click', () => this.close());
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = this.input.value.trim();
      this.input.value = '';
      if (!raw) return;
      this.history.push(raw);
      this.histIdx = this.history.length;
      this.printLine(`melih@pond:~$ ${raw}`, 'is-cmd');
      this.execute(raw);
    });

    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.close();
        return;
      }
      if (e.key === 'ArrowUp') {
        if (!this.history.length) return;
        e.preventDefault();
        this.histIdx = Math.max(0, this.histIdx - 1);
        this.input.value = this.history[this.histIdx] || '';
        return;
      }
      if (e.key === 'ArrowDown') {
        if (!this.history.length) return;
        e.preventDefault();
        this.histIdx = Math.min(this.history.length, this.histIdx + 1);
        this.input.value = this.history[this.histIdx] || '';
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        this.autocomplete();
      }
    });

    this.log.addEventListener('click', (e) => {
      const link = e.target instanceof Element ? e.target.closest('a[data-term-href]') : null;
      if (!link) return;
      e.preventDefault();
      const href = link.getAttribute('data-term-href');
      const external = link.getAttribute('data-term-external') === '1';
      if (!href) return;
      if (external) {
        if (isSafeHttpsHref(href, { hosts: ['github.com', 'www.linkedin.com', 'linkedin.com'] })) {
          window.open(href, '_blank', 'noopener,noreferrer');
        }
      } else if (isSafeSameOriginHref(href)) {
        this.close();
        softNavigateTo(href);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const isBackquote = e.code === 'Backquote' || e.key === '`' || e.key === '²';
      if (isBackquote) {
        if (!isDesktopKeyboardEnv()) return;
        const target = e.target;
        const inOtherInput =
          target instanceof Element &&
          target !== this.input &&
          target.closest('input, textarea, select, [contenteditable="true"], .cmd-palette');
        if (inOtherInput) return;
        e.preventDefault();
        this.toggle();
      }
    });

    window.addEventListener('resize', () => {
      if (this.open && !isDesktopKeyboardEnv()) this.close();
    }, { passive: true });
  }

  autocomplete() {
    const val = this.input.value;
    const parts = val.trimStart().split(/\s+/);
    if (parts.length <= 1) {
      const prefix = (parts[0] || '').toLowerCase();
      const match = this.commands.find((c) => c.startsWith(prefix));
      if (match) this.input.value = match + (['open', 'theme', 'stack'].includes(match) ? ' ' : '');
      return;
    }
    const cmd = parts[0].toLowerCase();
    const arg = (parts[1] || '').toLowerCase();
    if (cmd === 'theme') {
      const match = Object.keys(POND_THEMES).find((t) => t.startsWith(arg));
      if (match) this.input.value = `theme ${match}`;
    } else if (cmd === 'open' && window.__projectsCatalog?.projects) {
      const match = window.__projectsCatalog.projects.find((p) => p.id.toLowerCase().startsWith(arg));
      if (match) this.input.value = `open ${match.id}`;
    }
  }

  printLine(text, cls = '') {
    const div = document.createElement('div');
    div.className = `mini-term__line${cls ? ` ${cls}` : ''}`;
    div.textContent = text;
    this.log.appendChild(div);
    this.log.scrollTop = this.log.scrollHeight;
  }

  printRow(left, right, href = null, external = false) {
    const div = document.createElement('div');
    div.className = 'mini-term__row';
    if (href) {
      const a = document.createElement('a');
      a.className = 'mini-term__link';
      a.href = href;
      a.setAttribute('data-term-href', href);
      if (external) a.setAttribute('data-term-external', '1');
      a.textContent = left;
      div.appendChild(a);
    } else {
      const k = document.createElement('span');
      k.className = 'mini-term__key';
      k.textContent = left;
      div.appendChild(k);
    }
    if (right) {
      const v = document.createElement('span');
      v.className = 'mini-term__val';
      v.textContent = right;
      div.appendChild(v);
    }
    this.log.appendChild(div);
    this.log.scrollTop = this.log.scrollHeight;
  }

  async execute(raw) {
    const ui = this.ui();
    const locale = currentLocale();
    const parts = raw.trim().split(/\s+/);
    const cmd = (parts[0] || '').toLowerCase();
    const arg = parts.slice(1).join(' ').trim();

    if (cmd === 'help' || cmd === '?') {
      this.printLine(ui.helpTitle || 'Available commands:', 'is-accent');
      (ui.helpLines || []).forEach(([k, v]) => this.printRow(k, v));
      return;
    }

    if (cmd === 'clear' || cmd === 'cls') {
      this.log.innerHTML = '';
      return;
    }

    if (cmd === 'exit' || cmd === 'quit' || cmd === 'q') {
      this.close();
      return;
    }

    if (cmd === 'whoami' || cmd === 'about') {
      (ui.whoamiLines || []).forEach((line, idx) => this.printLine(line, idx === 0 ? 'is-accent' : ''));
      return;
    }

    if (cmd === 'cv' || cmd === 'resume') {
      const href = locale === 'fr' ? '/assets/cv/melih-cetinkaya-cv.pdf' : '/assets/cv/melih-cetinkaya-resume.pdf';
      this.printLine(ui.cvOpening || 'Opening CV…', 'is-accent');
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }

    if (cmd === 'contact' || cmd === 'email') {
      copyToClipboard(CONTACT_EMAIL);
      this.printLine(ui.contactLine || CONTACT_EMAIL, 'is-accent');
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        softNavigateTo(`/${locale}/#contact`);
      }
      return;
    }

    if (cmd === 'feed' || cmd === 'koi') {
      if (window.__oceanEngine?.scatterFood) {
        window.__oceanEngine.scatterFood(undefined, undefined, 6);
        this.printLine(ui.feedDone || 'Scattered golden pellets.', 'is-gold');
      }
      return;
    }

    if (cmd === 'pause') {
      toggleOceanPause();
      const paused = isOceanPaused();
      this.printLine(paused ? (uiStrings().toast?.oceanPaused || 'Paused') : (uiStrings().toast?.oceanResumed || 'Resumed'), 'is-accent');
      return;
    }

    if (cmd === 'theme' || cmd === 'ambiance') {
      const id = arg.toLowerCase();
      const names = uiStrings().pondThemes || {};
      if (!id || !Object.prototype.hasOwnProperty.call(POND_THEMES, id)) {
        const cur = readPondThemePref();
        this.printLine(ui.themeUsage || 'Themes: ink, momiji, dawn, mist', 'is-muted');
        Object.keys(POND_THEMES).forEach((k) => {
          this.printRow(k, `${names[k] || k}${k === cur ? ' ✓' : ''}`);
        });
        return;
      }
      setPondTheme(id);
      this.printLine(`✓ ${names[id] || id}`, 'is-gold');
      return;
    }

    if (cmd === 'projects' || cmd === 'ls') {
      const catalog = await getProjectsCatalog();
      const list = catalog?.projects || [];
      list.slice(0, 12).forEach((p) => {
        const title = (p.titles && p.titles[locale]) || p.id;
        const href = p.githubOnly ? p.githubUrl : p.detailPaths && p.detailPaths[locale];
        const stack = (p.technologies || []).slice(0, 3).join(' · ');
        this.printRow(p.id, `${title}${stack ? ` — ${stack}` : ''}`, href, !!p.githubOnly);
      });
      return;
    }

    if (cmd === 'open') {
      if (!arg) {
        this.printLine('Usage: open <project-id>', 'is-muted');
        return;
      }
      const catalog = await getProjectsCatalog();
      const q = arg.toLowerCase();
      const match = (catalog?.projects || []).find(
        (p) => p.id.toLowerCase() === q || p.id.toLowerCase().includes(q) || ((p.titles?.[locale] || '').toLowerCase().includes(q))
      );
      if (!match) {
        this.printLine(typeof ui.projectNotFound === 'function' ? ui.projectNotFound(arg) : `Not found: ${arg}`, 'is-muted');
        return;
      }
      const title = match.titles?.[locale] || match.id;
      const href = match.githubOnly ? match.githubUrl : match.detailPaths?.[locale];
      this.printLine(typeof ui.openingProject === 'function' ? ui.openingProject(title) : title, 'is-accent');
      if (match.githubOnly) {
        if (isSafeHttpsHref(href, { hosts: ['github.com'] })) window.open(href, '_blank', 'noopener,noreferrer');
      } else if (href && isSafeSameOriginHref(href)) {
        this.close();
        softNavigateTo(href);
      }
      return;
    }

    if (cmd === 'stack' || cmd === 'skills') {
      if (arg) {
        const key = normalizeFilterKey(arg);
        if (window.__projectFilters) {
          window.__projectFilters.applyTechFromSearch(key, arg);
          const target = document.getElementById('projects');
          if (target) target.scrollIntoView({ behavior: 'smooth' });
          if (window.__oceanEngine?.ripple) window.__oceanEngine.ripple();
          this.printLine(typeof ui.filteringTech === 'function' ? ui.filteringTech(arg) : `Filter: ${arg}`, 'is-accent');
        } else {
          this.close();
          softNavigateTo(`/${locale}/?tech=${encodeURIComponent(key)}#projects`);
        }
        return;
      }
      this.printRow('Backend', 'C# / .NET · Python / FastAPI · PHP / Laravel · Node.js');
      this.printRow('Frontend', 'TypeScript · Vue.js · React / Next.js · Tailwind');
      this.printRow('Mobile', 'Kotlin / Jetpack Compose · Swift · Flutter');
      this.printRow('Infra & Data', 'PostgreSQL · Docker · Kubernetes · Git · CI/CD');
      return;
    }

    this.printLine(typeof ui.unknown === 'function' ? ui.unknown(cmd) : `Unknown: ${cmd}`, 'is-muted');
  }

  toggle() {
    if (!isDesktopKeyboardEnv()) return;
    if (this.open) this.close();
    else this.show();
  }

  show() {
    if (this.open || !isDesktopKeyboardEnv()) return;
    const ui = this.ui();
    if (window.__commandPalette?.open) window.__commandPalette.close();
    if (window.__quickPeek?.open) window.__quickPeek.close(true);
    this.root.setAttribute('aria-label', ui.dialogLabel || 'Mini-terminal');
    this.input.placeholder = ui.placeholder || 'help, whoami, projects, feed, theme…';
    if (!this.log.childElementCount) {
      this.printLine(ui.welcome || 'Type "help" for commands.', 'is-muted');
    }
    this.lastFocus = document.activeElement;
    this.open = true;
    this.root.hidden = false;
    document.body.classList.add('mini-term-open');
    requestAnimationFrame(() => this.input.focus());
  }

  close() {
    if (!this.open) return;
    this.open = false;
    this.root.hidden = true;
    document.body.classList.remove('mini-term-open');
    if (this.lastFocus && typeof this.lastFocus.focus === 'function') {
      this.lastFocus.focus();
    }
    this.lastFocus = null;
  }
}

function readThreeScenesPalette() {
  const pal = window.__oceanCurrentPalette || readOceanPaletteFromCss();
  return {
    accent: pal.accents?.[0] || '#dc382a',
    cream: pal.accents?.[1] || '#f0ece4',
    gold: pal.accents?.[2] || '#d4a84b'
  };
}

let threeScenesPromise = null;
function collectThreeScenesGlobals() {
  if (typeof window.ArchDiagram3D !== 'function') return null;
  return {
    ArchDiagram3D: window.ArchDiagram3D
  };
}

function loadThreeScenesBundle() {
  const existing = collectThreeScenesGlobals();
  if (existing) return Promise.resolve(existing);
  if (threeScenesPromise) return threeScenesPromise;
  threeScenesPromise = new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = '/assets/js/three-scenes.min.js';
    s.async = true;
    s.onload = () => resolve(collectThreeScenesGlobals());
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
  return threeScenesPromise;
}

class KoiOsDesktop {
  constructor(signal) {
    this.signal = signal;
    this.site = document.querySelector('.site--os');
    if (!this.site) {
      window.__koiOs = null;
      return;
    }
    window.__koiOs = this;
    this.zCounter = 30;
    this.windows = new Map();
    this.activeWindowId = null;

    document.querySelectorAll('[data-os-window]').forEach((win) => {
      const id = win.getAttribute('data-os-window');
      if (id) this.windows.set(id, win);
    });

    this.initWindowManager();
    this.initSpatialParallax();
    this.initSurfaceActions();
    this.initDockPrompt();
    this.initDispatchPresets();
    this.initLedgerDivider();
    this.hydrateFromLocation();

    this.signal.addEventListener('abort', () => {
      if (window.__koiOs === this) window.__koiOs = null;
    });
  }

  isCompactViewport() {
    return window.matchMedia('(max-width: 56em)').matches;
  }

  openWindow(id, { preserveTile = false } = {}) {
    const win = this.windows.get(id);
    if (!win) return;
    if (!preserveTile) {
      win.classList.remove('is-tiled-left', 'is-tiled-right');
    }
    if (this.isCompactViewport()) {
      this.windows.forEach((other, otherId) => {
        if (otherId !== id) other.classList.remove('is-open', 'is-focused');
      });
    }
    win.classList.add('is-open');
    win.classList.remove('is-minimized');
    win.querySelectorAll('.scroll-reveal:not(.is-revealed)').forEach((el) => {
      el.classList.add('is-in', 'is-revealed');
    });
    this.focusWindow(id);
    this.syncChrome();
    if (window.__oceanEngine?.ripple) {
      window.__oceanEngine.ripple(window.innerWidth * 0.5, window.innerHeight * 0.45);
    }
  }

  closeWindow(id) {
    const win = this.windows.get(id);
    if (!win) return;
    win.classList.remove('is-open', 'is-focused', 'is-maximized', 'is-minimized');
    win.style.removeProperty('--win-x');
    win.style.removeProperty('--win-y');
    if (this.activeWindowId === id) {
      this.activeWindowId = null;
      const openWins = Array.from(this.windows.entries()).filter(([, el]) => el.classList.contains('is-open'));
      if (openWins.length) {
        openWins.sort((a, b) => (Number(b[1].style.zIndex) || 0) - (Number(a[1].style.zIndex) || 0));
        this.focusWindow(openWins[0][0]);
      } else {
        this.clearLocationHash();
      }
    }
    this.syncChrome();
  }

  minimizeWindow(id) {
    const win = this.windows.get(id);
    if (!win) return;
    win.classList.remove('is-open', 'is-focused');
    win.classList.add('is-minimized');
    if (this.activeWindowId === id) this.activeWindowId = null;
    this.syncChrome();
  }

  toggleMaximize(id) {
    const win = this.windows.get(id);
    if (!win) return;
    const next = !win.classList.contains('is-maximized');
    win.classList.toggle('is-maximized', next);
    if (next) {
      win.style.removeProperty('--win-x');
      win.style.removeProperty('--win-y');
    }
    this.focusWindow(id);
  }

  toggleWindow(id) {
    const win = this.windows.get(id);
    if (!win) return;
    if (win.classList.contains('is-open') && this.activeWindowId === id) {
      this.minimizeWindow(id);
    } else {
      this.openWindow(id);
    }
  }

  showSurface() {
    this.windows.forEach((win) => {
      win.classList.remove('is-open', 'is-focused', 'is-maximized');
    });
    this.activeWindowId = null;
    this.clearLocationHash();
    this.syncChrome();
  }

  clearLocationHash() {
    if (location.hash && /^#(projects|about|contact|home)$/.test(location.hash)) {
      history.replaceState(history.state, '', `${location.pathname}${location.search}`);
    }
  }

  tileWindows() {
    const isFr = currentLocale() === 'fr';
    if (this.isCompactViewport()) {
      this.openWindow('projects');
      return;
    }
    this.windows.forEach((win) => {
      win.classList.remove('is-maximized', 'is-minimized');
      win.style.removeProperty('--win-x');
      win.style.removeProperty('--win-y');
    });
    const proj = this.windows.get('projects');
    const about = this.windows.get('about');
    if (proj) {
      proj.classList.add('is-open', 'is-tiled-left');
      proj.classList.remove('is-tiled-right');
    }
    if (about) {
      about.classList.add('is-open', 'is-tiled-right');
      about.classList.remove('is-tiled-left');
    }
    this.closeWindow('contact');
    this.focusWindow('projects');
    this.syncChrome();
    showToast(isFr ? 'Mosaïque active · /sys/projets + /usr/parcours' : 'Tile view active · /sys/projects + /usr/log');
  }

  focusWindow(id) {
    const win = this.windows.get(id);
    if (!win) return;
    this.windows.forEach((el) => el.classList.remove('is-focused'));
    win.classList.add('is-focused');
    win.style.zIndex = String(++this.zCounter);
    this.activeWindowId = id;
    this.syncChrome();
  }

  syncChrome() {
    let openCount = 0;
    this.windows.forEach((win) => {
      if (win.classList.contains('is-open')) openCount += 1;
    });
    this.site.classList.toggle('has-open-window', openCount > 0);

    document.querySelectorAll('[data-os-toggle], [data-os-launch]').forEach((el) => {
      const target = el.getAttribute('data-os-toggle') || el.getAttribute('data-os-launch');
      if (target === 'surface') {
        el.classList.toggle('is-active', openCount === 0);
      } else {
        const win = this.windows.get(target);
        const isOpen = !!win?.classList.contains('is-open');
        const isFocused = this.activeWindowId === target;
        el.classList.toggle('is-open-app', isOpen);
        el.classList.toggle('is-active', isFocused);
      }
    });

    const statusEl = document.querySelector('[data-os-status]');
    if (statusEl) {
      const isFr = currentLocale() === 'fr';
      if (openCount === 0) {
        statusEl.textContent = isFr ? 'SURFACE // 0 FENÊTRE' : 'SURFACE // 0 WINDOWS';
      } else {
        const activeLabel = this.activeWindowId ? this.activeWindowId.toUpperCase() : 'ACTIVE';
        statusEl.textContent = `${activeLabel} // ${openCount} ${isFr ? (openCount > 1 ? 'FENÊTRES' : 'FENÊTRE') : (openCount > 1 ? 'WINDOWS' : 'WINDOW')}`;
      }
    }
  }

  initWindowManager() {
    document.querySelectorAll('[data-os-open]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.getAttribute('data-os-open');
        if (id) {
          const win = this.windows.get(id);
          win?.classList.remove('is-tiled-left', 'is-tiled-right');
          this.openWindow(id);
        }
      }, { signal: this.signal });
    });

    document.querySelectorAll('[data-os-toggle]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = btn.getAttribute('data-os-toggle');
        if (id) this.toggleWindow(id);
      }, { signal: this.signal });
    });

    document.querySelectorAll('[data-os-launch]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const target = el.getAttribute('data-os-launch');
        if (!target) return;
        e.preventDefault();
        if (target === 'surface') {
          this.showSurface();
        } else {
          const win = this.windows.get(target);
          win?.classList.remove('is-tiled-left', 'is-tiled-right');
          this.openWindow(target);
        }
      }, { signal: this.signal });
    });

    document.querySelectorAll('[data-os-close]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-os-close');
        if (id) this.closeWindow(id);
      }, { signal: this.signal });
    });

    document.querySelectorAll('[data-os-minimize]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-os-minimize');
        if (id) this.minimizeWindow(id);
      }, { signal: this.signal });
    });

    document.querySelectorAll('[data-os-maximize]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-os-maximize');
        if (id) this.toggleMaximize(id);
      }, { signal: this.signal });
    });

    document.querySelectorAll('[data-os-tile]').forEach((btn) => {
      btn.addEventListener('click', () => this.tileWindows(), { signal: this.signal });
    });

    this.windows.forEach((win, id) => {
      win.addEventListener('pointerdown', () => {
        if (win.classList.contains('is-open')) this.focusWindow(id);
      }, { signal: this.signal });

      const handle = win.querySelector('[data-os-drag-handle]');
      if (!handle) return;

      handle.addEventListener('dblclick', (e) => {
        if (e.target.closest('button')) return;
        this.toggleMaximize(id);
      }, { signal: this.signal });

      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 || e.target.closest('button') || this.isCompactViewport()) return;
        const ws = document.querySelector('[data-os-workspace]');
        const wsRect = ws ? ws.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };

        // Allow dragging out of maximized or tiled state (native OS behavior)
        if (win.classList.contains('is-maximized') || win.classList.contains('is-tiled-left') || win.classList.contains('is-tiled-right')) {
          win.classList.remove('is-maximized', 'is-tiled-left', 'is-tiled-right');
          const relX = e.clientX - wsRect.left - wsRect.width / 2;
          win.style.setProperty('--win-x', `${(relX * 0.4).toFixed(1)}px`);
          win.style.setProperty('--win-y', '0px');
        }

        this.focusWindow(id);
        const startX = e.clientX;
        const startY = e.clientY;
        const origX = parseFloat(win.style.getPropertyValue('--win-x')) || 0;
        const origY = parseFloat(win.style.getPropertyValue('--win-y')) || 0;
        win.classList.add('is-dragging');
        handle.setPointerCapture(e.pointerId);

        let snapZone = null;
        let preview = ws?.querySelector('.os-snap-preview');
        if (!preview && ws) {
          preview = document.createElement('div');
          preview.className = 'os-snap-preview';
          preview.setAttribute('aria-hidden', 'true');
          ws.appendChild(preview);
        }

        const updateSnapPreview = (zone) => {
          snapZone = zone;
          if (!preview) return;
          preview.className = `os-snap-preview${zone ? ` is-visible is-${zone}` : ''}`;
        };

        const onMove = (ev) => {
          const maxX = Math.max(120, wsRect.width * 0.48);
          const minY = -20;
          const maxY = Math.max(80, wsRect.height - 90);
          const nextX = Math.max(-maxX, Math.min(maxX, origX + (ev.clientX - startX)));
          const nextY = Math.max(minY, Math.min(maxY, origY + (ev.clientY - startY)));
          win.style.setProperty('--win-x', `${nextX.toFixed(1)}px`);
          win.style.setProperty('--win-y', `${nextY.toFixed(1)}px`);

          // Detect edge snap zones (left, right, top)
          const edgeMargin = 42;
          if (ev.clientX <= wsRect.left + edgeMargin) {
            updateSnapPreview('left');
          } else if (ev.clientX >= wsRect.right - edgeMargin) {
            updateSnapPreview('right');
          } else if (ev.clientY <= wsRect.top + 28) {
            updateSnapPreview('max');
          } else {
            updateSnapPreview(null);
          }
        };

        const onUp = () => {
          win.classList.remove('is-dragging');
          handle.removeEventListener('pointermove', onMove);
          handle.removeEventListener('pointerup', onUp);
          handle.removeEventListener('pointercancel', onUp);
          const zone = snapZone;
          updateSnapPreview(null);

          if (zone === 'left') {
            win.classList.remove('is-maximized', 'is-tiled-right');
            win.classList.add('is-tiled-left');
            win.style.removeProperty('--win-x');
            win.style.removeProperty('--win-y');
          } else if (zone === 'right') {
            win.classList.remove('is-maximized', 'is-tiled-left');
            win.classList.add('is-tiled-right');
            win.style.removeProperty('--win-x');
            win.style.removeProperty('--win-y');
          } else if (zone === 'max') {
            win.classList.remove('is-tiled-left', 'is-tiled-right');
            win.classList.add('is-maximized');
            win.style.removeProperty('--win-x');
            win.style.removeProperty('--win-y');
          }
        };

        handle.addEventListener('pointermove', onMove);
        handle.addEventListener('pointerup', onUp);
        handle.addEventListener('pointercancel', onUp);
      }, { signal: this.signal });
    });

    document.addEventListener('keydown', (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      const inInput = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable;
      if (e.key === 'Escape' && !inInput && this.activeWindowId && !window.__commandPalette?.open && !window.__miniTerminal?.open && !window.__quickPeek?.open) {
        this.closeWindow(this.activeWindowId);
      } else if (e.key === '/' && !inInput && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        window.__miniTerminal?.show();
      } else if (!inInput && !e.ctrlKey && !e.metaKey && !e.altKey && !window.__commandPalette?.open && !window.__miniTerminal?.open) {
        if (e.key === '0') this.showSurface();
        else if (e.key === '1') this.openWindow('projects');
        else if (e.key === '2') this.openWindow('about');
        else if (e.key === '3') this.openWindow('contact');
        else if ((e.key === 'm' || e.key === 'M') && this.activeWindowId) this.toggleMaximize(this.activeWindowId);
        else if (e.key === 't' || e.key === 'T') this.tileWindows();
      }
    }, { signal: this.signal });
  }

  initSpatialParallax() {
    const desktop = document.querySelector('[data-os-desktop]');
    const coordsEl = document.querySelector('[data-os-coords]');
    if (!desktop || systemReducedMotion()) return;
    const layers = Array.from(desktop.querySelectorAll('[data-os-parallax]'));
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let rafId = 0;

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;
      layers.forEach((el) => {
        const factor = parseFloat(el.getAttribute('data-os-parallax')) || 0.5;
        el.style.transform = `translate3d(${(curX * factor * 18).toFixed(2)}px, ${(curY * factor * 12).toFixed(2)}px, 0)`;
      });
      if (Math.abs(targetX - curX) > 0.002 || Math.abs(targetY - curY) > 0.002) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || this.isCompactViewport()) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetX = (e.clientX / w - 0.5) * -1;
      targetY = (e.clientY / h - 0.5) * -1;
      if (coordsEl) {
        coordsEl.textContent = `X:${String(Math.round(e.clientX)).padStart(4, '0')} Y:${String(Math.round(e.clientY)).padStart(4, '0')} ─┘`;
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    }, { passive: true, signal: this.signal });

    this.signal.addEventListener('abort', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  initDockPrompt() {
    const form = document.querySelector('[data-os-prompt]');
    const input = document.getElementById('os-cli');
    if (!form || !input) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = input.value.trim();
      const cmd = raw.toLowerCase();
      input.value = '';
      if (!cmd) return;

      if (cmd === 'projects' || cmd === 'projets' || cmd === 'sys' || cmd === '01' || cmd === 'ls') {
        this.openWindow('projects');
      } else if (cmd === 'about' || cmd === 'parcours' || cmd === 'log' || cmd === 'whoami' || cmd === '02') {
        this.openWindow('about');
      } else if (cmd === 'contact' || cmd === 'signal' || cmd === '03') {
        this.openWindow('contact');
      } else if (cmd === 'surface' || cmd === 'clear' || cmd === 'home' || cmd === '00') {
        this.showSurface();
      } else if (cmd === 'tile' || cmd === 'split') {
        this.tileWindows();
      } else if (cmd === 'feed' || cmd === 'koi') {
        window.__oceanEngine?.scatterFood?.(undefined, undefined, 6);
        showToast(uiStrings().toast?.foodScattered || 'Koi fed');
      } else if (cmd === 'sh' || cmd === 'term' || cmd === 'terminal' || cmd === 'help') {
        window.__miniTerminal?.show();
      } else if (cmd === 'cv' || cmd === 'resume') {
        const pdf = currentLocale() === 'fr' ? '/assets/cv/melih-cetinkaya-cv.pdf' : '/assets/cv/melih-cetinkaya-resume.pdf';
        window.open(pdf, '_blank', 'noopener,noreferrer');
      } else if (cmd.startsWith('theme ')) {
        const t = cmd.slice(6).trim();
        setPondTheme(t);
      } else {
        this.openWindow('projects');
        if (window.__projectFilters) {
          const { key, label } = window.__projectFilters.resolveFilterLabel(raw);
          if (key) window.__projectFilters.filterSingleTech(key, label);
        }
      }
      input.blur();
    }, { signal: this.signal });
  }

  hydrateFromLocation() {
    const params = new URLSearchParams(location.search);
    if (params.has('tech')) {
      this.openWindow('projects');
    } else {
      this.clearLocationHash();
    }
    this.syncChrome();
  }

  initSurfaceActions() {
    document.querySelectorAll('[data-hero-action]').forEach((btn) => {
      btn.addEventListener(
        'click',
        (e) => {
          const action = btn.getAttribute('data-hero-action');
          if (window.__oceanEngine?.ripple) {
            window.__oceanEngine.ripple(e.clientX, e.clientY);
          }
          if (action === 'feed') {
            toggleOceanFeedMode();
          } else if (action === 'term') {
            window.__miniTerminal?.show();
          } else if (action === 'cmd') {
            window.__commandPalette?.show();
          }
        },
        { signal: this.signal }
      );
    });

    document.querySelectorAll('.os-pond-hud [data-pond-theme-cycle]').forEach((btn) => {
      btn.addEventListener(
        'click',
        (e) => {
          if (window.__oceanEngine?.ripple) {
            window.__oceanEngine.ripple(e.clientX, e.clientY);
          }
          cyclePondTheme();
        },
        { signal: this.signal }
      );
    });
    syncPondThemeButtons();
  }

  initDispatchPresets() {
    const presets = Array.from(document.querySelectorAll('[data-dispatch-preset]'));
    if (!presets.length) return;
    const reasonEl = document.getElementById('reason');
    const messageEl = document.getElementById('message');

    presets.forEach((btn) => {
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener(
        'click',
        (e) => {
          const reasonVal = btn.getAttribute('data-dispatch-preset');
          const draft = btn.getAttribute('data-dispatch-draft') || '';
          presets.forEach((p) => {
            const active = p === btn;
            p.classList.toggle('is-selected', active);
            p.setAttribute('aria-pressed', active ? 'true' : 'false');
          });
          if (reasonEl && reasonVal) {
            reasonEl.value = reasonVal;
            reasonEl.dispatchEvent(new Event('change', { bubbles: true }));
          }
          if (messageEl && draft) {
            messageEl.value = draft;
            messageEl.focus();
            messageEl.setSelectionRange(draft.length, draft.length);
          }
          if (window.__oceanEngine?.ripple) {
            window.__oceanEngine.ripple(e.clientX, e.clientY);
          }
        },
        { signal: this.signal }
      );
    });
  }

  initLedgerDivider() {
    const list = document.querySelector('.projects-list--editorial');
    if (!list) return;

    const isFr = currentLocale() === 'fr';
    const divider = document.createElement('li');
    divider.className = 'ledger-divider';
    divider.setAttribute('aria-hidden', 'true');
    divider.innerHTML = isFr
      ? '<span>├─ 06..19 // REGISTRE &amp; LABS</span><span class="ledger-divider__meta">INDEX COMPLET · MONOSPACE</span>'
      : '<span>├─ 06..19 // ARCHIVE &amp; LABS</span><span class="ledger-divider__meta">FULL INDEX · MONOSPACE</span>';

    const banner = list.previousElementSibling?.classList.contains('register-banner')
      ? list.previousElementSibling
      : null;

    let observer = null;
    const observeOpts = { childList: true, attributes: true, subtree: true, attributeFilter: ['class'] };
    const syncDivider = () => {
      const isBentoMode = list.classList.contains('projects-list--bento');
      const cards = Array.from(list.children).filter(
        (el) => el.classList.contains('project-card') && !el.classList.contains('filtered-out')
      );
      const hasFeatured = cards.some((c) => c.getAttribute('data-featured') === 'true');
      const firstArchive = cards.find((c) => c.getAttribute('data-featured') !== 'true');
      const shouldShow = !!(isBentoMode && hasFeatured && firstArchive);

      if (banner) {
        const labelSpan = banner.querySelector('span:first-child');
        const hintSpan = banner.querySelector('.register-banner__hint');
        const filters = window.__projectFilters;
        const hasFilters = !!(filters && filters.activeFilters && filters.activeFilters.size > 0);
        const isChrono = !!(filters && filters.sortMode === 'chrono');
        if (labelSpan) {
          if (hasFilters) {
            labelSpan.textContent = isFr
              ? `┌─ ${cards.length} RÉSULTAT${cards.length > 1 ? 'S' : ''} // REGISTRE FILTRÉ`
              : `┌─ ${cards.length} MATCH${cards.length === 1 ? '' : 'ES'} // FILTERED LEDGER`;
          } else if (isChrono || !isBentoMode) {
            labelSpan.textContent = isFr
              ? `┌─ 01..${String(cards.length).padStart(2, '0')} // REGISTRE CHRONOLOGIQUE`
              : `┌─ 01..${String(cards.length).padStart(2, '0')} // CHRONOLOGICAL LEDGER`;
          } else {
            labelSpan.textContent = isFr
              ? '┌─ 01..05 // ÉTUDES DE CAS & ARCHITECTURES'
              : '┌─ 01..05 // CASE STUDIES & ARCHITECTURES';
          }
        }
        if (hintSpan) {
          hintSpan.textContent = isBentoMode
            ? (isFr ? 'SURVOLEZ POUR TEINTER LE BASSIN · CLIC POUR INSPECTER' : 'HOVER TO SHIFT THE POND · CLICK TO INSPECT')
            : (isFr ? '★ SYSTÈME PHARE · TRI CHRONOLOGIQUE UNIFIÉ' : '★ FLAGSHIP SYSTEM · UNIFIED CHRONOLOGICAL LEDGER');
        }
      }

      if (shouldShow && divider.parentNode === list && divider.nextElementSibling === firstArchive) {
        return;
      }
      if (!shouldShow && divider.parentNode !== list) {
        return;
      }

      if (observer) observer.disconnect();
      if (shouldShow) {
        list.insertBefore(divider, firstArchive);
      } else if (divider.parentNode === list) {
        divider.remove();
      }
      if (observer) {
        observer.takeRecords();
        observer.observe(list, observeOpts);
      }
    };

    syncDivider();
    observer = new MutationObserver(() => syncDivider());
    observer.observe(list, observeOpts);
    this.signal.addEventListener('abort', () => {
      observer.disconnect();
      if (divider.parentNode) divider.remove();
    });
  }
}

/**
 * Overhauls ALL 22 project detail pages (/fr/projets/*.html & /en/projects/*.html)
 * into a KOI-OS Split-Pane System Inspector with ASCII file-tree navigation,
 * Tabbed vs Full Scroll modes, and contact-sheet gallery indices.
 */
class ProjectOsWorkspace {
  constructor(signal) {
    this.signal = signal;
    const hero = document.querySelector('.project-hero');
    const body = document.querySelector('.project-body');
    const main = document.getElementById('main');
    if (!hero || !body || !main || main.querySelector('.proj-os-shell')) return;

    const isFr = currentLocale() === 'fr';
    const slug = document.body.dataset.universe || (location.pathname.split('/').pop() || 'spec').replace('.html', '');
    const homeHref = isFr ? '/fr/#projects' : '/en/#projects';
    const surfaceHref = isFr ? '/fr/' : '/en/';
    const blocks = Array.from(body.querySelectorAll(':scope > .project-block'));
    if (!blocks.length) return;

    document.querySelector('.site')?.classList.add('site--proj-os');

    // Tag gallery figures with contact-sheet indices (IMG_01, IMG_02...) & eager-preload images on tab hover/view
    body.querySelectorAll('.project-gallery figure').forEach((fig, idx) => {
      fig.setAttribute('data-frame-idx', `IMG_${String(idx + 1).padStart(2, '0')}`);
      const img = fig.querySelector('img');
      if (img) img.loading = 'eager';
    });

    // Read exact FR/EN alternate links from existing header before hiding duplicate navbar
    const frHref = document.querySelector('.header__lang a[data-set-lang="fr"]')?.getAttribute('href') || '/fr/';
    const enHref = document.querySelector('.header__lang a[data-set-lang="en"]')?.getAttribute('href') || '/en/';

    // Build OS Window Shell
    const shell = document.createElement('div');
    shell.className = 'proj-os-shell is-tabbed';

    // Unified Single OS Window Titlebar (replaces duplicate legacy top navbar)
    const bar = document.createElement('header');
    bar.className = 'proj-os-bar';
    bar.innerHTML = `
      <div class="proj-os-bar__left">
        <a class="os-win-btn proj-os-bar__back" href="${homeHref}" title="${isFr ? 'Retour aux projets' : 'Back to projects'}">[←] ${isFr ? '/projets' : '/projects'}</a>
        <span class="proj-os-bar__sep" aria-hidden="true">/</span>
        <span class="proj-os-bar__path"><strong>${slug}</strong>.spec</span>
      </div>
      <div class="proj-os-bar__right">
        <button type="button" class="os-win-btn" data-proj-mode>${isFr ? '[≡] Vue complète' : '[≡] Full scroll'}</button>
        <button type="button" class="os-win-btn" data-proj-term title="${isFr ? 'Terminal (`)' : 'Terminal (`)'}">&gt;_</button>
        <button type="button" class="os-win-btn proj-os-bar__cmd" data-proj-cmd title="${isFr ? 'Palette (⌘K)' : 'Palette (⌘K)'}">⌘K</button>
        <span class="proj-os-bar__lang" aria-label="${isFr ? 'Langue' : 'Language'}">
          <a href="${frHref}" data-set-lang="fr"${isFr ? ' aria-current="true"' : ''}>FR</a>
          <span aria-hidden="true">/</span>
          <a href="${enHref}" data-set-lang="en"${!isFr ? ' aria-current="true"' : ''}>EN</a>
        </span>
        <a class="os-win-btn os-win-btn--close" href="${surfaceHref}" title="${isFr ? 'Retour à la surface' : 'Back to surface'}">[×]</a>
      </div>
    `;

    // Split Body: Left Sidebar (Hero Info + File Tree) | Right Viewport (Blocks)
    const split = document.createElement('div');
    split.className = 'proj-os-split';

    const sidebar = document.createElement('aside');
    sidebar.className = 'proj-os-sidebar';
    sidebar.setAttribute('aria-label', isFr ? 'Arborescence du projet' : 'Project file tree');

    const titleEl = hero.querySelector('.project-hero__title');
    const leadEl = hero.querySelector('.project-hero__lead');
    const actionsEl = hero.querySelector('.hero__actions');
    const techCount = body.querySelectorAll('.project-tech__item').length;

    const metaHead = document.createElement('div');
    metaHead.className = 'proj-os-meta';
    metaHead.innerHTML = `
      <div class="proj-os-meta__top">
        <span class="proj-os-meta__tag">SPEC // ${String(techCount).padStart(2, '0')} TECH</span>
        <span class="proj-os-meta__kanji" aria-hidden="true">構造</span>
      </div>
    `;
    if (titleEl) metaHead.appendChild(titleEl);
    if (leadEl) metaHead.appendChild(leadEl);
    if (actionsEl) metaHead.appendChild(actionsEl);

    const treeWrap = document.createElement('nav');
    treeWrap.className = 'proj-os-tree';
    treeWrap.setAttribute('aria-label', isFr ? 'Sections de la fiche' : 'Spec sections');

    const treeLabel = document.createElement('div');
    treeLabel.className = 'proj-os-tree__label';
    treeLabel.textContent = isFr ? '┌─ FICHIERS // SECTIONS' : '┌─ FILES // SECTIONS';
    treeWrap.appendChild(treeLabel);

    const treeList = document.createElement('ul');
    treeList.className = 'proj-os-tree__list';

    const extMap = (heading) => {
      const h = heading.toLowerCase();
      if (h.includes('arch')) return '.iso';
      if (h.includes('galer') || h.includes('galler')) return '.dir';
      if (h.includes('fonct') || h.includes('featur')) return '.log';
      if (h.includes('tech') || h.includes('stack')) return '.json';
      return '.md';
    };

    // Hide redundant Actions block (GitHub & Discuss live in sidebar, Back lives in titlebar)
    const visibleBlocks = [];
    blocks.forEach((block) => {
      const h2 = block.querySelector('h2');
      const rawTitle = h2 ? h2.textContent.trim() : '';
      if (rawTitle.toLowerCase().includes('action')) {
        block.hidden = true;
        block.setAttribute('data-proj-redundant', 'true');
      } else {
        visibleBlocks.push(block);
      }
    });

    const tabBtns = [];
    visibleBlocks.forEach((block, idx) => {
      const h2 = block.querySelector('h2');
      const rawTitle = h2 ? h2.textContent.trim() : `Section ${idx + 1}`;
      const num = String(idx + 1).padStart(2, '0');
      const ext = extMap(rawTitle);
      block.setAttribute('data-proj-pane', String(idx));
      if (idx === 0) block.classList.add('is-active-pane');

      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `proj-os-tree__btn${idx === 0 ? ' is-active' : ''}`;
      btn.innerHTML = `<span class="proj-os-tree__branch" aria-hidden="true">${idx === visibleBlocks.length - 1 ? '└─' : '├─'}</span><span class="proj-os-tree__file">${num} · ${rawTitle}</span><span class="proj-os-tree__name" aria-hidden="true">${ext}</span>`;
      btn.addEventListener('click', () => {
        tabBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
        visibleBlocks.forEach((blk, i) => {
          const active = i === idx;
          blk.classList.toggle('is-active-pane', active);
          if (active) blk.classList.add('is-in', 'is-revealed');
        });
        const isCompact = window.matchMedia('(max-width: 56em)').matches;
        if (isCompact || !shell.classList.contains('is-tabbed')) {
          block.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          viewport.scrollTo({ top: 0, behavior: 'smooth' });
        }
        requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
      }, { signal: this.signal });

      tabBtns.push(btn);
      li.appendChild(btn);
      treeList.appendChild(li);
    });

    treeWrap.appendChild(treeList);

    const sideFoot = document.createElement('div');
    sideFoot.className = 'proj-os-sidefoot';
    sideFoot.innerHTML = `
      <button type="button" class="proj-os-sidefoot__link" data-proj-feed>[F] ${isFr ? 'Nourrir' : 'Feed'}</button>
    `;

    sidebar.append(metaHead, treeWrap, sideFoot);

    const viewport = document.createElement('div');
    viewport.className = 'proj-os-viewport';
    viewport.appendChild(body);

    split.append(sidebar, viewport);
    shell.append(bar, split);

    hero.replaceWith(shell);

    const modeBtn = bar.querySelector('[data-proj-mode]');
    if (modeBtn) {
      modeBtn.addEventListener('click', () => {
        const tabbed = shell.classList.toggle('is-tabbed');
        modeBtn.textContent = tabbed
          ? (isFr ? '[≡] Vue complète' : '[≡] Full scroll')
          : (isFr ? '[⊞] Vue onglets' : '[⊞] Tabbed OS');
        requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
      }, { signal: this.signal });
    }

    const termBtn = bar.querySelector('[data-proj-term]');
    if (termBtn) {
      termBtn.addEventListener('click', () => window.__miniTerminal?.show(), { signal: this.signal });
    }

    const cmdBtn = bar.querySelector('[data-proj-cmd]');
    if (cmdBtn) {
      cmdBtn.addEventListener('click', () => window.__commandPalette?.show(), { signal: this.signal });
    }

    bar.querySelectorAll('[data-set-lang]').forEach((a) => {
      a.addEventListener('click', () => {
        try {
          localStorage.setItem('preferredLanguage', a.getAttribute('data-set-lang'));
        } catch (e) {}
      }, { signal: this.signal });
    });

    const feedBtn = sideFoot.querySelector('[data-proj-feed]');
    if (feedBtn) {
      feedBtn.addEventListener('click', () => {
        toggleOceanFeedMode();
      }, { signal: this.signal });
    }
  }
}

function bootPage(options = {}) {
  if (window.__pageAbort) window.__pageAbort.abort();
  window.__pageAbort = new AbortController();
  const { signal } = window.__pageAbort;

  if (window.__projectFilters) {
    window.__projectFilters.destroy();
    window.__projectFilters = null;
  }
  if (window.__gallerySpotlight) {
    window.__gallerySpotlight.destroy();
    window.__gallerySpotlight = null;
  }
  if (window.__quickPeek?.open) {
    window.__quickPeek.close(true);
  }

  new SiteChrome(signal);
  syncCopyrightYears();
  ensureFooterRoseMark();
  new OceanPowerToggle(signal);
  new CommandPaletteTrigger(signal);
  new TerminalTrigger(signal);
  new PondThemeCycle(signal);
  new OceanPauseHotkey(signal);
  new OceanInteractHotkeys(signal);
  new HeroHint(signal);
  new AsciiScramble(signal);
  syncOceanAtmosphere({
    animate: !!options.animateOcean,
    duration: options.oceanDuration,
    fromPalette: options.fromPalette,
    fromFish: options.fromFish
  });
  if (isOceanPaused()) applyOceanPause(true);

  if (document.querySelector('.projects-filters') && document.querySelectorAll('.project-card').length) {
    window.__projectFilters = new ProjectFilters();
  }
  new FeaturedOceanPreview(signal);
  new ProjectBuoyancy(signal);
  if (document.querySelector('.project-gallery')) {
    window.__gallerySpotlight = new GallerySpotlight();
  }
  if (document.querySelector('.contact__form')) new ContactForm();
  new AboutSkills(signal);
  new ContactAside(signal);
  new ProjectToc(signal);
  new ArchDiagram(signal);
  new ProjectFeatures(signal);
  new ProjectDiscussAction(signal);
  new KoiOsDesktop(signal);
  new ProjectOsWorkspace(signal);
  new ScrollReveal(signal);
}

/** Soft navigation: swap `.site` only so the ocean canvas keeps running. */
function syncMetaByName(doc, name) {
  const next = doc.querySelector(`meta[name="${name}"]`);
  let cur = document.querySelector(`meta[name="${name}"]`);
  if (!next) {
    if (cur) cur.remove();
    return;
  }
  if (!cur) {
    cur = document.createElement('meta');
    cur.setAttribute('name', name);
    document.head.appendChild(cur);
  }
  cur.setAttribute('content', next.getAttribute('content') || '');
}

function syncMetaByProperty(doc, property) {
  const next = doc.querySelector(`meta[property="${property}"]`);
  let cur = document.querySelector(`meta[property="${property}"]`);
  if (!next) {
    if (cur) cur.remove();
    return;
  }
  if (!cur) {
    cur = document.createElement('meta');
    cur.setAttribute('property', property);
    document.head.appendChild(cur);
  }
  cur.setAttribute('content', next.getAttribute('content') || '');
}

function syncLinkByRel(doc, rel) {
  const next = doc.querySelector(`link[rel="${rel}"]`);
  let cur = document.querySelector(`link[rel="${rel}"]`);
  if (!next) {
    if (cur) cur.remove();
    return;
  }
  if (!cur) {
    cur = document.createElement('link');
    cur.setAttribute('rel', rel);
    document.head.appendChild(cur);
  }
  const href = next.getAttribute('href');
  if (href != null) cur.setAttribute('href', href);
  const type = next.getAttribute('type');
  if (type != null) cur.setAttribute('type', type);
  else cur.removeAttribute('type');
}

function syncHreflangAlternates(doc) {
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());
  doc.querySelectorAll('link[rel="alternate"][hreflang]').forEach((next) => {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', next.getAttribute('hreflang') || '');
    link.setAttribute('href', next.getAttribute('href') || '');
    document.head.appendChild(link);
  });
}

function syncJsonLd(doc) {
  document.querySelectorAll('script[type="application/ld+json"]').forEach((el) => el.remove());
  doc.querySelectorAll('script[type="application/ld+json"]').forEach((next) => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = next.textContent || '';
    document.head.appendChild(script);
  });
}

function syncDocumentHead(doc) {
  document.documentElement.lang = doc.documentElement.lang || document.documentElement.lang;
  document.title = doc.title;

  syncMetaByName(doc, 'description');
  syncMetaByName(doc, 'twitter:card');
  syncLinkByRel(doc, 'canonical');
  syncLinkByRel(doc, 'icon');
  syncHreflangAlternates(doc);
  syncJsonLd(doc);

  ['og:type', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:width', 'og:image:height'].forEach((property) => {
    syncMetaByProperty(doc, property);
  });
}

function normalizePathname(pathname) {
  let p = (pathname || '/').replace(/\/index\.html$/i, '/');
  if (p === '/fr' || p === '/en') p += '/';
  return p || '/';
}

/**
 * Full-screen WebGL Sumi-e Ink Wave transition shader for SoftNav.
 * Lightweight raw WebGL (no Three.js needed), 0% GPU when idle.
 */
class SumiInkTransition {
  constructor() {
    if (window.__sumiInk) return;
    window.__sumiInk = this;
    this.supported = false;
    this.raf = 0;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'sumi-ink-canvas';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.canvas.hidden = true;
    document.body.appendChild(this.canvas);

    const gl =
      this.canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true }) ||
      this.canvas.getContext('experimental-webgl', { alpha: true, antialias: false, depth: false, stencil: false });
    if (!gl) return;
    this.gl = gl;

    const vertSrc = `
      attribute vec2 aPos;
      varying vec2 vUv;
      void main() {
        vUv = aPos * 0.5 + 0.5;
        gl_Position = vec4(aPos, 0.0, 1.0);
      }
    `;

    const fragSrc = `
      precision mediump float;
      uniform vec2 uRes;
      uniform vec2 uOrigin;
      uniform float uProgress;
      uniform float uTime;
      uniform vec3 uAccent;
      uniform vec3 uGold;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.52;
        mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p = rot * p * 2.04 + vec2(1.7, 9.2);
          a *= 0.48;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        float aspect = uRes.x / max(1.0, uRes.y);
        vec2 p = (uv - uOrigin) * vec2(aspect, 1.0);
        float d = length(p);

        // Domain-warped organic Sumi-e fluid field
        vec2 q = uv * vec2(aspect * 2.4, 2.4);
        float n1 = fbm(q + vec2(uTime * 0.28, -uTime * 0.22));
        float n2 = fbm(q * 1.65 + vec2(n1 * 2.1, -n1 * 1.6) + uTime * 0.18);
        float warp = (n2 - 0.5) * 0.52;

        // Subtle ASCII cell grain along the frontier
        vec2 cell = floor(gl_FragCoord.xy / 6.0);
        float grain = hash(cell + floor(uTime * 12.0)) * 0.08;

        float maxR = length(vec2(aspect, 1.0)) + 0.45;
        float inkMask = 0.0;
        float rim = 0.0;

        if (uProgress <= 1.0) {
          float front = uProgress * maxR - d + warp;
          inkMask = smoothstep(-0.02, 0.14, front);
          rim = smoothstep(-0.07, 0.02, front) * (1.0 - smoothstep(0.02, 0.17, front));
        } else {
          float outP = uProgress - 1.0;
          float front = outP * (maxR + 0.18) - d + warp * 1.15;
          inkMask = 1.0 - smoothstep(-0.02, 0.16, front);
          rim = smoothstep(-0.08, 0.02, front) * (1.0 - smoothstep(0.02, 0.19, front));
        }

        if (inkMask < 0.005 && rim < 0.005) discard;

        // Rich obsidian Sumi-e ink with delicate internal calligraphy veins
        float vein = smoothstep(0.58, 0.78, n2) * 0.12;
        vec3 inkCol = vec3(0.016, 0.015, 0.02) + uGold * vein;
        vec3 rimCol = mix(uGold, uAccent, smoothstep(0.35, 0.72, n1 + grain));

        vec3 col = mix(inkCol, rimCol * 1.25, clamp(rim * 0.92, 0.0, 1.0));
        float alpha = clamp(inkMask * 0.96 + rim * 0.78, 0.0, 1.0);
        gl_FragColor = vec4(col * alpha, alpha);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vertSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    this.prog = prog;
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    this.uRes = gl.getUniformLocation(prog, 'uRes');
    this.uOrigin = gl.getUniformLocation(prog, 'uOrigin');
    this.uProgress = gl.getUniformLocation(prog, 'uProgress');
    this.uTime = gl.getUniformLocation(prog, 'uTime');
    this.uAccent = gl.getUniformLocation(prog, 'uAccent');
    this.uGold = gl.getUniformLocation(prog, 'uGold');

    this.originX = 0.5;
    this.originY = 0.5;
    this.accentRgb = [0.86, 0.22, 0.16];
    this.goldRgb = [0.83, 0.66, 0.29];
    this.startClock = performance.now();
    this.supported = true;
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(window.innerWidth * dpr));
    const h = Math.max(1, Math.round(window.innerHeight * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.gl.viewport(0, 0, w, h);
  }

  setColors(palette) {
    if (!palette) return;
    const acc = parseCssHexToRgb(palette.accents?.[0], [220, 56, 42]);
    const gld = parseCssHexToRgb(palette.accents?.[2], [212, 168, 75]);
    this.accentRgb = [acc[0] / 255, acc[1] / 255, acc[2] / 255];
    this.goldRgb = [gld[0] / 255, gld[1] / 255, gld[2] / 255];
  }

  draw(progress) {
    const gl = this.gl;
    gl.useProgram(this.prog);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(this.uRes, this.canvas.width, this.canvas.height);
    gl.uniform2f(this.uOrigin, this.originX, this.originY);
    gl.uniform1f(this.uProgress, progress);
    gl.uniform1f(this.uTime, (performance.now() - this.startClock) / 1000);
    gl.uniform3fv(this.uAccent, this.accentRgb);
    gl.uniform3fv(this.uGold, this.goldRgb);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  animate(fromP, toP, duration) {
    cancelAnimationFrame(this.raf);
    return new Promise((resolve) => {
      const start = performance.now();
      const step = (now) => {
        const raw = Math.min(1, (now - start) / duration);
        const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        this.draw(fromP + (toP - fromP) * eased);
        if (raw < 1) {
          this.raf = requestAnimationFrame(step);
        } else {
          this.raf = 0;
          resolve();
        }
      };
      this.raf = requestAnimationFrame(step);
    });
  }

  bloomIn(origin, palette) {
    if (!this.supported) return Promise.resolve();
    this.resize();
    this.originX = typeof origin?.x === 'number' ? Math.max(0.05, Math.min(0.95, origin.x / Math.max(1, window.innerWidth))) : 0.5;
    this.originY = typeof origin?.y === 'number' ? 1 - Math.max(0.05, Math.min(0.95, origin.y / Math.max(1, window.innerHeight))) : 0.5;
    this.setColors(palette);
    this.canvas.hidden = false;
    return this.animate(0, 1, 310);
  }

  async dissolveOut(palette) {
    if (!this.supported) return;
    if (palette) this.setColors(palette);
    await this.animate(1, 2, 410);
    this.canvas.hidden = true;
  }

  abort() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.canvas.hidden = true;
  }
}

/**
 * OS Spatial Mount Transition for HP ⇄ Project Inspector navigation.
 * Keeps the live ASCII Koi Pond visible underneath while zooming/materializing
 * windows with a brief ASCII mount HUD.
 */
class OsSpatialTransition {
  constructor() {
    if (window.__osTransition) return;
    window.__osTransition = this;
    this.el = document.createElement('div');
    this.el.className = 'os-trans-hud';
    this.el.setAttribute('aria-hidden', 'true');
    this.el.hidden = true;
    this.el.innerHTML = `
      <div class="os-trans-hud__frame">
        <span class="os-trans-hud__kanji">構造</span>
        <span class="os-trans-hud__line" data-trans-line>MOUNTING // SPEC</span>
        <span class="os-trans-hud__bar" aria-hidden="true"><span></span></span>
      </div>
    `;
    document.body.appendChild(this.el);
    this.kanjiEl = this.el.querySelector('.os-trans-hud__kanji');
    this.lineEl = this.el.querySelector('[data-trans-line]');
  }

  enter(direction, targetPathname, targetHash = '') {
    const slug = (targetPathname.split('/').pop() || 'surface').replace('.html', '');
    const isToProject = direction === 'to-project';
    const isFr = currentLocale() === 'fr';
    if (this.kanjiEl) {
      this.kanjiEl.textContent = isToProject ? '構造' : '水面';
    }
    if (this.lineEl) {
      if (isToProject) {
        this.lineEl.textContent = isFr
          ? `OUVERTURE // /sys/projects/${slug}.spec`
          : `MOUNTING // /sys/projects/${slug}.spec`;
      } else {
        const dest = targetHash === '#projects' ? '/sys/projects' : '/surface';
        this.lineEl.textContent = isFr
          ? `RETOUR // ${dest}`
          : `RETURNING // ${dest}`;
      }
    }

    document.documentElement.classList.remove('is-os-enter-project', 'is-os-enter-home');
    document.documentElement.classList.add(isToProject ? 'is-os-leave-home' : 'is-os-leave-project');

    this.el.hidden = false;
    this.el.classList.remove('is-out');
    void this.el.offsetWidth;
    this.el.classList.add('is-in');

    return new Promise((resolve) => window.setTimeout(resolve, 210));
  }

  reveal(direction) {
    const isToProject = direction === 'to-project';
    document.documentElement.classList.remove('is-os-leave-home', 'is-os-leave-project');
    document.documentElement.classList.add(isToProject ? 'is-os-enter-project' : 'is-os-enter-home');

    this.el.classList.remove('is-in');
    this.el.classList.add('is-out');

    return new Promise((resolve) => {
      window.setTimeout(() => {
        this.el.hidden = true;
        this.el.classList.remove('is-out');
        window.setTimeout(() => {
          document.documentElement.classList.remove('is-os-enter-project', 'is-os-enter-home');
        }, 260);
        resolve();
      }, 220);
    });
  }

  abort() {
    document.documentElement.classList.remove(
      'is-os-leave-home',
      'is-os-leave-project',
      'is-os-enter-project',
      'is-os-enter-home'
    );
    this.el.hidden = true;
    this.el.classList.remove('is-in', 'is-out');
  }
}

class SoftNav {
  constructor() {
    this.pending = false;
    this.currentDocKey = this.getDocKey(location);
    document.addEventListener('click', (e) => this.onClick(e));
    window.addEventListener('popstate', () => {
      const nextKey = this.getDocKey(location);
      if (nextKey === this.currentDocKey) {
        this.scrollToHash(location.hash, 'smooth');
        return;
      }
      this.load(location.href, false);
    });
  }

  getDocKey(urlLike) {
    return `${normalizePathname(urlLike.pathname)}${urlLike.search || ''}`;
  }

  isProjectPath(pathname) {
    return /\/(fr\/projets|en\/projects)\//.test(pathname || '');
  }

  bone(mods = []) {
    const el = document.createElement('span');
    el.className = ['skeleton__bone', ...mods.map((m) => `skeleton__bone--${m}`)].join(' ');
    el.setAttribute('aria-hidden', 'true');
    return el;
  }

  buildHomeSkeleton() {
    const root = document.createElement('div');
    root.className = 'skeleton skeleton--home';

    const hero = document.createElement('section');
    hero.className = 'skeleton-home__hero';
    hero.append(
      this.bone(['brand']),
      this.bone(['title-lg']),
      this.bone(['lead']),
      this.bone(['lead-short']),
      this.bone(['btn']),
      this.bone(['btn'])
    );

    const projects = document.createElement('section');
    projects.className = 'skeleton-home__projects';
    const wrap = document.createElement('div');
    wrap.className = 'wrap';
    wrap.append(this.bone(['eyebrow']), this.bone(['section']));

    for (let i = 0; i < 5; i += 1) {
      const card = document.createElement('div');
      card.className = 'skeleton-home__card';
      card.append(
        this.bone(['card-title']),
        this.bone(['tag']),
        this.bone(['tag']),
        this.bone(['tag']),
        this.bone(['desc']),
        this.bone(['desc-short'])
      );
      wrap.append(card);
    }

    projects.append(wrap);
    root.append(hero, projects);
    return root;
  }

  buildProjectSkeleton() {
    const root = document.createElement('div');
    root.className = 'skeleton skeleton--project';

    const hero = document.createElement('section');
    hero.className = 'skeleton-project__hero';
    const heroWrap = document.createElement('div');
    heroWrap.className = 'wrap';
    heroWrap.append(
      this.bone(['title']),
      this.bone(['lead']),
      this.bone(['lead-short']),
      this.bone(['btn'])
    );
    hero.append(heroWrap);

    const body = document.createElement('div');
    body.className = 'skeleton-project__body';
    const bodyWrap = document.createElement('div');
    bodyWrap.className = 'wrap';

    for (let i = 0; i < 3; i += 1) {
      const block = document.createElement('div');
      block.className = 'skeleton-project__block';
      block.append(
        this.bone(['block-title']),
        this.bone(['para']),
        this.bone(['para-mid']),
        this.bone(['para-short'])
      );
      bodyWrap.append(block);
    }

    body.append(bodyWrap);
    root.append(hero, body);
    return root;
  }

  showSkeleton(pathname) {
    const main = document.querySelector('.site main');
    if (!main) return;
    const label = document.documentElement.lang === 'fr' ? 'Chargement de la page' : 'Loading page';
    main.setAttribute('aria-busy', 'true');
    main.replaceChildren();
    const status = document.createElement('p');
    status.className = 'visually-hidden';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.textContent = label;
    main.append(status, this.isProjectPath(pathname) ? this.buildProjectSkeleton() : this.buildHomeSkeleton());
    window.scrollTo(0, 0);
  }

  scrollToHash(hash, behavior = 'smooth') {
    if (!hash || hash === '#' || hash === '#home') {
      const top = document.getElementById('home');
      if (top) top.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior });
      return;
    }
    let target = null;
    try {
      target = document.querySelector(hash);
    } catch {
      const id = decodeURIComponent(hash.slice(1));
      target = document.getElementById(id);
    }
    if (target) {
      target.scrollIntoView({ behavior });
    }
  }

  onClick(e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const hrefAttr = a.getAttribute('href');
    if (!hrefAttr || hrefAttr.startsWith('mailto:') || hrefAttr.startsWith('tel:')) return;

    let url;
    try {
      url = new URL(a.href, location.href);
    } catch {
      return;
    }
    if (url.origin !== location.origin) return;
    if (!this.isSoftUrl(url)) return;

    if (this.getDocKey(url) === this.getDocKey(location)) {
      e.preventDefault();
      const hash = url.hash && url.hash !== '#home' ? url.hash : '';
      const nextHref = `${location.pathname}${location.search}${hash}`;
      if (`${location.pathname}${location.search}${location.hash}` !== nextHref) {
        history.pushState({ soft: true }, '', nextHref);
      }
      this.scrollToHash(hash, 'smooth');
      return;
    }

    e.preventDefault();
    this.load(url.href, true, { x: e.clientX, y: e.clientY });
  }

  isSoftUrl(url) {
    const p = url.pathname;
    if (p.startsWith('/assets/')) return false;
    if (/\.(pdf|png|jpe?g|webp|svg|zip|css|js|json|xml|txt)$/i.test(p)) return false;
    if (p === '/404.html' || p.endsWith('/404.html')) return false;
    return true;
  }

  async load(href, push, origin = null) {
    if (this.pending) return;
    if (!isSafeSameOriginHref(href)) return;
    this.pending = true;
    document.documentElement.classList.add('is-soft-nav');
    if (window.__oceanEngine?.ripple) {
      window.__oceanEngine.ripple(origin?.x, origin?.y);
    }
    let skeletonTimer = 0;
    let shownSkeleton = false;
    const osTrans = window.__osTransition;
    const targetUrl = new URL(href, location.href);
    const toProject = this.isProjectPath(targetUrl.pathname);
    const fromProject = this.isProjectPath(location.pathname);
    const direction = toProject ? 'to-project' : 'to-home';
    const useOsSpatial = !!osTrans && !systemReducedMotion() && (toProject || fromProject);
    let transPromise = null;
    try {
      if (useOsSpatial) {
        transPromise = osTrans.enter(direction, targetUrl.pathname, targetUrl.hash);
      } else {
        skeletonTimer = window.setTimeout(() => {
          shownSkeleton = true;
          this.showSkeleton(targetUrl.pathname);
        }, 180);
      }

      let fetchPath = targetUrl.pathname;
      let res = await fetch(fetchPath, { headers: { Accept: 'text/html' }, credentials: 'same-origin' });
      let html = res.ok ? await res.text() : '';
      let doc = html ? new DOMParser().parseFromString(html, 'text/html') : null;

      if ((!res.ok || !doc?.querySelector('.site')) && normalizePathname(fetchPath).endsWith('/')) {
        const fallbackPath = `${normalizePathname(fetchPath)}index.html`;
        res = await fetch(fallbackPath, { headers: { Accept: 'text/html' }, credentials: 'same-origin' });
        html = res.ok ? await res.text() : '';
        doc = html ? new DOMParser().parseFromString(html, 'text/html') : null;
      }

      clearTimeout(skeletonTimer);
      skeletonTimer = 0;

      if (!res.ok || !doc) {
        if (useOsSpatial) osTrans.abort();
        location.assign(href);
        return;
      }

      const nextSite = doc.querySelector('.site');
      const curSite = document.querySelector('.site');
      const nextOcean = doc.querySelector('[data-ocean]');
      if (!nextSite || !curSite || !nextOcean) {
        if (useOsSpatial) osTrans.abort();
        location.assign(href);
        return;
      }

      const fromPalette = window.__oceanCurrentPalette || readOceanPaletteFromCss();
      const fromFish = readTargetFishCount();

      const commitSwap = () => {
        curSite.replaceWith(document.importNode(nextSite, true));

        if (doc.body.dataset.universe) {
          document.body.dataset.universe = doc.body.dataset.universe;
        } else {
          delete document.body.dataset.universe;
        }
        if (doc.body.dataset.oceanFish) {
          document.body.dataset.oceanFish = doc.body.dataset.oceanFish;
        } else {
          delete document.body.dataset.oceanFish;
        }

        syncDocumentHead(doc);

        if (push) history.pushState({ soft: true }, '', href);
        this.currentDocKey = this.getDocKey(targetUrl);

        bootPage({
          animateOcean: true,
          oceanDuration: 1250,
          fromPalette,
          fromFish
        });

        if (targetUrl.hash) {
          this.scrollToHash(targetUrl.hash, 'auto');
          requestAnimationFrame(() => {
            this.scrollToHash(targetUrl.hash, 'auto');
          });
        } else {
          window.scrollTo(0, 0);
        }
      };

      if (useOsSpatial && transPromise) {
        await transPromise;
        commitSwap();
        await osTrans.reveal(direction);
      } else {
        const canViewTransition =
          !shownSkeleton &&
          !systemReducedMotion() &&
          typeof document.startViewTransition === 'function';

        if (canViewTransition) {
          document.documentElement.classList.add('is-vt');
          try {
            const vt = document.startViewTransition(() => {
              commitSwap();
            });
            await vt.updateCallbackDone.catch(() => {});
            vt.finished.finally(() => {
              document.documentElement.classList.remove('is-vt');
            });
          } catch {
            document.documentElement.classList.remove('is-vt');
            commitSwap();
          }
        } else {
          commitSwap();
          if (!systemReducedMotion()) {
            const nextMain = document.querySelector('.site main');
            if (nextMain) {
              nextMain.classList.add('is-page-enter');
              nextMain.addEventListener(
                'animationend',
                () => nextMain.classList.remove('is-page-enter'),
                { once: true }
              );
            }
          }
        }
      }
    } catch {
      if (useOsSpatial) osTrans.abort();
      location.assign(href);
    } finally {
      clearTimeout(skeletonTimer);
      this.pending = false;
      document.documentElement.classList.remove('is-soft-nav');
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  getProjectsCatalog();
  new OceanBoot();
  bootPage();
  new OsSpatialTransition();
  new SoftNav();
  new CommandPalette();
  new MiniTerminal();
});
