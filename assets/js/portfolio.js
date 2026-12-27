const LOCALE = document.documentElement.lang.startsWith('fr') ? 'fr' : 'en';

const I18N = {
  en: {
    projectFilterUi: {
      searchPlaceholder: 'Filter by tool…',
      searchAriaLabel: 'Filter projects by technology',
      filterChipsAriaLabel: 'Active filters (match all)',
      removeFilterChipAriaPrefix: 'Remove filter',
      filterByTagAriaPrefix: 'Filter by',
      sortFeatured: 'Featured',
      sortChrono: 'Recent',
      sortAriaLabel: 'Sort projects (Featured or Recent)',
      resultsCount: (n) => `${n} project${n === 1 ? '' : 's'}`,
      clearSearch: 'Clear search',
      clearFilters: 'Clear active filters',
      indexTitle: (n) => `${n} tools and languages`,
      notFound: (q) => `“${q}” is not in the showcase list`,
      notFoundGithub: 'Browse labs & coursework on GitHub ↗',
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
    commandPalette: {
      dialogLabel: 'Command palette',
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
      themeDark: 'Switch to dark mode (Sumi ink)',
      themeLight: 'Switch to light mode (Washi paper)',
      feedPond: 'Scatter food for koi',
      feedModeOn: 'Enable feed mode (F)',
      feedModeOff: 'Disable feed mode (F)',
      openTerminal: 'Open mini-terminal',
      footNav: '↑↓ navigate · ↵ open · Esc close'
    },
    projectToc: {
      label: 'On this page',
      toggle: 'Contents'
    },
    toast: {
      oceanPaused: 'Ocean paused · Space to resume',
      oceanResumed: 'Ocean resumed'
    },
    terminal: {
      dialogLabel: 'Interactive portfolio terminal',
      placeholder: 'Type a command (help, whoami, projects, feed, pause)…',
      welcome: 'melih@portfolio · type "help" for available commands · Tab to autocomplete · Esc to close',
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
        ['pause', 'Pause / resume the koi pond'],
        ['clear', 'Clear terminal output'],
        ['exit', 'Close terminal']
      ],
      whoamiLines: [
        'Melih CETINKAYA - Full-stack & distributed systems developer',
        'Master MIASHS · Grenoble, France',
        'Seeking a 1-year apprenticeship (Fall 2027) in software engineering & application architecture.',
        'GitHub: github.com/melih0132 · LinkedIn: linkedin.com/in/melih-ctk'
      ],
      cvOpening: 'Opening resume (PDF)…',
      contactLine: 'Email copied: m.ctk3201@gmail.com · scrolling to #contact',
      feedDone: 'Scattered golden pellets into the pond.',
      projectNotFound: (q) => `No project matching "${q}". Try "projects".`,
      openingProject: (title) => `Opening ${title}…`,
      filteringTech: (tech) => `Filtering projects by ${tech}…`
    },
    contactAside: {
      copy: 'Copy',
      copied: 'Copied ✓',
      projectDraft: (title) => `Hello Melih,\n\nI’m reaching out regarding your project "${title}".\n`
    },
    archBlueprint: {
      hint: 'Hover a node to inspect · click to filter projects',
      hintTouch: 'Tap a node to inspect · tap again to filter',
      hint3d: 'Drag to orbit · click a module to focus & trace flow · double-click to reset',
      hint3dTouch: 'Drag to orbit · tap a module to inspect & trace flow',
      filterCta: 'Filter projects →',
      modeAscii: 'ASCII',
      mode3d: '3D Iso',
      layers3d: 'Layers',
      trace3d: 'Trace',
      reset3d: 'Reset'
    },
    projectPager: {
      prev: '← Previous project',
      next: 'Next project →',
      discuss: 'Discuss this project',
      shot: 'Shot ↗'
    },
    aboutSkills: {
      hint: 'Select a technology to filter projects',
      hintTouch: 'Tap a technology to filter projects',
      filterCta: 'Filter →',
      more: (n) => `+${n}`
    }
  },
  fr: {
    projectFilterUi: {
      searchPlaceholder: 'Filtrer par outil…',
      searchAriaLabel: 'Filtrer les projets par technologie',
      filterChipsAriaLabel: 'Filtres actifs (intersection)',
      removeFilterChipAriaPrefix: 'Retirer le filtre',
      filterByTagAriaPrefix: 'Filtrer par',
      sortFeatured: 'Sélection',
      sortChrono: 'Récents',
      sortAriaLabel: 'Trier les projets (Sélection ou Récents)',
      resultsCount: (n) => `${n} projet${n === 1 ? '' : 's'}`,
      clearSearch: 'Effacer la saisie',
      clearFilters: 'Effacer les filtres actifs',
      indexTitle: (n) => `${n} outils et langages`,
      notFound: (q) => `« ${q} » ne figure pas dans les projets vitrines`,
      notFoundGithub: 'Voir les labs & TP sur GitHub ↗',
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
    commandPalette: {
      dialogLabel: 'Palette de commandes',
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
      themeDark: 'Passer en mode sombre (encre sumi)',
      themeLight: 'Passer en mode clair (papier washi)',
      feedPond: 'Nourrir les koïs',
      feedModeOn: 'Activer le mode nourrir (F)',
      feedModeOff: 'Quitter le mode nourrir (F)',
      openTerminal: 'Ouvrir le mini-terminal',
      footNav: '↑↓ naviguer · ↵ ouvrir · Esc fermer'
    },
    projectToc: {
      label: 'Sur cette page',
      toggle: 'Sommaire'
    },
    toast: {
      oceanPaused: 'Océan en pause · Espace pour reprendre',
      oceanResumed: 'Océan relancé'
    },
    terminal: {
      dialogLabel: 'Terminal interactif du portfolio',
      placeholder: 'Tapez une commande (help, whoami, projects, feed, pause)…',
      welcome: 'melih@portfolio · tapez « help » pour la liste des commandes · Tab pour compléter · Esc pour fermer',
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
        ['pause', 'Mettre en pause / relancer l’étang'],
        ['clear', 'Effacer le terminal'],
        ['exit', 'Fermer le terminal']
      ],
      whoamiLines: [
        'Melih CETINKAYA - Développeur full stack & architectures distribuées',
        'Master MIASHS · Grenoble, France',
        'Recherche une alternance d’un an (rentrée 2027) en ingénierie logicielle et architecture applicative.',
        'GitHub : github.com/melih0132 · LinkedIn : linkedin.com/in/melih-ctk'
      ],
      cvOpening: 'Ouverture du CV (PDF)…',
      contactLine: 'Email copié : m.ctk3201@gmail.com · défilement vers #contact',
      feedDone: 'Pétales dorés semés dans l’étang.',
      projectNotFound: (q) => `Aucun projet correspondant à « ${q} ». Essayez « projects ».`,
      openingProject: (title) => `Ouverture de ${title}…`,
      filteringTech: (tech) => `Filtrage des projets par ${tech}…`
    },
    contactAside: {
      copy: 'Copier',
      copied: 'Copié ✓',
      projectDraft: (title) => `Bonjour Melih,\n\nJe vous contacte au sujet de votre projet « ${title} ».\n`
    },
    archBlueprint: {
      hint: 'Survolez un nœud pour inspecter · cliquez pour filtrer les projets',
      hintTouch: 'Touchez un nœud pour inspecter · retouchez pour filtrer',
      hint3d: 'Glissez pour pivoter · cliquez un module pour inspecter & tracer · double-clic réinit.',
      hint3dTouch: 'Glissez pour pivoter · touchez un module pour inspecter & tracer',
      filterCta: 'Filtrer les projets →',
      modeAscii: 'ASCII',
      mode3d: '3D Iso',
      layers3d: 'Couches',
      trace3d: 'Flux',
      reset3d: 'Réinit.'
    },
    projectPager: {
      prev: '← Projet précédent',
      next: 'Projet suivant →',
      discuss: 'Discuter de ce projet',
      shot: 'Capture ↗'
    },
    aboutSkills: {
      hint: 'Choisissez un outil pour voir les projets associés',
      hintTouch: 'Touchez un outil pour voir les projets associés',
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
  contactForm: I18N[LOCALE].contactForm,
  spotlight: I18N[LOCALE].spotlight
};

const OCEAN_POWER_KEY = 'ocean-power-save';
const BLUE_FISH_DARK = [
  [86, 168, 240],
  [124, 196, 255],
  [52, 128, 214],
  [98, 182, 232],
  [148, 212, 255]
];
const BLUE_FISH_LIGHT = [
  [36, 108, 196],
  [58, 134, 214],
  [28, 86, 164],
  [48, 124, 192],
  [72, 148, 220]
];

const THEME_STORAGE_KEY = 'portfolio-theme';

function readThemePref() {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY);
    if (v === 'dark' || v === 'light') return v;
  } catch {}
  return 'light';
}

function getEffectiveColorScheme() {
  const attr = document.documentElement.dataset.theme;
  if (attr === 'dark' || attr === 'light') return attr;
  return readThemePref();
}

function applyTheme(nextTheme, { animate = true, origin = null } = {}) {
  const theme = nextTheme === 'dark' ? 'dark' : 'light';
  const prevPalette = window.__oceanCurrentPalette || readOceanPaletteFromCss();
  const commit = () => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}

    const metaColor = document.querySelector('meta[name="theme-color"]');
    if (metaColor) metaColor.setAttribute('content', theme === 'dark' ? '#111316' : '#f5f0e6');
    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaScheme) metaScheme.setAttribute('content', theme);

    syncThemeToggleButtons();

    const targetPalette = readOceanPaletteFromCss();
    if (window.__oceanEngine) {
      if (origin && typeof window.__oceanEngine.ripple === 'function') {
        window.__oceanEngine.ripple(origin.x, origin.y);
      }
      syncOceanAtmosphere({
        animate,
        duration: 500,
        preserveFishCount: true,
        fromPalette: prevPalette,
        toPalette: targetPalette
      });
    }

    const threePal = readThreeScenesPalette();
    if (window.__arch3DInstances) {
      window.__arch3DInstances.forEach((inst) => inst.setPalette?.(threePal));
    }
  };

  const canThemeVt =
    animate &&
    origin &&
    !systemReducedMotion() &&
    typeof document.startViewTransition === 'function' &&
    !document.documentElement.classList.contains('is-project-dive') &&
    !document.documentElement.classList.contains('is-vt');

  if (canThemeVt) {
    const root = document.documentElement;
    const x = typeof origin.x === 'number' ? origin.x : window.innerWidth / 2;
    const y = typeof origin.y === 'number' ? origin.y : 0;
    const maxR = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    root.style.setProperty('--theme-x', `${x}px`);
    root.style.setProperty('--theme-y', `${y}px`);
    root.style.setProperty('--theme-r', `${Math.ceil(maxR)}px`);
    root.classList.add('is-theme-vt');
    try {
      const vt = document.startViewTransition(() => commit());
      vt.finished.finally(() => {
        root.classList.remove('is-theme-vt');
        root.style.removeProperty('--theme-x');
        root.style.removeProperty('--theme-y');
        root.style.removeProperty('--theme-r');
      });
      return;
    } catch {
      root.classList.remove('is-theme-vt');
      root.style.removeProperty('--theme-x');
      root.style.removeProperty('--theme-y');
      root.style.removeProperty('--theme-r');
    }
  }

  if (animate && !systemReducedMotion()) {
    document.documentElement.classList.add('is-theme-switching');
    window.clearTimeout(window.__themeSwitchTimer);
    window.__themeSwitchTimer = window.setTimeout(() => {
      document.documentElement.classList.remove('is-theme-switching');
    }, 420);
  }
  commit();
}

function toggleTheme(origin = null) {
  const next = getEffectiveColorScheme() === 'dark' ? 'light' : 'dark';
  applyTheme(next, { animate: true, origin });
  return next;
}

function syncThemeToggleButtons() {
  const isDark = getEffectiveColorScheme() === 'dark';
  const isFr = currentLocale() === 'fr';
  const label = isDark
    ? isFr
      ? 'Passer en mode clair'
      : 'Switch to light mode'
    : isFr
      ? 'Passer en mode sombre'
      : 'Switch to dark mode';
  document.querySelectorAll('.header__theme-btn').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.textContent = isDark ? '◐' : '◑';
  });
}

function ensureHeaderThemeToggle(signal) {
  const makeBtn = (extraClass = '') => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = extraClass ? `header__theme-btn ${extraClass}` : 'header__theme-btn';
    btn.addEventListener(
      'click',
      (e) => {
        const isKeyboard = !e.clientX && !e.clientY;
        const rect = btn.getBoundingClientRect();
        const origin = isKeyboard
          ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
          : { x: e.clientX, y: e.clientY };
        toggleTheme(origin);
      },
      { signal }
    );
    return btn;
  };

  const headerContent = document.querySelector('.header__content');
  if (headerContent) {
    const langList = headerContent.querySelector('.header__lang');
    if (langList && !langList.querySelector('.header__lang-theme')) {
      const li = document.createElement('li');
      li.className = 'header__lang-theme';
      li.appendChild(makeBtn());
      langList.appendChild(li);
    }
    if (!headerContent.querySelector('.header__theme-btn--mobile')) {
      const toggleBtn = headerContent.querySelector('.header__toggle');
      const mobileBtn = makeBtn('header__theme-btn--mobile');
      if (toggleBtn) headerContent.insertBefore(mobileBtn, toggleBtn);
      else headerContent.appendChild(mobileBtn);
    }
  }

  syncThemeToggleButtons();
}

function toggleOceanFeedMode() {
  if (!isDesktopKeyboardEnv()) return false;
  const engine = window.__oceanEngine;
  if (!engine || typeof engine.setFeedMode !== 'function' || isOceanEffectivelyStill() || isOceanPaused()) {
    return false;
  }
  const next = !engine.isFeedMode();
  engine.setFeedMode(next);
  document.documentElement.classList.toggle('ocean-feed-mode', next);
  if (next) {
    engine.scatterFood(undefined, undefined, 4);
  }
  return next;
}
const CONTACT_EMAIL = 'm.ctk3201@gmail.com';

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

function softNavigateTo(href) {
  if (!href || !isSafeSameOriginHref(href)) return;
  const a = document.createElement('a');
  a.href = href;
  document.body.appendChild(a);
  a.click();
  a.remove();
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

function applyOceanPowerSave(enabled) {
  const engine = window.__oceanEngine;
  if (engine && typeof engine.setPowerSave === 'function') {
    engine.setPowerSave(enabled);
  }
  document.documentElement.classList.toggle('ocean-power-save', enabled);
}

function toggleOceanPowerSave() {
  if (systemReducedMotion()) return readOceanPowerPref();
  const next = !readOceanPowerPref();
  writeOceanPowerPref(next);
  applyOceanPowerSave(next);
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
          return data;
        }
        window.__projectsCatalogPromise = null;
        return null;
      })
      .catch(() => {
        window.__projectsCatalogPromise = null;
        return null;
      });
  }
  return window.__projectsCatalogPromise;
}

class ProjectFilters {
  constructor() {
    this.projectList = document.querySelector('.projects-list');
    this.projectCards = document.querySelectorAll('.project-card');
    this.filterContainer = document.querySelector('.projects-filters');
    this.activeFilters = new Map();
    this.expressMode = false;
    this.expressIds = new Set(['smarthome-lite', 'shared-ia', 'heva']);
    this.projectTechs = new Map(); // Stocker les technologies de chaque projet
    this.projectsMeta = new Map();
    this.sortMode = 'featured'; // 'featured' | 'chrono'
    this.destroyed = false;
    this.loadToken = 0;
    this._flipAnims = [];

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
    
    this.ready = this.init();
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
          order: typeof project.order === 'number' ? project.order : idx,
          githubOnly: !!project.githubOnly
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
          order: Number.isFinite(attrOrder) ? attrOrder : domIdx,
          githubOnly: card.querySelector('.project-link[target="_blank"]') !== null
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

    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'projects-filters-search__clear';
    clearBtn.textContent = '✕';
    clearBtn.hidden = true;
    clearBtn.setAttribute('aria-label', ui.clearSearch || 'Clear search');
    clearBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (input.value.trim().length > 0) {
        input.value = '';
        this.searchHighlightIndex = -1;
        this.closeSearchSuggestions();
        this.syncSearchClearBtn();
        input.focus();
      } else if (this.activeFilters.size > 0 || this.expressMode) {
        this.resetSearchFilter();
      }
    });
    this.searchClearBtn = clearBtn;

    const listId = 'projects-filter-suggestions';
    const list = document.createElement('ul');
    list.id = listId;
    list.className = 'projects-filters-search__list';
    list.setAttribute('role', 'listbox');
    list.hidden = true;
    input.setAttribute('aria-controls', listId);

    const searchIcon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    searchIcon.setAttribute('class', 'projects-filters-search__icon');
    searchIcon.setAttribute('viewBox', '0 0 24 24');
    searchIcon.setAttribute('fill', 'none');
    searchIcon.setAttribute('stroke', 'currentColor');
    searchIcon.setAttribute('stroke-width', '1.8');
    searchIcon.setAttribute('stroke-linecap', 'round');
    searchIcon.setAttribute('stroke-linejoin', 'round');
    searchIcon.setAttribute('aria-hidden', 'true');
    searchIcon.innerHTML = '<circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.2" y2="16.2"></line>';

    inner.appendChild(searchIcon);
    inner.appendChild(input);
    inner.appendChild(clearBtn);
    inner.appendChild(list);
    wrap.appendChild(inner);

    const sortBtn = document.createElement('button');
    sortBtn.type = 'button';
    sortBtn.className = 'projects-sort-btn';
    sortBtn.setAttribute('data-sort-mode', this.sortMode);
    sortBtn.setAttribute('aria-label', ui.sortAriaLabel || 'Sort projects');
    this.renderSortBtnContent(sortBtn, ui);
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
      if (key === '__express__') {
        this.expressMode = false;
        this.renderFilterChips();
        this.syncAllButtonState();
        this.syncCardTagStates();
        this.filterProjects();
        return;
      }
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
      this.syncSearchClearBtn();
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

  syncSearchClearBtn() {
    if (!this.searchClearBtn || !this.searchInput) return;
    const ui = uiStrings().projectFilterUi || {};
    const hasText = this.searchInput.value.trim().length > 0;
    const hasFilters = this.activeFilters.size > 0 || this.expressMode;
    this.searchClearBtn.hidden = !hasText && !hasFilters;
    const label = hasText
      ? ui.clearSearch || 'Clear search'
      : ui.clearFilters || 'Clear active filters';
    this.searchClearBtn.setAttribute('aria-label', label);
    this.searchClearBtn.title = label;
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
      const xIcon = document.createElement('span');
      xIcon.className = 'projects-filters-search__empty-x';
      xIcon.setAttribute('aria-hidden', 'true');
      xIcon.textContent = '✕';
      const msgSpan = document.createElement('span');
      msgSpan.textContent = msg;
      empty.append(xIcon, msgSpan);
      this.searchList.appendChild(empty);

      const fallback = document.createElement('li');
      fallback.className = 'projects-filters-search__fallback';
      const fallbackLink = document.createElement('a');
      fallbackLink.href = 'https://github.com/melih0132/all-my-projects';
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noreferrer';
      fallbackLink.textContent = ui.notFoundGithub || 'Browse labs & coursework on GitHub ↗';
      fallback.appendChild(fallbackLink);
      this.searchList.appendChild(fallback);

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
      const num = document.createElement('span');
      num.className = 'projects-filters-search__num';
      num.textContent = this.activeFilters.has(m.key) ? '✓' : String(m.count);
      right.append(num);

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
  }

  closeSearchSuggestions() {
    if (!this.searchList || !this.searchInput) {
      return;
    }
    this.searchList.hidden = true;
    this.searchInput.setAttribute('aria-expanded', 'false');
    this.searchInput.removeAttribute('aria-activedescendant');
    this.searchWrap?.classList.remove('is-not-found');
    this.searchHighlightIndex = -1;
  }

  renderFilterChips() {
    if (!this.chipsWrap) {
      return;
    }
    this.chipsWrap.innerHTML = '';
    if (this.activeFilters.size === 0 && !this.expressMode) {
      this.chipsWrap.hidden = true;
      return;
    }
    this.chipsWrap.hidden = false;
    const ui = uiStrings().projectFilterUi || {};
    const prefix = ui.removeFilterChipAriaPrefix || 'Remove filter';
    if (this.expressMode) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'projects-filters-chip projects-filters-chip--express';
      chip.setAttribute('data-filter-key', '__express__');
      const label = currentLocale() === 'fr' ? 'Sélection · 3 projets phares' : 'Selection · 3 featured projects';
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
    }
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
          this.expressMode = false;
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

  cancelFlipAnimations() {
    if (!this._flipAnims || !this._flipAnims.length) return;
    this._flipAnims.forEach(({ anim, card }) => {
      try {
        anim.cancel();
      } catch {}
      card?.classList.remove('is-flipping');
    });
    this._flipAnims = [];
  }

  runGridTransition(mutate) {
    if (!this.projectList) {
      mutate();
      return;
    }

    const token = (this._reflowToken = (this._reflowToken || 0) + 1);
    if (this._reflowTimer) {
      clearTimeout(this._reflowTimer);
      this._reflowTimer = 0;
    }

    this.cancelFlipAnimations();
    this.projectList.classList.remove('is-reflow-out');

    const canFlip =
      !systemReducedMotion() &&
      typeof Element.prototype.animate === 'function';

    if (!canFlip) {
      mutate();
      return;
    }

    if (window.__oceanEngine?.ripple) {
      const listRect = this.projectList.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      window.__oceanEngine.ripple(
        listRect.left + listRect.width * 0.5,
        Math.max(80, Math.min(vh * 0.55, listRect.top + 120))
      );
    }

    // FIRST: capture bounding boxes of currently visible cards
    const prevRects = new Map();
    Array.from(this.projectList.children).forEach((el) => {
      if (el.classList.contains('project-card') && !el.classList.contains('filtered-out')) {
        prevRects.set(el, el.getBoundingClientRect());
      }
    });

    // Mutate DOM (filter / sort / bento toggle)
    mutate();
    if (this.destroyed || token !== this._reflowToken) return;

    const visibleCards = Array.from(this.projectList.children).filter(
      (el) => el.classList.contains('project-card') && !el.classList.contains('filtered-out')
    );

    const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
    let enterIdx = 0;

    // LAST, INVERT, PLAY
    visibleCards.forEach((card) => {
      card.classList.remove('is-filter-enter');
      card.classList.add('is-in', 'is-revealed');
      card.style.removeProperty('--reveal-delay');
      card.style.animationDelay = '';

      const prev = prevRects.get(card);
      if (prev) {
        const next = card.getBoundingClientRect();
        const dx = Math.max(-360, Math.min(360, prev.left - next.left));
        const dy = Math.max(-360, Math.min(360, prev.top - next.top));
        const sx = next.width > 0 ? prev.width / next.width : 1;
        const sy = next.height > 0 ? prev.height / next.height : 1;
        const moved = Math.hypot(dx, dy) > 1;
        const resized = Math.abs(sx - 1) > 0.04 || Math.abs(sy - 1) > 0.04;

        if (moved || resized) {
          card.classList.add('is-flipping');
          const fromTransform = resized
            ? `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${Math.max(0.75, Math.min(1.35, sx)).toFixed(3)}, ${Math.max(0.75, Math.min(1.35, sy)).toFixed(3)})`
            : `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
          const anim = card.animate(
            [
              { transform: fromTransform },
              { transform: 'translate3d(0, 0, 0) scale(1, 1)' }
            ],
            {
              duration: 560,
              easing: ease
            }
          );
          const entry = { anim, card };
          this._flipAnims.push(entry);
          const cleanup = () => {
            card.classList.remove('is-flipping');
            this._flipAnims = this._flipAnims.filter((item) => item !== entry);
          };
          anim.onfinish = cleanup;
          anim.oncancel = cleanup;
        }
      } else {
        card.classList.add('is-flipping');
        const delay = Math.min(enterIdx, 6) * 35;
        enterIdx += 1;
        const anim = card.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 14px, 0) scale(0.985)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
          ],
          {
            duration: 460,
            delay,
            easing: ease,
            fill: 'backwards'
          }
        );
        const entry = { anim, card };
        this._flipAnims.push(entry);
        const cleanup = () => {
          card.classList.remove('is-flipping');
          this._flipAnims = this._flipAnims.filter((item) => item !== entry);
        };
        anim.onfinish = cleanup;
        anim.oncancel = cleanup;
      }
    });
  }

  renderSortBtnContent(btn, ui) {
    const label =
      this.sortMode === 'featured'
        ? ui.sortFeatured || 'Featured'
        : ui.sortChrono || 'Chronological';
    btn.textContent = label;
  }

  applySortOrder(animate = false) {
    if (!this.projectList) return;
    const ui = uiStrings().projectFilterUi || {};
    if (this.sortBtn) {
      this.sortBtn.setAttribute('data-sort-mode', this.sortMode);
      this.renderSortBtnContent(this.sortBtn, ui);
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
        if (!!metaA.githubOnly !== !!metaB.githubOnly) {
          return metaA.githubOnly ? 1 : -1;
        }
        if (!metaA.githubOnly && !metaB.githubOnly) {
          return metaB.order - metaA.order;
        }
      }
      return metaB.order - metaA.order;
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
    const useBento =
      this.activeFilters.size === 0 &&
      !this.expressMode &&
      this.sortMode === 'featured';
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
      if (this.activeFilters.size === 0 && !this.expressMode) {
        allBtn.classList.add('active');
      } else {
        allBtn.classList.remove('active');
      }
    }
    this.syncSearchClearBtn();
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
        const title = card.querySelector('.project-title')?.dataset.title || card.querySelector('.project-title')?.textContent?.trim();
        if (title) projects.push(title);
      }
    });
    return { key, label, projects };
  }

  activateExpressTour() {
    const run = () => {
      this.activeFilters.clear();
      this.expressMode = true;
      if (this.searchInput) this.searchInput.value = '';
      this.closeSearchSuggestions();
      this.syncAllButtonState();
      this.renderFilterChips();
      this.syncCardTagStates();
      this.syncUrlParams();
      this.filterProjects(false);
      this.projectCards.forEach((card) => {
        if (!card.classList.contains('filtered-out')) {
          card.classList.add('is-in', 'is-revealed');
        }
      });
    };
    if (!this.chipsWrap) {
      document.addEventListener('portfolio:filters-ready', run, { once: true });
      return;
    }
    run();
  }

  filterSingleTech(filterKey, displayLabel) {
    if (!filterKey) return;
    const { key, label } = this.resolveFilterLabel(displayLabel || filterKey);
    this.expressMode = false;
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
    this.expressMode = false;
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
    this.expressMode = false;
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

  cardMatchesActiveState(card, keys) {
    if (this.expressMode) {
      const id = card.getAttribute('data-project-id') || '';
      return this.expressIds.has(id);
    }
    return keys.length === 0 || keys.every((k) => this.cardMatchesSingleFilter(card, k));
  }

  filterProjects(animate = true) {
    const keys = Array.from(this.activeFilters.keys());
    const shouldAnimate = animate && !systemReducedMotion();
    let visibleCount = 0;

    this.projectCards.forEach((card) => {
      if (card.closest('.projects__btn-container')) return;
      if (this.cardMatchesActiveState(card, keys)) {
        visibleCount++;
      }
    });

    const applyFilterDom = () => {
      this.projectCards.forEach((card) => {
        if (card.closest('.projects__btn-container')) {
          return;
        }
        const match = this.cardMatchesActiveState(card, keys);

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
    const formatter = ui.resultsCount || ((n) => `${n}`);
    this.resultsCountEl.textContent = formatter(count);
  }

  destroy() {
    this.destroyed = true;
    this.loadToken += 1;
    this.cancelFlipAnimations();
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
      title = card.querySelector('.project-title')?.dataset.title || card.querySelector('.project-title')?.textContent?.trim() || '';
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
        this.form.reset();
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
    setTimeout(() => {
      messageElement.classList.add('fade-out');
      setTimeout(() => {
        messageElement.remove();
      }, 400);
    }, CONFIG.messageDisplayTime - 400);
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
      this.textEl.textContent = (isTouch ? ui.hintTouch : ui.hint) || 'Select a technology to filter projects';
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
        this.textEl.appendChild(document.createTextNode(` - ${shown}${extra}`));
        this.textEl.title = `${displayName} - ${projects.join(', ')}`;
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
          const target = document.getElementById('projects');
          if (target) smoothScrollToTarget(target);
        },
        { signal: this.signal }
      );

      chip.replaceWith(btn);
    });
  }
}

class ContactAside {
  constructor(signal) {
    const clocks = document.querySelectorAll('[data-local-clock]');
    if (clocks.length) {
      const locale = currentLocale() === 'fr' ? 'fr-FR' : 'en-GB';
      const fmt = new Intl.DateTimeFormat(locale, {
        timeZone: 'Europe/Paris',
        hour: '2-digit',
        minute: '2-digit'
      });
      const updateClock = () => {
        const now = new Date();
        const text = fmt.format(now);
        const iso = now.toISOString();
        clocks.forEach((clock) => {
          clock.textContent = text;
          clock.setAttribute('datetime', iso);
        });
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
          btn.textContent = ui.copied || 'Copied ✓';
          btn.classList.add('is-copied');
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
      this.panel.setAttribute('role', 'dialog');
      this.panel.setAttribute('aria-modal', 'true');
      const setPanelOpen = (open, restoreFocus = false) => {
        this.panel.classList.toggle('is-open', open);
        this.toggle.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('nav-open', open);
        if (open) {
          const firstLink = this.panel.querySelector('a, button');
          if (firstLink instanceof HTMLElement) {
            requestAnimationFrame(() => firstLink.focus());
          }
        } else if (restoreFocus) {
          this.toggle.focus();
        }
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
    let lastSectionId = null;
    let lastWakeAt = 0;
    const triggerSectionWake = (sectionId) => {
      if (isOceanEffectivelyStill() || isOceanPaused()) return;
      const engine = window.__oceanEngine;
      if (!engine || typeof engine.ripple !== 'function') return;
      const now = performance.now();
      if (now - lastWakeAt < 650) return;
      lastWakeAt = now;
      const vw = window.innerWidth || 1200;
      const vh = window.innerHeight || 800;
      const coords =
        sectionId === 'projects'
          ? [vw * 0.14, vh * 0.36]
          : sectionId === 'about'
            ? [vw * 0.86, vh * 0.48]
            : [vw * 0.18, vh * 0.62];
      engine.ripple(coords[0], coords[1]);
      if (typeof engine.lure === 'function') {
        engine.lure(coords[0], coords[1]);
      }
    };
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
        if (bestId && bestRatio > 0) {
          this.setNavActiveByHash(`#${bestId}`);
          if (bestId !== lastSectionId) {
            if (lastSectionId !== null || window.scrollY > 120) {
              triggerSectionWake(bestId);
            }
            lastSectionId = bestId;
          }
        } else {
          this.clearNavActive();
          lastSectionId = null;
        }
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
        smoothScrollToTarget(0);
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
  const rootCs = getComputedStyle(document.documentElement);
  const beni = parseCssHexToRgb(cs.getPropertyValue('--koi-beni'), [201, 58, 66]);
  const shiro = parseCssHexToRgb(cs.getPropertyValue('--koi-shiro'), [232, 220, 200]);
  const orange = parseCssHexToRgb(cs.getPropertyValue('--koi-orange'), [232, 144, 64]);
  const kin = parseCssHexToRgb(cs.getPropertyValue('--koi-kin'), [212, 160, 90]);
  const fallbackFish = getEffectiveColorScheme() === 'light' ? BLUE_FISH_LIGHT : BLUE_FISH_DARK;
  const koiRgb = [
    parseCssHexToRgb(rootCs.getPropertyValue('--fish-1'), fallbackFish[0]),
    parseCssHexToRgb(rootCs.getPropertyValue('--fish-2'), fallbackFish[1]),
    parseCssHexToRgb(rootCs.getPropertyValue('--fish-3'), fallbackFish[2]),
    parseCssHexToRgb(rootCs.getPropertyValue('--fish-4'), fallbackFish[3]),
    parseCssHexToRgb(rootCs.getPropertyValue('--fish-5'), fallbackFish[4])
  ];
  const waterTint = parseCssHexToRgb(rootCs.getPropertyValue('--water-tint'), koiRgb[0]);
  const wakeRgb = [
    Math.round(waterTint[0] * 0.65 + kin[0] * 0.35),
    Math.round(waterTint[1] * 0.65 + kin[1] * 0.35),
    Math.round(waterTint[2] * 0.65 + kin[2] * 0.35)
  ];
  return {
    accents: [rgbToHex(beni), rgbToHex(shiro), rgbToHex(kin), rgbToHex(orange)],
    bubbleRgb: [
      Math.round((shiro[0] + waterTint[0]) / 2),
      Math.round((shiro[1] + waterTint[1]) / 2),
      Math.round((shiro[2] + waterTint[2]) / 2)
    ],
    koiRgb,
    wakeRgb
  };
}

function readOceanPaletteFromCss() {
  const universe = document.body?.dataset?.universe || '';
  if (universe) return readOceanPaletteForUniverse(universe);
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
      koiRgb: palette.koiRgb,
      wakeRgb: palette.wakeRgb,
      scheme: getEffectiveColorScheme()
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
    const wakeRgb =
      fromPalette.wakeRgb && toPalette.wakeRgb
        ? lerpRgb(fromPalette.wakeRgb, toPalette.wakeRgb, t)
        : toPalette.wakeRgb;
    applyOceanPalette(
      { accents, bubbleRgb, koiRgb, wakeRgb },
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

class OceanQuietZones {
  constructor(signal) {
    const engine = window.__oceanEngine;
    if (!engine || typeof engine.setQuietZones !== 'function') return;
    const selector = '.header, .hero__lead, .hero__links, .projects-toolbar, .projects-ledger-head, .project-card, .project-hero, .footer, .arch-ascii-box, .contact-panel';
    let frame = 0;
    const sync = () => {
      frame = 0;
      if (document.documentElement.classList.contains('pond-contemplation')) {
        engine.setQuietZones([]);
        return;
      }
      const zones = [];
      document.querySelectorAll(selector).forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width < 8 || rect.height < 8) return;
        if (rect.bottom < 0 || rect.top > window.innerHeight || rect.right < 0 || rect.left > window.innerWidth) return;
        const pad = 8;
        zones.push({
          x: rect.left - pad,
          y: rect.top - pad,
          w: rect.width + pad * 2,
          h: rect.height + pad * 2
        });
      });
      engine.setQuietZones(zones);
    };
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(sync);
    };
    window.__syncOceanQuietZones = sync;
    sync();
    window.addEventListener('scroll', schedule, { passive: true, signal });
    window.addEventListener('resize', schedule, { passive: true, signal });
    document.addEventListener('animationend', schedule, { signal });
    if (document.fonts?.ready) document.fonts.ready.then(schedule);
    const resizeObserver = new ResizeObserver(schedule);
    document.querySelectorAll(selector).forEach((el) => resizeObserver.observe(el));
    signal.addEventListener('abort', () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      engine.setQuietZones([]);
    });
  }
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
      fishCount,
      transparent: true,
      scheme: getEffectiveColorScheme()
    });
    syncOceanAtmosphere();
    const powerOn = systemReducedMotion() || readOceanPowerPref();
    applyOceanPowerSave(powerOn);

    if (typeof window.matchMedia === 'function') {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onSchemeChange = () => {
        const targetPalette = readOceanPaletteFromCss();
        syncOceanAtmosphere({
          animate: true,
          duration: 380,
          preserveFishCount: true,
          fromPalette: window.__oceanCurrentPalette || targetPalette,
          toPalette: targetPalette
        });
        const threePal = readThreeScenesPalette();
        if (window.__arch3DInstances) {
          window.__arch3DInstances.forEach((inst) => inst.setPalette?.(threePal));
        }
      };
      if (typeof mq.addEventListener === 'function') mq.addEventListener('change', onSchemeChange);
      else mq.addListener(onSchemeChange);
    }
  }
}

class ScrollReveal {
  constructor(signal) {
    this.observer = null;
    this.timers = new Set();
    const selectors = [
      '.project-card',
      '.about-timeline__item',
      '.skills-group',
      '.project-block'
    ];
    const nodes = Array.from(document.querySelectorAll(selectors.join(', ')));
    const galleryPlates = Array.from(document.querySelectorAll('.project-gallery figure'));
    if (!nodes.length && !galleryPlates.length) return;

    nodes.forEach((el) => el.classList.add('scroll-reveal'));
    galleryPlates.forEach((el) => el.classList.add('gallery-curtain'));

    if (systemReducedMotion() || typeof IntersectionObserver !== 'function') {
      [...nodes, ...galleryPlates].forEach((el) => el.classList.add('is-in', 'is-revealed'));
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
    const stepMs = compact ? 55 : 80;
    const maxSteps = 3;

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
      const rect = el.getBoundingClientRect();
      if (rect.bottom <= 0) {
        el.classList.add('is-in', 'is-revealed');
        return;
      }
      this.observer.observe(el);
    });

    if (galleryPlates.length) {
      const revealPlate = (fig, delayMs = 0) => {
        if (fig.classList.contains('is-in')) return;
        const img = fig.querySelector('img');
        let done = false;
        const trigger = () => {
          if (done) return;
          done = true;
          requestAnimationFrame(() => revealNow(fig, delayMs));
        };
        if (img) {
          img.loading = 'eager';
          if (!img.complete || img.naturalWidth === 0) {
            img.addEventListener('load', trigger, { once: true, signal });
            img.addEventListener('error', trigger, { once: true, signal });
            const fallback = window.setTimeout(trigger, 600);
            this.timers.add(fallback);
            return;
          }
        }
        trigger();
      };

      this.galleryObserver = new IntersectionObserver(
        (entries) => {
          const incoming = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top || a.boundingClientRect.left - b.boundingClientRect.left);
          incoming.forEach((entry, idx) => {
            revealPlate(entry.target, Math.min(idx, 2) * 90);
            this.galleryObserver?.unobserve(entry.target);
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
      );

      galleryPlates.forEach((fig) => {
        const rect = fig.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          revealPlate(fig, 0);
          return;
        }
        this.galleryObserver.observe(fig);
      });
    }

    signal.addEventListener('abort', () => {
      if (this.observer) this.observer.disconnect();
      this.observer = null;
      if (this.galleryObserver) this.galleryObserver.disconnect();
      this.galleryObserver = null;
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
          (t.closest('input, textarea, select, button, a, summary, [role="button"], [role="tab"], [role="option"], [contenteditable="true"]') ||
            t.isContentEditable)
        ) {
          return;
        }
        if (document.body.classList.contains('cmd-palette-open')) return;
        if (document.body.classList.contains('spotlight-open')) return;
        if (document.body.classList.contains('mini-term-open')) return;
        if (document.body.classList.contains('nav-open')) return;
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
    this.backdrop.setAttribute('aria-label', uiStrings().spotlight?.close || 'Close');

    this.panel = document.createElement('div');
    this.panel.className = 'cmd-palette__panel';

    this.input = document.createElement('input');
    this.input.type = 'search';
    this.input.className = 'cmd-palette__input';
    this.input.autocomplete = 'off';
    this.input.spellcheck = false;
    this.input.setAttribute('role', 'combobox');
    this.input.setAttribute('aria-autocomplete', 'list');
    this.input.setAttribute('aria-controls', 'cmd-palette-list');
    this.input.setAttribute('aria-expanded', 'true');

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
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      this.input.focus();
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
        const title = card.querySelector('.project-title')?.dataset.title || card.querySelector('.project-title')?.textContent?.trim();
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

    const isDarkTheme = getEffectiveColorScheme() === 'dark';
    items.push({
      group: ui.actions,
      label: isDarkTheme ? ui.themeLight || 'Switch to light mode' : ui.themeDark || 'Switch to dark mode',
      meta: isDarkTheme ? '◐' : '◑',
      action: 'toggle-theme',
      keywords: 'theme dark light sombre clair mode night washi sumi'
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
    if (item.action === 'toggle-theme') {
      this.close();
      toggleTheme();
      return;
    }
    if (item.action === 'copy-email') {
      this.close();
      copyToClipboard(CONTACT_EMAIL);
      return;
    }
    if (item.action === 'filter-tech' && item.techKey) {
      this.close();
      if (window.__projectFilters) {
        window.__projectFilters.applyTechFromSearch(item.techKey, item.techLabel);
        const target = document.getElementById('projects');
        if (target) smoothScrollToTarget(target);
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
      const allowedExternal =
        isSafeHttpsHref(item.href, { hosts: ['github.com', 'www.linkedin.com', 'linkedin.com'] }) ||
        isSafeSameOriginHref(item.href);
      if (!allowedExternal) return;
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

    this.panel.append(this.img, this.caption);
    this.root.append(this.backdrop, this.counter, this.prevBtn, this.panel, this.nextBtn, this.closeBtn);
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
      if (this.closeTimer) {
        clearTimeout(this.closeTimer);
        this.closeTimer = 0;
      }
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
      if (this.open) return;
      this.closeTimer = 0;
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

    if (this.closeTimer) clearTimeout(this.closeTimer);
    this.closeTimer = window.setTimeout(finish, 420);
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
    toggle.setAttribute('aria-label', ui.toggle);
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

    const back = document.createElement('a');
    back.className = 'project-toc__back';
    back.href = '/' + currentLocale() + '/#projects';
    back.textContent = currentLocale() === 'fr' ? '← Projets' : '← Projects';
    nav.append(back, toggle, list);

    body.insertBefore(nav, body.firstChild);

    const setOpen = (open) => {
      if (open && nav.getBoundingClientRect().bottom + list.children.length * 48 > innerHeight) {
        smoothScrollToTarget(body, { instant: true });
      }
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

    nav.addEventListener('focusout', e => {
      if (e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
    }, { signal });

    let activeId;
    const setCurrent = (id) => {
      if (id === activeId) return;
      activeId = id;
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

    // Measure against the sticky bar. A tall gallery can fill the entire
    // viewport without ever reaching a useful intersection ratio.
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = nav.getBoundingClientRect().bottom + Math.min(80, innerHeight * 0.12);
      const last = links[links.length - 1];
      let active = links[0];
      for (const item of links) {
        if (item.el.getBoundingClientRect().top > line) break;
        active = item;
      }
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) active = last;
      setCurrent(active.id);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', schedule, { passive: true, signal });
    window.addEventListener('resize', () => {
      if (!toggle.getClientRects().length) setOpen(false);
      schedule();
    }, { passive: true, signal });
    const resize = new ResizeObserver(schedule);
    resize.observe(body);
    update();

    signal.addEventListener('abort', () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      nav.remove();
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

  getProjectBlueprint3D(universe, isFr) {
    const t = (fr, en) => (isFr ? fr : en);
    const stepLatency = (step) => {
      const l = (step.label || '').toLowerCase();
      if (/openai|completion|stream|ia|ml|prédite|predicted/.test(l)) return 420;
      if (/stripe|webhook|deploy|netlify|azure|docker|compose|pytest|phpunit|mstest|vitest/.test(l)) return 145;
      if (/z-wave|flask|sensor|brightness/.test(l)) return 38;
      if (/insert|sql|doctrine|ef core|timescale|save|bi/.test(l)) return 19;
      return 14;
    };

    const faultByUniverse = {
      'smarthome-lite': {
        nodeIdx: 2,
        title: t('Raspberry Pi 4 hors-ligne', 'Raspberry Pi 4 offline'),
        impact: t(
          'Les commandes Z-Wave physiques sont mises en file d’attente (HTTP timeout).',
          'Physical Z-Wave commands queue up on edge timeout.'
        ),
        resilience: t(
          'Next.js, Android, FastAPI et l’historique TimescaleDB restent 100 % consultables ; resync auto au retour du nœud Edge.',
          'Next.js, Android, FastAPI and TimescaleDB history stay 100% online; auto-resync when Edge returns.'
        )
      },
      heva: {
        nodeIdx: 4,
        title: t('Timeout API OpenAI', 'OpenAI API timeout'),
        impact: t(
          'La qualification automatique IA est momentanément indisponible.',
          'Automated AI brief scoring is temporarily unavailable.'
        ),
        resilience: t(
          'Le portail client, le back-office 2FA et PostgreSQL continuent d’enregistrer les briefs en statut « à qualifier manuellement ».',
          'Client portal, 2FA admin and PostgreSQL keep saving briefs in manual-review fallback state.'
        )
      },
      'uber-laravel': {
        nodeIdx: 1,
        title: t('Webhook Stripe échoué', 'Stripe webhook failure'),
        impact: t(
          'La confirmation asynchrone du paiement est retardée.',
          'Async payment confirmation is delayed.'
        ),
        resilience: t(
          'Laravel garde la course en état « pending », vérifie l’idempotence et réconcilie via retry automatique sans double débit.',
          'Laravel holds the booking in pending state with idempotency keys and retries safely without double-charging.'
        )
      },
      'shared-ia': {
        nodeIdx: 3,
        title: t('OpenAI indisponible (503)', 'OpenAI unavailable (503)'),
        impact: t(
          'Le streaming de réponse IA est interrompu.',
          'AI response streaming is paused.'
        ),
        resilience: t(
          'Le salon Socket.io reste actif : les 4 membres continuent de discuter, voter et le prompt validé reste en base PostgreSQL.',
          'The Socket.io room stays live: all 4 members keep chatting/voting while approved prompts remain persisted in PostgreSQL.'
        )
      },
      'uber-vuejs-dotnet': {
        nodeIdx: 1,
        title: t('Service Cartes / Stripe lent', 'Maps / Stripe degraded'),
        impact: t(
          'Le calcul d’itinéraire temps réel et le checkout sont ralentis.',
          'Live route rendering and checkout experience higher latency.'
        ),
        resilience: t(
          'ASP.NET Core, JWT et l’historique PostgreSQL/EF Core restent disponibles en mode dégradé sans perte de session.',
          'ASP.NET Core, JWT auth and PostgreSQL/EF Core trip history remain fully available without losing user sessions.'
        )
      },
      docker: {
        nodeIdx: 2,
        title: t('Crash pod quote-app (K8s)', 'quote-app pod crash (K8s)'),
        impact: t(
          'La sonde /health détecte l’instance défaillante et la retire du Service.',
          'The /health readiness probe detects the failing pod and drains traffic.'
        ),
        resilience: t(
          'Kubernetes redémarre automatiquement le conteneur (RollingUpdate maxUnavailable: 0) et le PVC conserve 100 % des données PostgreSQL.',
          'Kubernetes self-heals via RollingUpdate (maxUnavailable: 0) while the PersistentVolumeClaim preserves all PostgreSQL data.'
        )
      }
    };

    const withMeta = (bp) => {
      if (!bp) return null;
      bp.scenarios?.forEach((sc) => {
        sc.steps.forEach((st) => {
          if (!st.ms) st.ms = stepLatency(st);
        });
      });
      bp.fault = faultByUniverse[universe] || null;
      bp.universe = universe;
      return bp;
    };

    const makeNode = (cfg) => ({
      eyebrow: cfg.eyebrow,
      title: cfg.title,
      kind: cfg.kind,
      pos: cfg.pos,
      tier: cfg.tier,
      col: cfg.col ?? 1,
      isCore: !!cfg.isCore,
      techs: cfg.techs || [],
      items: cfg.items || [],
      desc: cfg.desc || ''
    });

    if (universe === 'smarthome-lite') {
      const nodes = [
        makeNode({
          eyebrow: t('DASHBOARD WEB', 'WEB DASHBOARD'),
          title: 'Next.js',
          kind: 'web-client',
          pos: [-4.9, 0.36, -2.95],
          tier: 0,
          col: 0,
          techs: ['next', 'react', 'typescript', 'tailwind-css', 'recharts'],
          items: ['App Router · TS', 'Tailwind · shadcn/ui', 'Recharts Monitoring'],
          desc: t(
            'Interface web Next.js pour piloter lumières, prises, scénarios IF-THEN et graphiques de luminosité.',
            'Next.js web dashboard controlling lights, smart plugs, IF-THEN rules and luminance charts.'
          )
        }),
        makeNode({
          eyebrow: t('APP MOBILE', 'MOBILE APP'),
          title: 'Android Kotlin',
          kind: 'mobile-app',
          pos: [-5.15, 0.36, 0.35],
          tier: 0,
          col: 0,
          techs: ['kotlin', 'jetpack-compose', 'material-3', 'retrofit'],
          items: ['Jetpack Compose', 'Material 3', 'Retrofit REST'],
          desc: t(
            'Application Android native en Kotlin/Compose synchronisée en temps réel avec l’API FastAPI.',
            'Native Kotlin & Jetpack Compose Android client talking to the FastAPI backend over Retrofit.'
          )
        }),
        makeNode({
          eyebrow: t('NOEUD EDGE IOT', 'IOT EDGE NODE'),
          title: 'Raspberry Pi 4',
          kind: 'iot-edge',
          pos: [-3.95, 0.34, 3.25],
          tier: 1,
          col: 0,
          techs: ['raspberry-pi', 'flask', 'z-wave'],
          items: ['Flask API', 'Z-Wave JS UI', 'MultiSensor 7', 'Smart Plugs'],
          desc: t(
            'Passerelle locale Raspberry Pi 4 reliant les capteurs et prises Z-Wave physiques via Flask.',
            'Local Raspberry Pi 4 edge bridge connecting physical Z-Wave MultiSensors and smart plugs over Flask.'
          )
        }),
        makeNode({
          eyebrow: t('COEUR BACKEND', 'CORE BACKEND'),
          title: 'FastAPI Core',
          kind: 'server-core',
          pos: [0.0, 0.58, 0.0],
          tier: 1,
          col: 1,
          isCore: true,
          techs: ['fastapi', 'python', 'jwt', 'pydantic'],
          items: ['JWT · bcrypt', 'Pydantic', 'IF-THEN Engine', 'Smart Dimming'],
          desc: t(
            'Orchestrateur central FastAPI gérant l’authentification JWT, les règles domotiques et la variation lumineuse intelligente.',
            'Central FastAPI orchestrator handling JWT auth, Pydantic validation, IF-THEN automation and smart dimming.'
          )
        }),
        makeNode({
          eyebrow: t('STOCKAGE HYBRIDE', 'HYBRID STORAGE'),
          title: 'PostgreSQL / Timescale',
          kind: 'database-hybrid',
          pos: [4.35, 0.36, -1.95],
          tier: 2,
          col: 2,
          techs: ['postgresql', 'timescaledb', 'sqlalchemy', 'alembic'],
          items: ['SQLAlchemy · Alembic', 'Relational Data', 'TimescaleDB Series'],
          desc: t(
            'Stockage hybride PostgreSQL & TimescaleDB combinant entités relationnelles et séries temporelles capteurs.',
            'Hybrid PostgreSQL & TimescaleDB store combining relational state with sensor time-series telemetry.'
          )
        }),
        makeNode({
          eyebrow: t('MACHINE LEARNING', 'MACHINE LEARNING'),
          title: 'ML Pipelines',
          kind: 'ai-ml',
          pos: [4.35, 0.36, 1.95],
          tier: 2,
          col: 2,
          techs: ['python', 'scikit-learn', 'pandas', 'numpy'],
          items: ['DecisionTree (88.5% acc.)', 'RandomForest (MAE 4.73%)', 'Synthetic Dataset'],
          desc: t(
            'Pipelines scikit-learn sur données synthétiques (heure, jour, lux, présence) : DecisionTreeClassifier (88,5 % acc.) et RandomForestRegressor (MAE 4,73 %, R² = 0,84).',
            'scikit-learn pipelines on synthetic data (hour, day, lux, presence): DecisionTreeClassifier (88.5% acc.) and RandomForestRegressor (MAE 4.73%, R² = 0.84).'
          )
        }),
        makeNode({
          eyebrow: t('CONTENEURS & QA', 'CONTAINERS & QA'),
          title: 'Docker & Pytest',
          kind: 'cicd-devops',
          pos: [0.65, 0.3, 3.85],
          tier: 3,
          col: 1,
          techs: ['docker', 'docker-compose', 'pytest'],
          items: ['Docker Compose', 'Pytest Suites', 'GitHub Workflow'],
          desc: t(
            'Déploiement multi-services orchestré par Docker Compose et couverture automatisée des pipelines avec Pytest.',
            'Multi-service Docker Compose stack paired with Pytest test suites covering API and ML pipelines.'
          )
        })
      ];
      const edges = [
        { from: 0, to: 3, label: 'HTTPS / JWT' },
        { from: 1, to: 3, label: 'Retrofit REST' },
        { from: 2, to: 3, label: 'HTTP / Z-Wave' },
        { from: 3, to: 4, label: 'SQLAlchemy' },
        { from: 4, to: 5, label: t('Séries Temp.', 'Time-Series') },
        { from: 5, to: 3, label: t('Inférence ML', 'ML Inference') },
        { from: 6, to: 3, label: 'Compose · Pytest' }
      ];
      const scenarios = [
        {
          id: 'toggle-light',
          label: t('Allumer la lampe', 'Turn on light'),
          steps: [
            {
              from: 0,
              to: 3,
              label: 'POST /lights/1 {on: true}',
              detail: t(
                'L’utilisateur clique sur l’interrupteur dans Next.js ; la requête signée JWT arrive sur FastAPI.',
                'User toggles the light switch in Next.js; the JWT-signed request hits FastAPI.'
              )
            },
            {
              from: 3,
              to: 2,
              label: 'HTTP -> Flask -> Z-Wave JS UI',
              detail: t(
                'FastAPI valide le schéma Pydantic et relaie la commande au serveur Flask du Raspberry Pi 4.',
                'FastAPI validates the Pydantic payload and forwards the command to the Raspberry Pi 4 Flask bridge.'
              )
            },
            {
              from: 2,
              to: 3,
              label: 'Z-Wave ACK (ON)',
              detail: t(
                'Le Raspberry Pi pilote l’ampoule/prise Z-Wave physique et renvoie la confirmation d’état ON.',
                'Raspberry Pi switches the physical Z-Wave lamp/plug and returns an ON state confirmation.'
              )
            },
            {
              from: 3,
              to: 4,
              label: 'INSERT state + telemetry',
              detail: t(
                'FastAPI enregistre le nouvel état et l’horodatage dans PostgreSQL / TimescaleDB.',
                'FastAPI persists the updated device state and timestamp in PostgreSQL / TimescaleDB.'
              )
            },
            {
              from: 3,
              to: 1,
              label: 'Sync temps réel',
              detail: t(
                'L’application Android Kotlin reçoit l’état mis à jour et affiche la lampe allumée.',
                'The Kotlin Android app receives the updated state and reflects the lamp as ON.'
              )
            }
          ]
        },
        {
          id: 'smart-dimming',
          label: t('Variation ML auto', 'Auto ML dimming'),
          steps: [
            {
              from: 2,
              to: 3,
              label: 'MultiSensor 7 (présence + lux)',
              detail: t(
                'Le capteur Z-Wave sur Raspberry Pi détecte une présence et envoie la luminosité ambiante.',
                'The Z-Wave MultiSensor on Raspberry Pi detects presence and pushes ambient lux readings.'
              )
            },
            {
              from: 3,
              to: 4,
              label: 'TimescaleDB INSERT',
              detail: t(
                'FastAPI archive la mesure dans la série temporelle TimescaleDB.',
                'FastAPI stores the reading into the TimescaleDB time-series table.'
              )
            },
            {
              from: 4,
              to: 5,
              label: t('Historique habitudes', 'Habit history'),
              detail: t(
                'Les pipelines scikit-learn lisent l’historique de présence et de luminosité.',
                'scikit-learn pipelines read historical presence and luminance patterns.'
              )
            },
            {
              from: 5,
              to: 3,
              label: t('Intensité prédite (65%)', 'Predicted intensity (65%)'),
              detail: t(
                'RandomForestRegressor (MAE 4,73 %, R² = 0,84) renvoie la luminosité cible (65 %) à FastAPI.',
                'RandomForestRegressor (MAE 4.73%, R² = 0.84) returns the target dimming level (65%) to FastAPI.'
              )
            },
            {
              from: 3,
              to: 2,
              label: 'SET brightness = 65%',
              detail: t(
                'FastAPI commande le Raspberry Pi qui ajuste automatiquement la lampe Z-Wave à 65%.',
                'FastAPI commands Raspberry Pi to smoothly dim the Z-Wave lamp to 65%.'
              )
            }
          ]
        }
      ];
      return withMeta({ nodes, edges, scenarios });
    }

    if (universe === 'heva') {
      const nodes = [
        makeNode({
          eyebrow: t('PORTAIL CLIENT', 'CLIENT PORTAL'),
          title: 'React & TS SPA',
          kind: 'web-client',
          pos: [-4.35, 0.36, -2.05],
          tier: 0,
          col: 0,
          techs: ['react', 'typescript', 'tailwind-css', 'framer'],
          items: [t('Briefs événements', 'Event briefs'), t('Multilingue', 'Multilingual'), 'Tailwind · Framer'],
          desc: t(
            'SPA client multilingue pour créer et soumettre des briefs événementiels avec UX soignée.',
            'Multilingual React/TypeScript client portal for submitting and tracking event briefs.'
          )
        }),
        makeNode({
          eyebrow: 'BACK-OFFICE',
          title: t('Admin 2FA', 'Secure Admin'),
          kind: 'admin-shield',
          pos: [-4.35, 0.36, 2.05],
          tier: 0,
          col: 0,
          techs: ['react', 'typescript'],
          items: ['OTP & 2FA', t('Suivi projets', 'Project tracking'), t('Devis & validation', 'Quotes & review')],
          desc: t(
            'Back-office d’administration durci par OTP/2FA pour piloter les briefs, devis et clients.',
            'Hardened OTP/2FA administration back-office for managing event projects, quotes and clients.'
          )
        }),
        makeNode({
          eyebrow: 'CLEAN ARCHITECTURE',
          title: 'FastAPI Backend',
          kind: 'server-core',
          pos: [0.0, 0.58, 0.0],
          tier: 1,
          col: 1,
          isCore: true,
          techs: ['fastapi', 'python', 'openapi', 'swagger'],
          items: ['Domain / Use Cases', 'Repositories', 'OpenAPI · Swagger'],
          desc: t(
            'API FastAPI structurée en Clean Architecture (routeurs, cas d’usage domaine, repositories) documentée en OpenAPI.',
            'Clean Architecture FastAPI backend strictly separating routers, domain use-cases and repositories.'
          )
        }),
        makeNode({
          eyebrow: t('PERSISTANCE', 'PERSISTENCE'),
          title: 'PostgreSQL',
          kind: 'database',
          pos: [4.3, 0.36, -2.05],
          tier: 2,
          col: 2,
          techs: ['postgresql', 'sqlalchemy', 'alembic'],
          items: ['SQLAlchemy ORM', 'Alembic Migrations', 'Relational Model'],
          desc: t(
            'Base PostgreSQL gérée via SQLAlchemy et migrations versionnées Alembic.',
            'PostgreSQL relational persistence managed via SQLAlchemy ORM and Alembic schema migrations.'
          )
        }),
        makeNode({
          eyebrow: t('SERVICE IA', 'AI SERVICE'),
          title: 'OpenAI API',
          kind: 'ai-ml',
          pos: [4.3, 0.36, 2.05],
          tier: 2,
          col: 2,
          techs: ['openai'],
          items: [t('Qualification auto', 'Auto qualification'), t('Assistant IA', 'AI assistant'), 'Scoring Briefs'],
          desc: t(
            'Intégration OpenAI pour qualifier automatiquement les briefs et animer l’assistant conversationnel.',
            'OpenAI integration qualifying incoming event briefs and powering the conversational assistant.'
          )
        }),
        makeNode({
          eyebrow: 'CI/CD & DOCKER',
          title: 'Docker & Pytest CI',
          kind: 'cicd-devops',
          pos: [1.35, 0.3, 3.65],
          tier: 3,
          col: 1,
          techs: ['docker', 'pytest'],
          items: ['Docker Builds', 'Pytest Gates', 'GitHub CI/CD'],
          desc: t(
            'Pipeline CI/CD automatisé : exécution des tests Pytest, conteneurisation Docker et déploiement continu.',
            'Automated CI/CD pipeline running Pytest validation, Docker image builds and continuous delivery.'
          )
        }),
        makeNode({
          eyebrow: t('DÉPLOIEMENT CLOUD', 'CLOUD DEPLOY'),
          title: 'Netlify Live UI',
          kind: 'cloud-azure',
          pos: [-2.65, 0.32, -3.95],
          tier: 3,
          col: 0,
          techs: ['react', 'typescript'],
          items: ['Continuous Deploy', 'Edge CDN', 'heva-events.netlify.app'],
          desc: t(
            'Déploiement continu du frontend sur Netlify avec prévisualisations automatiques et distribution CDN.',
            'Continuous frontend deployment on Netlify delivering the live UI over HTTPS Edge CDN.'
          )
        })
      ];
      const edges = [
        { from: 0, to: 2, label: 'REST / JSON' },
        { from: 1, to: 2, label: 'OTP + 2FA' },
        { from: 2, to: 3, label: 'SQLAlchemy' },
        { from: 2, to: 4, label: 'Prompts / Context' },
        { from: 5, to: 2, label: 'Docker · Pytest' },
        { from: 5, to: 6, label: t('Déploiement CI/CD', 'CI/CD Deploy') },
        { from: 6, to: 0, label: 'CDN / HTTPS' }
      ];
      const scenarios = [
        {
          id: 'qualify-brief',
          label: t('Qualifier un brief (IA)', 'Qualify brief (AI)'),
          steps: [
            {
              from: 0,
              to: 2,
              label: 'POST /briefs (JSON)',
              detail: t(
                'Le client soumet un brief événementiel depuis le portail React/TS vers FastAPI.',
                'Client submits a new event brief from the React/TS portal to the FastAPI backend.'
              )
            },
            {
              from: 2,
              to: 4,
              label: 'Prompt structuré OpenAI',
              detail: t(
                'La couche Application Clean Architecture sollicite OpenAI pour scorer et qualifier le besoin.',
                'Clean Architecture application use-case calls OpenAI to score and qualify the brief.'
              )
            },
            {
              from: 4,
              to: 2,
              label: t('Score & synthèse IA', 'AI score & summary'),
              detail: t(
                'OpenAI renvoie la qualification structurée et les recommandations de prestation.',
                'OpenAI returns the structured qualification score and tailored event recommendations.'
              )
            },
            {
              from: 2,
              to: 3,
              label: 'SQLAlchemy INSERT',
              detail: t(
                'FastAPI persiste le brief qualifié et son historique dans PostgreSQL.',
                'FastAPI persists the qualified brief and metadata into PostgreSQL.'
              )
            },
            {
              from: 2,
              to: 1,
              label: 'Sync Back-Office 2FA',
              detail: t(
                'Le dossier qualifié apparaît dans le back-office sécurisé OTP/2FA prêt pour le devis.',
                'The qualified brief surfaces in the OTP/2FA admin back-office ready for quoting.'
              )
            }
          ]
        },
        {
          id: 'heva-cicd',
          label: t('Pipeline CI/CD -> Prod', 'CI/CD -> Production'),
          steps: [
            {
              from: 5,
              to: 2,
              label: 'Pytest + Docker build',
              detail: t(
                'Le pipeline CI/CD exécute la suite Pytest et construit l’image Docker FastAPI.',
                'CI/CD pipeline runs Pytest quality gates and builds the FastAPI Docker image.'
              )
            },
            {
              from: 5,
              to: 6,
              label: 'Auto Deploy Netlify',
              detail: t(
                'Une fois les checks verts, le frontend React est déployé en continu sur Netlify.',
                'Once checks pass, the React frontend continuously deploys to Netlify.'
              )
            },
            {
              from: 6,
              to: 0,
              label: 'CDN HTTPS Live',
              detail: t(
                'La nouvelle version est servie aux utilisateurs via le CDN Netlify.',
                'The updated portal is served globally over Netlify HTTPS Edge CDN.'
              )
            }
          ]
        }
      ];
      return withMeta({ nodes, edges, scenarios });
    }

    if (universe === 'uber-laravel') {
      const nodes = [
        makeNode({
          eyebrow: t('CLIENT WEB', 'WEB CLIENT'),
          title: 'Blade & Livewire',
          kind: 'web-client',
          pos: [-4.35, 0.36, -1.95],
          tier: 0,
          col: 0,
          techs: ['blade', 'livewire', 'bootstrap', 'vite', 'axios'],
          items: ['Bootstrap · Vite', 'Axios', 'Rides · Uber Eats', t('Filtres temps réel', 'Live filters')],
          desc: t(
            'Interface Blade & Livewire réactive couvrant réservations VTC, Uber Eats et filtres d’établissements.',
            'Reactive Blade/Livewire web UI covering ride bookings, Uber Eats and live establishment filters.'
          )
        }),
        makeNode({
          eyebrow: t('SERVICES EXTERNES', 'EXTERNAL SERVICES'),
          title: 'Stripe & Firebase',
          kind: 'external-gateway',
          pos: [-4.15, 0.34, 2.25],
          tier: 1,
          col: 0,
          techs: ['stripe', 'firebase'],
          items: ['Stripe Checkout', 'Secure Webhooks', 'Firebase Push'],
          desc: t(
            'Passerelle de paiement sécurisée Stripe (webhooks signés) et notifications temps réel Firebase.',
            'Stripe Checkout payment flow with signed webhooks paired with Firebase push notifications.'
          )
        }),
        makeNode({
          eyebrow: 'MVC BACKEND',
          title: 'Laravel PHP',
          kind: 'server-core',
          pos: [0.0, 0.58, 0.0],
          tier: 1,
          col: 1,
          isCore: true,
          techs: ['php', 'laravel', 'mvc'],
          items: ['Auth & Roles', 'Eloquent ORM', 'Trips & Ratings', 'Field Encryption'],
          desc: t(
            'Cœur MVC Laravel gérant passagers, chauffeurs, courses, avis, chiffrement des champs sensibles et consentement cookies.',
            'Laravel MVC core orchestrating passengers, drivers, reservations, ratings, sensitive-field encryption and cookie consent.'
          )
        }),
        makeNode({
          eyebrow: t('CLOUD & DONNÉES', 'CLOUD & DATA'),
          title: 'PostgreSQL / Azure',
          kind: 'database',
          pos: [4.3, 0.36, -1.95],
          tier: 2,
          col: 2,
          techs: ['postgresql', 'sql', 'microsoft-azure'],
          items: ['PDM / PowerAMC', 'Relational SQL', 'Microsoft Azure'],
          desc: t(
            'Base relationnelle PostgreSQL modélisée (MCD/MLD PowerAMC) et hébergée sur Microsoft Azure.',
            'PostgreSQL relational database modeled with PowerAMC (PDM) and hosted on Microsoft Azure.'
          )
        }),
        makeNode({
          eyebrow: 'ANALYTICS & BI',
          title: 'Power BI',
          kind: 'analytics-bi',
          pos: [4.3, 0.36, 2.1],
          tier: 2,
          col: 2,
          techs: ['power-bi', 'sql'],
          items: ['Trip Analytics', 'Perf. Tracking', 'Business KPIs'],
          desc: t(
            'Tableaux de bord décisionnels Power BI branchés directement sur PostgreSQL pour le suivi KPI.',
            'Power BI executive dashboards connected to PostgreSQL for trip analytics and performance KPIs.'
          )
        }),
        makeNode({
          eyebrow: 'CI/CD & QA',
          title: 'PHPUnit & Azure CD',
          kind: 'cicd-devops',
          pos: [0.0, 0.3, 3.45],
          tier: 3,
          col: 1,
          techs: ['phpunit', 'microsoft-azure'],
          items: ['PHPUnit Suites', 'Composer Build', 'GitHub -> Azure CD'],
          desc: t(
            'Chaîne CI/CD GitHub exécutant les tests unitaires PHPUnit et la livraison continue vers Microsoft Azure.',
            'GitHub CI/CD pipeline executing PHPUnit suites and automating continuous delivery to Microsoft Azure.'
          )
        })
      ];
      const edges = [
        { from: 0, to: 2, label: 'HTTPS / Livewire' },
        { from: 1, to: 2, label: 'API / Webhooks' },
        { from: 2, to: 3, label: 'Eloquent / SQL' },
        { from: 3, to: 4, label: 'BI Connector' },
        { from: 5, to: 2, label: 'PHPUnit · CD' },
        { from: 5, to: 3, label: 'Azure Deploy' }
      ];
      const scenarios = [
        {
          id: 'book-ride',
          label: t('Réserver & payer une course', 'Book & pay a ride'),
          steps: [
            {
              from: 0,
              to: 2,
              label: 'POST /trips (Livewire)',
              detail: t(
                'Le passager choisit son trajet dans Blade/Livewire et soumet la réservation à Laravel.',
                'Passenger selects a route in Blade/Livewire and submits the booking to Laravel.'
              )
            },
            {
              from: 2,
              to: 1,
              label: 'Stripe Checkout + Firebase',
              detail: t(
                'Laravel crée la session Stripe Checkout et notifie les chauffeurs via Firebase.',
                'Laravel initiates a Stripe Checkout session and notifies nearby drivers via Firebase.'
              )
            },
            {
              from: 1,
              to: 2,
              label: 'Webhook payment.succeeded',
              detail: t(
                'Stripe confirme cryptographiquement le paiement via webhook signé vers Laravel.',
                'Stripe cryptographically confirms payment back to Laravel via signed webhook.'
              )
            },
            {
              from: 2,
              to: 3,
              label: 'Eloquent INSERT',
              detail: t(
                'Laravel chiffre les champs sensibles et persiste la course sur PostgreSQL Azure.',
                'Laravel encrypts sensitive fields and persists the ride into Azure PostgreSQL.'
              )
            },
            {
              from: 3,
              to: 4,
              label: 'BI Connector Refresh',
              detail: t(
                'Power BI agrège la course terminée dans les tableaux de bord KPI et revenus.',
                'Power BI pulls the completed trip into live operational and revenue KPI dashboards.'
              )
            }
          ]
        },
        {
          id: 'laravel-cicd',
          label: t('CI/CD PHPUnit -> Azure', 'CI/CD PHPUnit -> Azure'),
          steps: [
            {
              from: 5,
              to: 2,
              label: 'Composer + PHPUnit',
              detail: t(
                'La CI exécute les tests unitaires PHPUnit (auth, rôles, paiements, chiffrement).',
                'CI runs PHPUnit test suites verifying auth, roles, payments and field encryption.'
              )
            },
            {
              from: 5,
              to: 3,
              label: 'Azure Migrations & CD',
              detail: t(
                'Déploiement continu vers Microsoft Azure et synchronisation du schéma PostgreSQL.',
                'Continuous delivery updates the Microsoft Azure deployment and PostgreSQL schema.'
              )
            }
          ]
        }
      ];
      return withMeta({ nodes, edges, scenarios });
    }

    if (universe === 'shared-ia') {
      const nodes = [
        makeNode({
          eyebrow: t('SALON COLLABORATIF', 'COLLABORATIVE ROOM'),
          title: 'React & Vite SPA',
          kind: 'collab-room',
          pos: [-4.25, 0.38, 0.0],
          tier: 0,
          col: 0,
          techs: ['react', 'typescript', 'vite', 'zustand', 'tailwind-css', 'shadcn-ui'],
          items: [t('Jusqu’à 4 membres', 'Up to 4 members'), 'Zustand · Zod', 'shadcn/ui'],
          desc: t(
            'Salon temps réel React/Vite jusqu’à 4 participants avec présence, indicateurs de frappe et propositions.',
            'Real-time React/Vite room for up to 4 participants with presence, typing state and prompt proposals.'
          )
        }),
        makeNode({
          eyebrow: t('TEMPS RÉEL & CONSENSUS', 'REAL-TIME & CONSENSUS'),
          title: 'Node.js & Socket.io',
          kind: 'consensus-hub',
          pos: [0.0, 0.62, 0.0],
          tier: 1,
          col: 1,
          isCore: true,
          techs: ['node-js', 'express-js', 'socket-io', 'jwt'],
          items: ['Express · JWT', t('Validation collective', 'Peer validation'), t('Vote de conflit', 'Conflict vote')],
          desc: t(
            'Machine à états serveur arbitrant la validation collective et les votes avant tout appel vers OpenAI.',
            'Server-side consensus state machine holding OpenAI calls until peers approve or resolve conflicts by vote.'
          )
        }),
        makeNode({
          eyebrow: t('BASE DE DONNÉES', 'DATABASE'),
          title: 'PostgreSQL',
          kind: 'database',
          pos: [4.2, 0.36, -2.1],
          tier: 2,
          col: 2,
          techs: ['postgresql'],
          items: [t('Salons & membres', 'Rooms & members'), t('Votes & historique', 'Votes & history')],
          desc: t(
            'Stockage PostgreSQL des salons, invitations, votes de consensus et historiques de conversations IA.',
            'PostgreSQL persistence for rooms, invitations, consensus votes and full AI conversation history.'
          )
        }),
        makeNode({
          eyebrow: t('MOTEUR IA', 'AI ENGINE'),
          title: 'OpenAI API',
          kind: 'ai-ml',
          pos: [4.2, 0.36, 2.1],
          tier: 2,
          col: 2,
          techs: ['openai'],
          items: [t('Déclenché par consensus', 'Consensus-triggered'), t('Diffusion temps réel', 'Real-time stream')],
          desc: t(
            'Appels OpenAI déclenchés uniquement après consensus du salon, puis diffusés en streaming à tous les membres.',
            'OpenAI calls triggered strictly on room consensus and streamed live back to every room member.'
          )
        }),
        makeNode({
          eyebrow: t('CONTRAT & QUALITÉ', 'CONTRACT & QA'),
          title: 'Swagger & ESLint',
          kind: 'testing-qa',
          pos: [0.0, 0.3, -3.3],
          tier: 3,
          col: 1,
          techs: ['swagger', 'zod'],
          items: ['Swagger OpenAPI', 'Zod Schemas', 'ESLint Checks'],
          desc: t(
            'Documentation interactive Swagger, validation stricte Zod et contrôle qualité ESLint sur le dépôt.',
            'Interactive Swagger API contract, strict Zod payload schemas and ESLint code-quality checks.'
          )
        })
      ];
      const edges = [
        { from: 0, to: 1, label: 'WSS Socket.io' },
        { from: 1, to: 2, label: 'SQL' },
        { from: 1, to: 3, label: 'AI Stream' },
        { from: 4, to: 1, label: 'OpenAPI · Lint' }
      ];
      const scenarios = [
        {
          id: 'consensus-prompt',
          label: t('Prompt collectif (Vote 4/4)', 'Collective prompt (4/4 Vote)'),
          steps: [
            {
              from: 0,
              to: 1,
              label: "emit('propose_prompt')",
              detail: t(
                'Un membre propose un prompt ; les pairs du salon votent en temps réel via Socket.io.',
                'A room member proposes a prompt; peers validate or vote on proposals live over Socket.io.'
              )
            },
            {
              from: 1,
              to: 2,
              label: 'Save consensus & votes',
              detail: t(
                'Une fois le consensus atteint, le serveur archive le vote validé dans PostgreSQL.',
                'Once room consensus is reached, the server records the approved vote in PostgreSQL.'
              )
            },
            {
              from: 1,
              to: 3,
              label: 'OpenAI Chat Completion',
              detail: t(
                'La machine à états débloque l’appel unique vers OpenAI avec le prompt validé.',
                'The consensus state machine unlocks the single OpenAI API call with the agreed prompt.'
              )
            },
            {
              from: 3,
              to: 1,
              label: 'Token Stream (SSE)',
              detail: t(
                'OpenAI renvoie la réponse en streaming progressif vers le serveur Node.js.',
                'OpenAI streams response tokens back to the Node.js server in real time.'
              )
            },
            {
              from: 1,
              to: 0,
              label: 'Broadcast room (x4)',
              detail: t(
                'Socket.io diffuse instantanément la réponse synchronisée aux 4 participants du salon.',
                'Socket.io broadcasts the synchronized AI stream to all 4 members in the room.'
              )
            }
          ]
        }
      ];
      return withMeta({ nodes, edges, scenarios });
    }

    if (universe === 'uber-vuejs-dotnet') {
      const nodes = [
        makeNode({
          eyebrow: 'SPA FRONTEND',
          title: 'Vue.js App',
          kind: 'web-client',
          pos: [-4.3, 0.36, -1.85],
          tier: 0,
          col: 0,
          techs: ['vue-js', 'vite', 'pinia', 'axios', 'bootstrap'],
          items: ['Vite · Pinia', t('Réservation & compte', 'Booking & account'), 'Axios Client'],
          desc: t(
            'Application monopage Vue.js réactive pour la recherche d’itinéraires, réservation et gestion de compte.',
            'Reactive Vue.js SPA managing trip search, booking flows, filters and passenger/driver accounts.'
          )
        }),
        makeNode({
          eyebrow: t('CARTES & PAIEMENT', 'MAPS & PAYMENTS'),
          title: 'Leaflet & Stripe',
          kind: 'maps-geo',
          pos: [-4.15, 0.34, 2.15],
          tier: 0,
          col: 0,
          techs: ['leaflet', 'stripe'],
          items: [t('Géolocalisation live', 'Live geolocation'), t('Itinéraires', 'Route mapping'), 'Stripe Payment'],
          desc: t(
            'Cartographie temps réel Leaflet (positions chauffeur/passager) et tunnel de paiement chiffré Stripe.',
            'Real-time Leaflet geolocation mapping paired with encrypted Stripe payment checkout.'
          )
        }),
        makeNode({
          eyebrow: 'BACKEND API',
          title: 'ASP.NET Core (C#)',
          kind: 'server-core',
          pos: [0.0, 0.58, 0.0],
          tier: 1,
          col: 1,
          isCore: true,
          techs: ['net-core', 'aspnet-core', 'csharp', 'jwt', 'mvc', 'restful-api'],
          items: ['MVC Controllers', 'REST API · JWT', 'Data Protection'],
          desc: t(
            'API REST ASP.NET Core découplée avec authentification JWT et chiffrement des champs sensibles via Data Protection.',
            'Decoupled ASP.NET Core REST API with JWT authentication and sensitive-field encryption via Data Protection.'
          )
        }),
        makeNode({
          eyebrow: t('PERSISTANCE', 'PERSISTENCE'),
          title: 'PostgreSQL & EF Core',
          kind: 'database',
          pos: [4.25, 0.36, -1.55],
          tier: 2,
          col: 2,
          techs: ['postgresql', 'entity-framework-core'],
          items: ['Entity Framework Core', t('Courses & chauffeurs', 'Rides & drivers'), t('Avis & notes', 'Ratings')],
          desc: t(
            'Persistance PostgreSQL via Entity Framework Core modélisant courses, utilisateurs, véhicules et évaluations.',
            'PostgreSQL persistence via Entity Framework Core modeling rides, drivers, vehicles and ratings.'
          )
        }),
        makeNode({
          eyebrow: t('TESTS & OPENAPI', 'QA & OPENAPI'),
          title: 'MSTest · Vitest · Swagger',
          kind: 'testing-qa',
          pos: [3.95, 0.34, 2.25],
          tier: 3,
          col: 2,
          techs: ['mstest', 'moq', 'vitest', 'swagger', 'postman'],
          items: ['MSTest & Moq', 'Vitest UI Tests', 'Swagger / Postman'],
          desc: t(
            'Suite de tests unitaires backend (MSTest/Moq) et frontend (Vitest) avec documentation OpenAPI Swagger.',
            'Full-stack test suite (MSTest/Moq backend + Vitest frontend) backed by Swagger/OpenAPI documentation.'
          )
        })
      ];
      const edges = [
        { from: 0, to: 1, label: 'Geo & Stripe' },
        { from: 0, to: 2, label: 'REST / JWT' },
        { from: 2, to: 3, label: 'EF Core' },
        { from: 4, to: 2, label: 'MSTest · Swagger' },
        { from: 4, to: 0, label: 'Vitest' }
      ];
      const scenarios = [
        {
          id: 'geo-ride',
          label: t('Trajet géolocalisé & Stripe', 'Geo ride & Stripe'),
          steps: [
            {
              from: 0,
              to: 1,
              label: 'Leaflet Route + Stripe',
              detail: t(
                'La SPA Vue.js calcule l’itinéraire sur Leaflet et prépare le paiement chiffré Stripe.',
                'Vue.js SPA computes the route on Leaflet and prepares encrypted Stripe checkout.'
              )
            },
            {
              from: 1,
              to: 0,
              label: 'GPS Coords + Token',
              detail: t(
                'Retour de la position live et du jeton de paiement sécurisé vers le store Pinia.',
                'Live geolocation coordinates and payment token return to the Pinia store.'
              )
            },
            {
              from: 0,
              to: 2,
              label: 'POST /api/rides (JWT)',
              detail: t(
                'Appel REST authentifié JWT vers les contrôleurs MVC ASP.NET Core.',
                'Authenticated JWT REST call hits the ASP.NET Core MVC controllers.'
              )
            },
            {
              from: 2,
              to: 3,
              label: 'EF Core SaveChanges',
              detail: t(
                'Entity Framework Core enregistre la course et les champs chiffrés dans PostgreSQL.',
                'Entity Framework Core persists the ride and encrypted fields in PostgreSQL.'
              )
            }
          ]
        },
        {
          id: 'dotnet-qa',
          label: t('Validation QA & Swagger', 'QA & Swagger check'),
          steps: [
            {
              from: 4,
              to: 2,
              label: 'MSTest + Moq + OpenAPI',
              detail: t(
                'Exécution des tests unitaires .NET (MSTest/Moq) et génération du contrat Swagger.',
                'Runs .NET unit tests (MSTest/Moq) and validates the Swagger OpenAPI contract.'
              )
            },
            {
              from: 4,
              to: 0,
              label: 'Vitest SPA Suite',
              detail: t(
                'Validation automatisée des composants Vue.js et stores Pinia avec Vitest.',
                'Automated verification of Vue.js components and Pinia stores with Vitest.'
              )
            }
          ]
        }
      ];
      return withMeta({ nodes, edges, scenarios });
    }

    if (universe === 'docker') {
      const nodes = [
        makeNode({
          eyebrow: 'IMAGES & CI/CD',
          title: 'Docker & Actions',
          kind: 'cicd-devops',
          pos: [-4.55, 0.34, -2.55],
          tier: 0,
          col: 0,
          techs: ['docker', 'github-actions', 'gitlab-ci', 'phpunit', 'phpstan'],
          items: ['Alpine Dockerfiles', 'GitHub Actions Push', 'GitLab CI · PHPStan'],
          desc: t(
            'Construction d’images Alpine/PHP custom et publication automatisée vers Docker Hub via GitHub Actions et GitLab CI.',
            'Custom Alpine/PHP Dockerfiles with automated Docker Hub build & push through GitHub Actions and GitLab CI.'
          )
        }),
        makeNode({
          eyebrow: t('COMPOSE PROD', 'PROD COMPOSE'),
          title: 'Todo Production',
          kind: 'web-client',
          pos: [-4.55, 0.34, 2.55],
          tier: 0,
          col: 0,
          techs: ['docker-compose', 'nginx', 'php', 'redis', 'postgresql'],
          items: ['Nginx Reverse Proxy', 'PHP Custom + Redis 7', 'Postgres 15 · Bridge'],
          desc: t(
            'Stack Docker Compose à 4 services isolés (Nginx, PHP, PostgreSQL 15, Redis 7) avec surcharge dev/prod et secrets .env.',
            'Four-service Docker Compose stack (Nginx, custom PHP, PostgreSQL 15, Redis 7) on an isolated bridge network with .env secrets.'
          )
        }),
        makeNode({
          eyebrow: t('ORCHESTRATION K8S', 'K8S ORCHESTRATION'),
          title: 'Kubernetes · Quote',
          kind: 'server-core',
          pos: [0.0, 0.62, 0.0],
          tier: 1,
          col: 1,
          isCore: true,
          techs: ['kubernetes', 'fastify', 'node-js', 'docker'],
          items: ['Namespace quote-lab', 'RollingUpdate · /health', 'CPU/RAM Quotas · Service'],
          desc: t(
            'Manifestes Kubernetes déclaratifs pour quote-app (Fastify) : RollingUpdate sans coupure, sondes /health et limites CPU/RAM.',
            'Declarative Kubernetes manifests for quote-app (Fastify): zero-downtime RollingUpdate, /health probes, and CPU/RAM quotas.'
          )
        }),
        makeNode({
          eyebrow: t('PERSISTANCE K8S', 'K8S PERSISTENCE'),
          title: 'PostgreSQL & PVC',
          kind: 'database',
          pos: [4.55, 0.34, -2.55],
          tier: 2,
          col: 2,
          techs: ['postgresql', 'kubernetes'],
          items: ['PVC postgres-data', 'ConfigMap init.sql', 'Secret DATABASE_URL'],
          desc: t(
            'Stockage PostgreSQL 16 persistant via PersistentVolumeClaim, script d’initialisation ConfigMap et secrets injectés.',
            'Persistent PostgreSQL 16 storage via PersistentVolumeClaim, ConfigMap SQL bootstrapping, and injected Kubernetes Secrets.'
          )
        }),
        makeNode({
          eyebrow: 'MULTI-SERVICES',
          title: 'Compose Labs',
          kind: 'testing-qa',
          pos: [4.55, 0.34, 2.55],
          tier: 2,
          col: 2,
          techs: ['express-js', 'mongodb', 'mariadb', 'apache', 'sass'],
          items: ['Node · Express · Mongo', 'PHP · Apache · MariaDB', 'Named Volumes · Sass'],
          desc: t(
            'Laboratoires multi-conteneurs reproductibles couvrant bases Alpine, compilation Sass, MongoDB, MariaDB et réseaux dédiés.',
            'Reproducible multi-container labs covering minimal Alpine builds, Sass compilation, MongoDB, MariaDB, and isolated networks.'
          )
        })
      ];
      const edges = [
        { from: 0, to: 2, label: 'Build & Push' },
        { from: 1, to: 2, label: 'Compose / K8s' },
        { from: 2, to: 3, label: 'PVC · Secrets' },
        { from: 2, to: 4, label: 'Local Stacks' }
      ];
      const scenarios = [
        {
          id: 'k8s-rolling-update',
          label: t('Déploiement RollingUpdate K8s', 'K8s RollingUpdate deploy'),
          steps: [
            {
              from: 0,
              to: 2,
              label: 'Build & load image',
              detail: t(
                'Construction de l’image Docker Fastify et mise à jour du Deployment quote-app dans quote-lab.',
                'Builds the Fastify Docker image and rolls out the updated quote-app Deployment in quote-lab.'
              )
            },
            {
              from: 2,
              to: 3,
              label: 'Mount PVC & ConfigMap',
              detail: t(
                'Le nouveau pod monte le PersistentVolumeClaim postgres-data, la ConfigMap init.sql et le Secret DATABASE_URL.',
                'The new pod mounts the postgres-data PVC, init.sql ConfigMap, and DATABASE_URL Secret.'
              )
            },
            {
              from: 3,
              to: 2,
              label: 'GET /health -> 200 OK',
              detail: t(
                'Une fois la sonde readiness /health validée, le Service bascule le trafic sans coupure (maxUnavailable: 0).',
                'Once the /health readiness probe passes, the Service shifts traffic with zero downtime (maxUnavailable: 0).'
              )
            }
          ]
        },
        {
          id: 'todo-prod-ci',
          label: t('Pipeline CI/CD Todo Production', 'Todo Production CI/CD'),
          steps: [
            {
              from: 0,
              to: 1,
              label: 'GitHub Actions -> Push PHP',
              detail: t(
                'Le workflow GitHub Actions valide le code (PHPUnit/PHPStan) et publie l’image docker/php sur Docker Hub.',
                'GitHub Actions runs PHPUnit/PHPStan checks and publishes the custom docker/php image to Docker Hub.'
              )
            },
            {
              from: 1,
              to: 2,
              label: 'Compose up (4 services)',
              detail: t(
                'Docker Compose démarre Nginx, PHP, PostgreSQL 15 et Redis 7 sur le bridge app-network.',
                'Docker Compose boots Nginx, PHP, PostgreSQL 15, and Redis 7 on the isolated app-network bridge.'
              )
            },
            {
              from: 2,
              to: 4,
              label: 'Named volumes persisted',
              detail: t(
                'Les volumes nommés postgres_data et redis_data isolent l’état entre redémarrages des conteneurs.',
                'Named volumes postgres_data and redis_data isolate state across container restarts.'
              )
            }
          ]
        }
      ];
      return withMeta({ nodes, edges, scenarios });
    }

    return null;
  }

  bindSection(section, signal) {
    const diagram = section.querySelector('.arch-diagram');
    const svg = section.querySelector('.arch-svg');
    if (!diagram || !svg || !svg.querySelector('[data-arch-node]')) return;

    const existing = diagram.querySelector('.arch-ascii-box');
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
    const allNodes = leftNodes.concat([coreNode], rightNodes);
    const nodes3dIndex = new Map();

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

    const nodeEls = [];
    const pipeEls = [];

    const makeNode = (node, padTo = 0, isCore = false) => {
      const wrap = document.createDocumentFragment();
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `arch-ascii__node${isCore ? ' arch-ascii__node--core' : ''}`;
      btn.textContent = node.title;
      wrap.appendChild(btn);
      const extra = Math.max(0, padTo - node.title.length);
      if (extra > 0) wrap.appendChild(document.createTextNode(' '.repeat(extra)));
      nodeEls.push({ btn, node });
      return wrap;
    };

    const makePipe = (text, relatedNodes) => {
      const span = document.createElement('span');
      span.className = 'arch-ascii__pipe';
      span.textContent = text;
      pipeEls.push({ el: span, nodes: relatedNodes });
      return span;
    };

    const dashR = (flow, maxLen) => {
      const label = flow || '';
      const trail = Math.max(2, maxLen - label.length + 2);
      return label ? `── ${label} ${'─'.repeat(trail)}` : '─'.repeat(maxLen + 6);
    };

    const lNodeW = Math.max(...leftNodes.map((n) => n.title.length));
    const lFlowW = leftFlows.length ? Math.max(...leftFlows.map((f) => f.length)) : 4;
    const rFlowW = rightFlows.length ? Math.max(...rightFlows.map((f) => f.length)) : 4;
    const coreW = coreNode.title.length;

    const pre = document.createElement('pre');
    pre.className = 'arch-ascii arch-ascii--horizontal';
    pre.setAttribute('aria-label', svg.getAttribute('aria-label') || 'Architecture');

    const appendLineTo = (target, ...parts) => {
      if (target.childNodes.length) target.appendChild(document.createTextNode('\n'));
      parts.forEach((p) => {
        if (typeof p === 'string') target.appendChild(document.createTextNode(p));
        else if (p) target.appendChild(p);
      });
    };
    const appendLine = (...parts) => appendLineTo(pre, ...parts);

    if (leftNodes.length === 2 && rightNodes.length === 2) {
      // Exact character-column math:
      // Left junction col X_L = lNodeW + 1 + (lFlowW + 6)
      // Right junction col X_R = X_L + 5 ('├──▶ ') + coreW + 3 (' ──') = X_L + coreW + 8
      const xL = lNodeW + 1 + lFlowW + 6;
      const gapMid = ' '.repeat(coreW + 7);
      appendLine(
        makeNode(leftNodes[0], lNodeW),
        ' ',
        makePipe(`${dashR(leftFlows[0], lFlowW)}┐`, [leftNodes[0], coreNode]),
        gapMid,
        makePipe(`┌${dashR(rightFlows[0], rFlowW)}▶`, [coreNode, rightNodes[0]]),
        ' ',
        makeNode(rightNodes[0])
      );
      appendLine(
        ' '.repeat(xL),
        makePipe('├──▶', [leftNodes[0], leftNodes[1], coreNode]),
        ' ',
        makeNode(coreNode, 0, true),
        ' ',
        makePipe('──┤', [coreNode, rightNodes[0], rightNodes[1]])
      );
      appendLine(
        makeNode(leftNodes[1], lNodeW),
        ' ',
        makePipe(`${dashR(leftFlows[1], lFlowW)}┘`, [leftNodes[1], coreNode]),
        gapMid,
        makePipe(`└${dashR(rightFlows[1], rFlowW)}▶`, [coreNode, rightNodes[1]]),
        ' ',
        makeNode(rightNodes[1])
      );
    } else if (leftNodes.length === 1 && rightNodes.length === 2) {
      // Right junction col X_R = lNodeW + 1 + (lFlowW + 6) + 1 ('▶') + 1 + coreW + 1 + 2 ('──')
      const xR = lNodeW + lFlowW + coreW + 12;
      appendLine(
        ' '.repeat(xR),
        makePipe(`┌${dashR(rightFlows[0], rFlowW)}▶`, [coreNode, rightNodes[0]]),
        ' ',
        makeNode(rightNodes[0])
      );
      appendLine(
        makeNode(leftNodes[0], lNodeW),
        ' ',
        makePipe(`${dashR(leftFlows[0], lFlowW)}▶`, [leftNodes[0], coreNode]),
        ' ',
        makeNode(coreNode, 0, true),
        ' ',
        makePipe('──┤', [coreNode, rightNodes[0], rightNodes[1]])
      );
      appendLine(
        ' '.repeat(xR),
        makePipe(`└${dashR(rightFlows[1], rFlowW)}▶`, [coreNode, rightNodes[1]]),
        ' ',
        makeNode(rightNodes[1])
      );
    } else {
      appendLine(
        makeNode(leftNodes[0]),
        ' ',
        makePipe(`${dashR(leftFlows[0], lFlowW)}▶`, [leftNodes[0], coreNode]),
        ' ',
        makeNode(coreNode, 0, true),
        ' ',
        makePipe(`${dashR(rightFlows[0], rFlowW)}▶`, [coreNode, rightNodes[0]]),
        ' ',
        makeNode(rightNodes[0])
      );
    }

    // Vertical ASCII topology for mobile / narrow viewports (zero horizontal scroll)
    const preV = document.createElement('pre');
    preV.className = 'arch-ascii arch-ascii--vertical';
    preV.setAttribute('aria-label', svg.getAttribute('aria-label') || 'Architecture');
    const appendLineV = (...parts) => appendLineTo(preV, ...parts);

    if (leftNodes.length === 2) {
      appendLineV(makePipe('┌ ', [leftNodes[0], coreNode]), makeNode(leftNodes[0]));
      appendLineV(makePipe(`│   ${leftFlows[0] || ''}`, [leftNodes[0], coreNode]));
      appendLineV(
        makePipe('├', [leftNodes[0], leftNodes[1], coreNode]),
        makePipe(' ', [leftNodes[1], coreNode]),
        makeNode(leftNodes[1])
      );
      appendLineV(
        makePipe('│', [leftNodes[0], leftNodes[1], coreNode]),
        makePipe(`   ${leftFlows[1] || ''}`, [leftNodes[1], coreNode])
      );
      appendLineV(makePipe('▼', [leftNodes[0], leftNodes[1], coreNode]));
    } else {
      appendLineV(makeNode(leftNodes[0]));
      appendLineV(makePipe(`│   ${leftFlows[0] || ''}`, [leftNodes[0], coreNode]));
      appendLineV(makePipe('▼', [leftNodes[0], coreNode]));
    }

    appendLineV(makeNode(coreNode, 0, true));

    if (rightNodes.length === 2) {
      appendLineV(
        makePipe('├', [coreNode, rightNodes[0], rightNodes[1]]),
        makePipe(`── ${rightFlows[0] || ''}`, [coreNode, rightNodes[0]])
      );
      appendLineV(
        makePipe('│', [coreNode, rightNodes[1]]),
        makePipe('   └─▶ ', [coreNode, rightNodes[0]]),
        makeNode(rightNodes[0])
      );
      appendLineV(makePipe(`└── ${rightFlows[1] || ''}`, [coreNode, rightNodes[1]]));
      appendLineV(makePipe('    └─▶ ', [coreNode, rightNodes[1]]), makeNode(rightNodes[1]));
    } else {
      appendLineV(makePipe(`│   ${rightFlows[0] || ''}`, [coreNode, rightNodes[0]]));
      appendLineV(makePipe('▼', [coreNode, rightNodes[0]]));
      appendLineV(makeNode(rightNodes[0]));
    }

    const box = document.createElement('div');
    box.className = 'arch-ascii-box';

    const isFr = currentLocale() === 'fr';
    const universe = document.body.dataset.universe || '';
    const custom3d = this.getProjectBlueprint3D(universe, isFr);
    const showcase3d = true;
    const toolbar = document.createElement('div');
    toolbar.className = 'arch-ascii__toolbar';
    toolbar.innerHTML = `
      <div class="arch-ascii__modes" role="tablist" aria-label="${isFr ? 'Vue d’architecture' : 'Architecture view'}">
        <button type="button" role="tab" class="arch-ascii__mode" data-arch-mode="3d" aria-selected="false">${ui.mode3d || '3D Iso'}</button>
        <button type="button" role="tab" class="arch-ascii__mode is-active" data-arch-mode="ascii" aria-selected="true">${ui.modeAscii || 'ASCII'}</button>
      </div>
      <div class="arch-ascii__3d-actions" data-arch-3d-actions hidden>
        <button type="button" class="arch-ascii__reset" data-arch-3d-explode aria-pressed="false">${ui.layers3d || 'Layers'}</button>
        <button type="button" class="arch-ascii__reset" data-arch-3d-trace>${ui.trace3d || 'Trace'}</button>
        ${custom3d?.fault ? `<button type="button" class="arch-ascii__reset arch-ascii__reset--fault" data-arch-3d-fault aria-pressed="false">${isFr ? 'Panne' : 'Fault'}</button>` : ''}
        <button type="button" class="arch-ascii__reset" data-arch-3d-zoom="in" aria-label="${isFr ? 'Zoom avant' : 'Zoom in'}">+</button>
        <button type="button" class="arch-ascii__reset" data-arch-3d-zoom="out" aria-label="${isFr ? 'Zoom arrière' : 'Zoom out'}">−</button>
        <button type="button" class="arch-ascii__reset" data-arch-3d-reset>${ui.reset3d || 'Reset'}</button>
      </div>
    `;

    const wrap = document.createElement('div');
    wrap.className = 'arch-ascii__wrap';
    wrap.append(pre, preV);

    const stage3d = document.createElement('div');
    stage3d.className = 'arch-3d__stage';
    stage3d.hidden = true;
    const isTouchEnv = () => typeof window.matchMedia === 'function' && window.matchMedia('(hover: none)').matches;
    stage3d.innerHTML = `
      <span class="arch-3d__corner is-tl" aria-hidden="true">┌</span>
      <span class="arch-3d__corner is-tr" aria-hidden="true">┐</span>
      <span class="arch-3d__corner is-bl" aria-hidden="true">└</span>
      <span class="arch-3d__corner is-br" aria-hidden="true">┘</span>
      <span class="arch-3d__hint" aria-hidden="true">${isTouchEnv() ? ui.hint3dTouch || 'Drag to orbit · tap a module to inspect & trace' : ui.hint3d || 'Drag to orbit · click a module to focus & trace flow · double-click to reset'}</span>
    `;

    const nav3d = document.createElement('div');
    nav3d.className = 'arch-3d__nav';
    nav3d.hidden = true;
    const nav3dBtns = [];
    const navSource = custom3d ? custom3d.nodes : allNodes;
    navSource.forEach((n, idx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `arch-3d__nav-pill${n === coreNode || n.isCore ? ' is-core' : ''}`;
      b.textContent = n.title;
      b.addEventListener(
        'click',
        () => {
          scenarioBtns.forEach((sb) => sb.classList.remove('is-playing'));
          if (arch3dInstance) arch3dInstance.focusNode(idx);
          highlight(n);
        },
        { signal }
      );
      nav3d.appendChild(b);
      nav3dBtns.push({ btn: b, node: n });
    });

    const scenarioBar = document.createElement('div');
    scenarioBar.className = 'arch-3d__scenarios';
    scenarioBar.hidden = true;
    const scenarioBtns = [];
    const scenariosList = custom3d?.scenarios || [];
    if (scenariosList.length) {
      const scLabel = document.createElement('span');
      scLabel.className = 'arch-3d__scenarios-label';
      scLabel.textContent = isFr ? 'Scénarios :' : 'Live flows:';
      scenarioBar.appendChild(scLabel);

      scenariosList.forEach((sc) => {
        const sb = document.createElement('button');
        sb.type = 'button';
        sb.className = 'arch-3d__scenario-btn';
        sb.innerHTML = `<span class="arch-3d__scenario-play" aria-hidden="true">▶</span><span>${sc.label}</span>`;
        sb.addEventListener(
          'click',
          () => {
            if (!arch3dInstance) return;
            const wasPlaying = sb.classList.contains('is-playing');
            scenarioBtns.forEach((b) => b.classList.remove('is-playing'));
            if (wasPlaying) {
              arch3dInstance.stopSequence(true);
              setDefaultStatus();
              return;
            }
            sb.classList.add('is-playing');
            const total = sc.steps.length;
            arch3dInstance.playSequence(sc.steps, {
              onStep: (stepIdx, step) => {
                const fromNode = navSource[step.from];
                const toNode = navSource[step.to];
                status.classList.add('is-inspecting', 'is-playing-seq');
                nav3dBtns.forEach(({ btn }, i) => {
                  btn.classList.toggle('is-active', i === step.from || i === step.to);
                });
                statusText.innerHTML = '';

                const head = document.createElement('div');
                head.className = 'arch-inspector__head';
                const badge = document.createElement('span');
                badge.className = 'arch-inspector__eyebrow';
                badge.textContent = `${isFr ? 'ÉTAPE' : 'STEP'} ${stepIdx + 1}/${total}`;
                const title = document.createElement('strong');
                title.className = 'arch-inspector__title';
                title.textContent = `${fromNode?.title || ''} → ${toNode?.title || ''}`;
                head.append(badge, title);

                if (step.label) {
                  const proto = document.createElement('span');
                  proto.className = 'arch-inspector__spec is-accent';
                  proto.textContent = step.label;
                  head.appendChild(proto);
                }
                if (step.ms) {
                  let cumMs = 0;
                  for (let k = 0; k <= stepIdx; k++) cumMs += sc.steps[k]?.ms || 0;
                  const lat = document.createElement('span');
                  lat.className = 'arch-inspector__spec arch-inspector__latency';
                  lat.textContent = `+${step.ms} ms · ${cumMs} ms`;
                  head.appendChild(lat);
                }
                statusText.appendChild(head);

                if (step.detail) {
                  const desc = document.createElement('p');
                  desc.className = 'arch-inspector__desc';
                  desc.textContent = step.detail;
                  statusText.appendChild(desc);
                }

                const prog = document.createElement('div');
                prog.className = 'arch-inspector__progress';
                for (let k = 0; k < total; k++) {
                  const seg = document.createElement('span');
                  seg.className = `arch-inspector__progress-seg${k < stepIdx ? ' is-done' : k === stepIdx ? ' is-cur' : ''}`;
                  prog.appendChild(seg);
                }
                statusText.appendChild(prog);
                statusCta.hidden = true;
              },
              onComplete: () => {
                sb.classList.remove('is-playing');
                status.classList.remove('is-playing-seq');
              }
            });
          },
          { signal }
        );
        scenarioBar.appendChild(sb);
        scenarioBtns.push(sb);
      });

      // Domain-authentic live micro-control per project (drives the 3D maquette directly!)
      if (universe === 'smarthome-lite') {
        const ctrl = document.createElement('label');
        ctrl.className = 'arch-3d__micro-ctrl';
        ctrl.innerHTML = `
          <span class="arch-3d__micro-label">${isFr ? 'Lampe' : 'Lamp'}</span>
          <input type="range" min="0" max="100" value="65" class="arch-3d__slider" aria-label="${isFr ? 'Intensité lampe Z-Wave' : 'Z-Wave lamp brightness'}" />
          <span class="arch-3d__micro-val">65%</span>
        `;
        const slider = ctrl.querySelector('input');
        const valEl = ctrl.querySelector('.arch-3d__micro-val');
        slider.addEventListener(
          'input',
          () => {
            const v = Number(slider.value);
            valEl.textContent = `${v}%`;
            arch3dInstance?.setNodeGlow(2, v / 100);
          },
          { signal }
        );
        slider.addEventListener(
          'change',
          () => {
            const v = Number(slider.value);
            if (!arch3dInstance) return;
            scenarioBtns.forEach((b) => b.classList.remove('is-playing'));
            arch3dInstance.playSequence(
              [
                { from: 0, to: 3, duration: 0.7 },
                { from: 3, to: 2, duration: 0.7 }
              ],
              {
                onStep: (i) => {
                  status.classList.add('is-inspecting');
                  statusText.innerHTML = '';
                  const head = document.createElement('div');
                  head.className = 'arch-inspector__head';
                  const eye = document.createElement('span');
                  eye.className = 'arch-inspector__eyebrow';
                  eye.textContent = i === 0 ? 'NEXT.JS → FASTAPI' : 'FASTAPI → RASPBERRY PI 4';
                  const tit = document.createElement('strong');
                  tit.className = 'arch-inspector__title';
                  tit.textContent = v === 0 ? (isFr ? 'Extinction Z-Wave' : 'Z-Wave Off') : `SET brightness = ${v}%`;
                  const pay = document.createElement('span');
                  pay.className = 'arch-inspector__spec is-accent';
                  pay.textContent = `{"light_id":1,"dim":${v}}`;
                  head.append(eye, tit, pay);
                  statusText.appendChild(head);
                  statusCta.hidden = true;
                }
              }
            );
          },
          { signal }
        );
        scenarioBar.appendChild(ctrl);
      } else if (universe === 'shared-ia') {
        const ctrl = document.createElement('div');
        ctrl.className = 'arch-3d__micro-ctrl';
        const lbl = document.createElement('span');
        lbl.className = 'arch-3d__micro-label';
        lbl.textContent = isFr ? 'Quorum :' : 'Quorum:';
        ctrl.appendChild(lbl);
        const votes = [true, true, false, false];
        const vBtns = votes.map((on, i) => {
          const vb = document.createElement('button');
          vb.type = 'button';
          vb.className = `arch-3d__vote-btn${on ? ' is-yes' : ''}`;
          vb.textContent = `M${i + 1}`;
          vb.addEventListener(
            'click',
            () => {
              votes[i] = !votes[i];
              vb.classList.toggle('is-yes', votes[i]);
              const count = votes.filter(Boolean).length;
              if (!arch3dInstance) return;
              if (count >= 3) {
                scenarioBtns[0]?.click();
              } else {
                arch3dInstance.playRejection(0, 1);
                status.classList.add('is-inspecting');
                statusText.innerHTML = '';
                const head = document.createElement('div');
                head.className = 'arch-inspector__head';
                const eye = document.createElement('span');
                eye.className = 'arch-inspector__eyebrow';
                eye.textContent = `${isFr ? 'QUORUM' : 'QUORUM'} ${count}/4`;
                const tit = document.createElement('strong');
                tit.className = 'arch-inspector__title';
                tit.textContent = isFr ? 'Appel OpenAI verrouillé (vote insuffisant)' : 'OpenAI call locked (quorum not met)';
                head.append(eye, tit);
                statusText.appendChild(head);
                statusCta.hidden = true;
              }
            },
            { signal }
          );
          ctrl.appendChild(vb);
          return vb;
        });
        scenarioBar.appendChild(ctrl);
      } else if (universe === 'heva') {
        const rejBtn = document.createElement('button');
        rejBtn.type = 'button';
        rejBtn.className = 'arch-3d__scenario-btn arch-3d__scenario-btn--warn';
        rejBtn.textContent = isFr ? '✕ Tester OTP 403' : '✕ Test OTP 403';
        rejBtn.addEventListener(
          'click',
          () => {
            if (!arch3dInstance) return;
            scenarioBtns.forEach((b) => b.classList.remove('is-playing'));
            arch3dInstance.playRejection(1, 2);
            status.classList.add('is-inspecting');
            statusText.innerHTML = '';
            const head = document.createElement('div');
            head.className = 'arch-inspector__head';
            const eye = document.createElement('span');
            eye.className = 'arch-inspector__eyebrow';
            eye.textContent = 'HTTP 403 · OTP/2FA';
            const tit = document.createElement('strong');
            tit.className = 'arch-inspector__title';
            tit.textContent = isFr
              ? 'Requête Admin rejetée avant la couche Domaine'
              : 'Admin request rejected before Domain layer';
            head.append(eye, tit);
            statusText.appendChild(head);
            statusCta.hidden = true;
          },
          { signal }
        );
        scenarioBar.appendChild(rejBtn);
      }
    }

    const status = document.createElement('div');
    status.className = 'arch-ascii__status';
    status.setAttribute('aria-live', 'polite');
    const statusText = document.createElement('div');
    statusText.className = 'arch-ascii__status-text';
    const statusCta = document.createElement('button');
    statusCta.type = 'button';
    statusCta.className = 'arch-ascii__status-cta';
    statusCta.hidden = true;
    status.append(statusText, statusCta);

    let activeTouchNode = null;
    let currentNode = null;

    const setDefaultStatus = () => {
      currentNode = null;
      status.classList.remove('is-inspecting');
      statusText.innerHTML = '';
      const hintSpan = document.createElement('span');
      hintSpan.className = 'arch-ascii__status-hint';
      hintSpan.textContent = (isTouchEnv() ? ui.hintTouch : ui.hint) || 'Hover a node to inspect · click to filter projects';
      statusText.appendChild(hintSpan);
      statusText.removeAttribute('title');
      statusCta.textContent = '';
      statusCta.hidden = true;
      nav3dBtns.forEach(({ btn }) => btn.classList.remove('is-active'));
    };
    setDefaultStatus();

    if (!showcase3d) toolbar.hidden = true;
    box.append(toolbar, scenarioBar, wrap, stage3d, nav3d, status);
    diagram.insertBefore(box, diagram.firstChild);
    diagram.classList.add('is-ascii');

    const clear = () => {
      activeTouchNode = null;
      nodeEls.forEach(({ btn }) => btn.classList.remove('is-hot', 'is-dim'));
      pipeEls.forEach(({ el }) => el.classList.remove('is-hot', 'is-dim'));
      setDefaultStatus();
    };

    const goFilter = (techs) => {
      if (!techs.length) return;
      const locale = currentLocale();
      softNavigateTo(`/${locale}/?tech=${encodeURIComponent(techs.join(','))}#projects`);
    };

    const highlight = (targetNode) => {
      currentNode = targetNode;
      status.classList.add('is-inspecting');
      nodeEls.forEach(({ btn, node }) => {
        const match = node === targetNode;
        btn.classList.toggle('is-hot', match);
        btn.classList.toggle('is-dim', !match);
      });
      pipeEls.forEach(({ el, nodes }) => {
        const match = nodes.includes(targetNode);
        el.classList.toggle('is-hot', match);
        el.classList.toggle('is-dim', !match);
      });
      nav3dBtns.forEach(({ btn, node }) => {
        btn.classList.toggle('is-active', node === targetNode);
      });

      statusText.innerHTML = '';
      const head = document.createElement('div');
      head.className = 'arch-inspector__head';
      if (targetNode.eyebrow) {
        const eye = document.createElement('span');
        eye.className = 'arch-inspector__eyebrow';
        eye.textContent = targetNode.eyebrow;
        head.appendChild(eye);
      }
      const strong = document.createElement('strong');
      strong.className = 'arch-inspector__title';
      strong.textContent = targetNode.title;
      head.appendChild(strong);
      statusText.appendChild(head);

      if (targetNode.items.length) {
        const specsRow = document.createElement('div');
        specsRow.className = 'arch-inspector__specs';
        targetNode.items.forEach((item) => {
          const pill = document.createElement('span');
          pill.className = 'arch-inspector__spec';
          pill.textContent = item;
          specsRow.appendChild(pill);
        });
        statusText.appendChild(specsRow);
      }

      const leg = targetNode.desc || legendMap.get(targetNode.layer) || '';
      if (leg) {
        const desc = document.createElement('p');
        desc.className = 'arch-inspector__desc';
        desc.textContent = leg;
        statusText.appendChild(desc);
      }

      if (targetNode.techs.length) {
        statusCta.textContent = ui.filterCta || 'Filter projects →';
        statusCta.hidden = false;
      } else {
        statusCta.textContent = '';
        statusCta.hidden = true;
      }
    };

    statusCta.addEventListener(
      'click',
      () => {
        if (currentNode?.techs?.length) goFilter(currentNode.techs);
      },
      { signal }
    );

    // Lazy-loaded Three.js 3D Isometric Architecture toggle
    const modeBtns = Array.from(toolbar.querySelectorAll('[data-arch-mode]'));
    const actions3d = toolbar.querySelector('[data-arch-3d-actions]');
    const explodeBtn = toolbar.querySelector('[data-arch-3d-explode]');
    const traceBtn = toolbar.querySelector('[data-arch-3d-trace]');
    const faultBtn = toolbar.querySelector('[data-arch-3d-fault]');
    const zoomInBtn = toolbar.querySelector('[data-arch-3d-zoom="in"]');
    const zoomOutBtn = toolbar.querySelector('[data-arch-3d-zoom="out"]');
    const reset3dBtn = toolbar.querySelector('[data-arch-3d-reset]');
    let arch3dInstance = null;
    let arch3dLoading = false;
    let desiredMode = 'ascii';

    const setArchMode = async (mode) => {
      desiredMode = mode;
      const is3d = mode === '3d';
      wrap.hidden = is3d;
      stage3d.hidden = !is3d;
      nav3d.hidden = !is3d;
      scenarioBar.hidden = !is3d || !scenariosList.length;
      if (actions3d) actions3d.hidden = !is3d;
      modeBtns.forEach((b) => {
        const active = b.getAttribute('data-arch-mode') === mode;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      if (!is3d || arch3dInstance || arch3dLoading) return;
      arch3dLoading = true;

      const bundle = await loadThreeScenesBundle();
      arch3dLoading = false;
      if (!bundle?.ArchDiagram3D || signal.aborted || desiredMode !== '3d' || arch3dInstance) return;

      const nodes3d = [];
      const edges3d = [];
      if (custom3d) {
        custom3d.nodes.forEach((n, idx) => {
          nodes3dIndex.set(n, idx);
          nodes3d.push({ ...n, ref: n });
        });
        custom3d.edges.forEach((e) => edges3d.push({ ...e }));
      } else {
        const leftIdx = [];
        leftNodes.forEach((n) => {
          leftIdx.push(nodes3d.length);
          nodes3dIndex.set(n, nodes3d.length);
          nodes3d.push({
            title: n.title,
            eyebrow: n.eyebrow,
            layer: n.layer,
            techs: n.techs,
            items: n.items,
            col: 0,
            ref: n
          });
        });
        const coreIdx = nodes3d.length;
        nodes3dIndex.set(coreNode, coreIdx);
        nodes3d.push({
          title: coreNode.title,
          eyebrow: coreNode.eyebrow,
          layer: coreNode.layer,
          techs: coreNode.techs,
          items: coreNode.items,
          col: 1,
          isCore: true,
          ref: coreNode
        });
        const rightIdx = [];
        rightNodes.forEach((n) => {
          rightIdx.push(nodes3d.length);
          nodes3dIndex.set(n, nodes3d.length);
          nodes3d.push({
            title: n.title,
            eyebrow: n.eyebrow,
            layer: n.layer,
            techs: n.techs,
            items: n.items,
            col: 2,
            ref: n
          });
        });
        leftIdx.forEach((from, i) => edges3d.push({ from, to: coreIdx, label: leftFlows[i] || '' }));
        rightIdx.forEach((to, i) => edges3d.push({ from: coreIdx, to, label: rightFlows[i] || '' }));
      }

      try {
        arch3dInstance = new bundle.ArchDiagram3D(stage3d, {
          nodes: nodes3d,
          edges: edges3d,
          palette: readThreeScenesPalette(),
          onHover: (n3d) => {
            if (!n3d?.ref) clear();
            else highlight(n3d.ref);
          },
          onSelect: (n3d) => {
            if (n3d?.ref?.techs?.length) goFilter(n3d.ref.techs);
          }
        });
        window.__arch3DInstances = window.__arch3DInstances || new Set();
        window.__arch3DInstances.add(arch3dInstance);
        window.__focusArch3DModule = (query) => {
          const q = (query || '').toLowerCase();
          const idx = navSource.findIndex((n) => {
            const hay = `${n.eyebrow || ''} ${n.title || ''} ${(n.items || []).join(' ')} ${(n.techs || []).join(' ')}`.toLowerCase();
            return hay.includes(q);
          });
          const targetIdx = idx >= 0 ? idx : Math.max(0, navSource.findIndex((n) => n.isCore));
          smoothScrollToTarget(section, { block: 'center' });
          if (desiredMode !== '3d') setArchMode('3d');
          setTimeout(() => {
            if (!arch3dInstance) return;
            scenarioBtns.forEach((sb) => sb.classList.remove('is-playing'));
            arch3dInstance.setFaultNode(-1);
            faultBtn?.classList.remove('is-active');
            faultBtn?.setAttribute('aria-pressed', 'false');
            arch3dInstance.focusNode(targetIdx);
            highlight(navSource[targetIdx]);
          }, 260);
        };
        stage3d.classList.add('is-ready');
      } catch {
        setArchMode('ascii');
      }
    };

    modeBtns.forEach((btn) => {
      btn.addEventListener(
        'click',
        () => {
          const m = btn.getAttribute('data-arch-mode');
          if (m === 'ascii' || m === '3d') setArchMode(m);
        },
        { signal }
      );
    });
    explodeBtn?.addEventListener(
      'click',
      () => {
        if (!arch3dInstance) return;
        const on = arch3dInstance.toggleExplode();
        explodeBtn.classList.toggle('is-active', on);
        explodeBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      },
      { signal }
    );
    traceBtn?.addEventListener(
      'click',
      () => {
        if (!arch3dInstance) return;
        const cur = arch3dInstance.getFocusedIndex();
        const coreTarget = custom3d ? custom3d.nodes.findIndex((n) => n.isCore) : nodes3dIndex.get(coreNode);
        arch3dInstance.traceFrom(cur >= 0 ? cur : coreTarget >= 0 ? coreTarget : 0);
      },
      { signal }
    );
    faultBtn?.addEventListener(
      'click',
      () => {
        if (!arch3dInstance || !custom3d?.fault) return;
        const active = arch3dInstance.getFaultNode() >= 0;
        scenarioBtns.forEach((sb) => sb.classList.remove('is-playing'));
        if (active) {
          arch3dInstance.setFaultNode(-1);
          faultBtn.classList.remove('is-active');
          faultBtn.setAttribute('aria-pressed', 'false');
          setDefaultStatus();
          return;
        }
        const f = custom3d.fault;
        arch3dInstance.setFaultNode(f.nodeIdx);
        faultBtn.classList.add('is-active');
        faultBtn.setAttribute('aria-pressed', 'true');
        status.classList.add('is-inspecting');
        statusText.innerHTML = '';
        const head = document.createElement('div');
        head.className = 'arch-inspector__head';
        const eye = document.createElement('span');
        eye.className = 'arch-inspector__eyebrow';
        eye.textContent = isFr ? 'PANNE SIMULÉE' : 'SIMULATED FAULT';
        const tit = document.createElement('strong');
        tit.className = 'arch-inspector__title';
        tit.textContent = f.title;
        head.append(eye, tit);
        const p1 = document.createElement('p');
        p1.className = 'arch-inspector__desc';
        p1.textContent = `${f.impact} ${f.resilience}`;
        statusText.append(head, p1);
        statusCta.hidden = true;
      },
      { signal }
    );
    zoomInBtn?.addEventListener('click', () => arch3dInstance?.zoomBy(-1.4), { signal });
    zoomOutBtn?.addEventListener('click', () => arch3dInstance?.zoomBy(1.4), { signal });
    reset3dBtn?.addEventListener(
      'click',
      () => {
        if (!arch3dInstance) return;
        scenarioBtns.forEach((sb) => sb.classList.remove('is-playing'));
        status.classList.remove('is-playing-seq');
        faultBtn?.classList.remove('is-active');
        faultBtn?.setAttribute('aria-pressed', 'false');
        if (arch3dInstance.isExploded()) {
          arch3dInstance.setExploded(false);
          explodeBtn?.classList.remove('is-active');
          explodeBtn?.setAttribute('aria-pressed', 'false');
        }
        arch3dInstance.resetView();
      },
      { signal }
    );

    // Default to 3D Iso on all viewports when motion is not reduced
    const prefersReduced = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      setArchMode('3d');
    }
    signal.addEventListener('abort', () => {
      if (arch3dInstance) {
        arch3dInstance.destroy();
        window.__arch3DInstances?.delete(arch3dInstance);
        arch3dInstance = null;
      }
    });

    nodeEls.forEach(({ btn, node }) => {
      btn.addEventListener(
        'pointerenter',
        (e) => {
          if (e.pointerType === 'touch') return;
          highlight(node);
        },
        { signal }
      );
      btn.addEventListener(
        'pointerleave',
        (e) => {
          if (e.pointerType === 'touch') return;
          clear();
        },
        { signal }
      );
      btn.addEventListener('focus', () => highlight(node), { signal });
      btn.addEventListener(
        'blur',
        () => {
          if (!isTouchEnv()) clear();
        },
        { signal }
      );
      btn.addEventListener(
        'click',
        (e) => {
          e.preventDefault();
          if (isTouchEnv() && activeTouchNode !== node) {
            activeTouchNode = node;
            highlight(node);
            return;
          }
          goFilter(node.techs);
        },
        { signal }
      );
    });

    document.addEventListener(
      'click',
      (e) => {
        if (activeTouchNode && !box.contains(e.target)) clear();
      },
      { signal }
    );

    signal.addEventListener('abort', () => {
      box.remove();
      diagram.classList.remove('is-ascii');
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
        const desc = clone.textContent.replace(/^[\s·:\-–-]+/, '').trim();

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
          btn.setAttribute('aria-label', `${shotLabel.replace('↗', '').trim()} - ${title}`);
          btn.addEventListener(
            'click',
            () => {
              if (window.__gallerySpotlight) window.__gallerySpotlight.show(matchIdx);
            },
            { signal }
          );
          li.appendChild(btn);
        } else if (document.querySelector('[data-arch-section]')) {
          const btn3d = document.createElement('button');
          btn3d.type = 'button';
          btn3d.className = 'project-features__shot';
          btn3d.textContent = '3D ↑';
          btn3d.setAttribute('aria-label', `3D - ${title}`);
          btn3d.addEventListener(
            'click',
            () => {
              const token = this.normalize(title).split(' ')[0] || title;
              window.__focusArch3DModule?.(token);
            },
            { signal }
          );
          li.appendChild(btn3d);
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
    const actions = body.querySelector('.project-actions');
    if (!actions || actions.querySelector('[data-discuss-project]')) return;

    const catalog = await getProjectsCatalog();
    if (signal.aborted || !catalog?.projects?.length) return;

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
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target;
      if (
        target instanceof Element &&
        target.closest('input, textarea, select, [contenteditable="true"], .cmd-palette, .mini-term, .spotlight')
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

    document.addEventListener('keydown', onKeyDown, { signal });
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
    this.commands = ['help', 'whoami', 'projects', 'open', 'stack', 'cv', 'contact', 'feed', 'pause', 'clear', 'exit'];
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
        <span class="mini-term__title">&gt;_ melih@portfolio</span>
        <div class="mini-term__head-actions">
          <span class="mini-term__hint">Tab · ↑↓ · Esc</span>
          <button type="button" class="mini-term__close" data-term-close aria-label="${uiStrings().spotlight?.close || 'Close'}">×</button>
        </div>
      </div>
      <div class="mini-term__log" data-term-log role="log" aria-live="polite"></div>
      <form class="mini-term__form" data-term-form autocomplete="off">
        <span class="mini-term__prompt" aria-hidden="true">melih@portfolio:~$</span>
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
      this.printLine(`melih@portfolio:~$ ${raw}`, 'is-cmd');
      this.execute(raw);
    });

    this.root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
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
      if (match) this.input.value = match + (['open', 'stack'].includes(match) ? ' ' : '');
      return;
    }
    const cmd = parts[0].toLowerCase();
    const arg = (parts[1] || '').toLowerCase();
    if (cmd === 'open' && window.__projectsCatalog?.projects) {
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
        smoothScrollToTarget(contactEl);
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

    if (cmd === 'theme' || cmd === 'dark' || cmd === 'light') {
      const target = cmd === 'dark' ? 'dark' : cmd === 'light' ? 'light' : getEffectiveColorScheme() === 'dark' ? 'light' : 'dark';
      applyTheme(target, { animate: true });
      this.printLine(target === 'dark' ? 'Theme: dark (Sumi ink)' : 'Theme: light (Washi paper)', 'is-accent');
      return;
    }

    if (cmd === 'pause') {
      toggleOceanPause();
      const paused = isOceanPaused();
      this.printLine(paused ? (uiStrings().toast?.oceanPaused || 'Paused') : (uiStrings().toast?.oceanResumed || 'Resumed'), 'is-accent');
      return;
    }

    if (cmd === 'projects' || cmd === 'ls') {
      const catalog = await getProjectsCatalog();
      const list = catalog?.projects || [];
      list.slice(0, 12).forEach((p) => {
        const title = (p.titles && p.titles[locale]) || p.id;
        const href = p.githubOnly ? p.githubUrl : p.detailPaths && p.detailPaths[locale];
        const stack = (p.technologies || []).slice(0, 3).join(' · ');
        this.printRow(p.id, `${title}${stack ? ` - ${stack}` : ''}`, href, !!p.githubOnly);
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
          if (target) smoothScrollToTarget(target);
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
    this.root.setAttribute('aria-label', ui.dialogLabel || 'Mini-terminal');
    this.input.placeholder = ui.placeholder || 'help, whoami, projects, feed, pause…';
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
function loadThreeScenesBundle() {
  if (typeof window.ArchDiagram3D === 'function') {
    return Promise.resolve({ ArchDiagram3D: window.ArchDiagram3D });
  }
  if (threeScenesPromise) return threeScenesPromise;
  threeScenesPromise = new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = '/assets/js/three-scenes.min.js';
    s.async = true;
    s.onload = () => {
      if (typeof window.ArchDiagram3D === 'function') {
        resolve({ ArchDiagram3D: window.ArchDiagram3D });
      } else {
        threeScenesPromise = null;
        resolve(null);
      }
    };
    s.onerror = () => {
      threeScenesPromise = null;
      s.remove();
      resolve(null);
    };
    document.head.appendChild(s);
  });
  return threeScenesPromise;
}

class CardSpotlight {
  constructor(signal) {
    if (systemReducedMotion()) return;
    if (typeof window.matchMedia === 'function' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const cards = document.querySelectorAll('.project-card');
    if (!cards.length) return;
    let lastRippleAt = 0;
    cards.forEach((card) => {
      card.addEventListener(
        'pointerenter',
        (e) => {
          const now = performance.now();
          if (now - lastRippleAt > 260 && window.__oceanEngine?.ripple) {
            lastRippleAt = now;
            window.__oceanEngine.ripple(e.clientX, e.clientY);
          }
        },
        { passive: true, signal }
      );
    });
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
  new SiteChrome(signal);
  new OceanQuietZones(signal);
  syncCopyrightYears();
  ensureFooterRoseMark();
  ensureHeaderThemeToggle(signal);
  new PondContemplation(signal);
  new ColophonModal(signal);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    applyOceanPowerSave(true);
  }
  new OceanPauseHotkey(signal);
  new OceanInteractHotkeys(signal);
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
  new CardSpotlight(signal);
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
  new ScrollReveal(signal);
  new ScrollDynamics(signal);
  document.querySelectorAll('[data-express-tour]').forEach((btn) => {
    btn.addEventListener(
      'click',
      (e) => {
        e.preventDefault();
        if (window.__projectFilters) {
          window.__projectFilters.activateExpressTour();
        }
        const target = document.getElementById('projects');
        if (target) smoothScrollToTarget(target);
      },
      { signal }
    );
  });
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

    this.curtain = document.createElement('div');
    this.curtain.className = 'sumi-curtain';
    this.curtain.setAttribute('aria-hidden', 'true');
    this.curtain.innerHTML =
      '<div class="sumi-curtain__inner"><img class="sumi-curtain__logo" src="/assets/img/logo.png" alt="" decoding="async" /><span class="sumi-curtain__mask"><span class="sumi-curtain__title"></span></span></div>';
    document.body.appendChild(this.curtain);
    this.curtainTitle = this.curtain.querySelector('.sumi-curtain__title');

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
      uniform vec3 uBase;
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

        // Rich Sumi-e pond ink (dark) or Washi paper (light) with delicate calligraphy veins
        float vein = smoothstep(0.58, 0.78, n2) * 0.1;
        vec3 inkCol = mix(uBase, uGold, vein);
        vec3 rimCol = mix(uGold, uAccent, smoothstep(0.32, 0.72, n1 + grain));

        vec3 col = mix(inkCol, rimCol * 1.12, clamp(rim * 0.85, 0.0, 1.0));
        float alpha = clamp(inkMask * 0.98 + rim * 0.75, 0.0, 1.0);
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
    this.uBase = gl.getUniformLocation(prog, 'uBase');

    this.originX = 0.5;
    this.originY = 0.5;
    this.accentRgb = [0.82, 0.24, 0.27];
    this.goldRgb = [0.84, 0.65, 0.35];
    this.baseRgb = [0.016, 0.027, 0.047];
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
    const isLight = getEffectiveColorScheme() === 'light';
    this.baseRgb = isLight ? [0.95, 0.925, 0.88] : [0.016, 0.027, 0.047];
    if (!palette) return;
    const acc = parseCssHexToRgb(palette.accents?.[0], [209, 62, 70]);
    const gld = parseCssHexToRgb(palette.accents?.[2], [214, 164, 90]);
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
    gl.uniform3fv(this.uBase, this.baseRgb);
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

  bloomIn(origin, palette, { label = '', showLogo = false } = {}) {
    if (!this.supported) return Promise.resolve();
    this.resize();
    this.originX = typeof origin?.x === 'number' ? Math.max(0.05, Math.min(0.95, origin.x / Math.max(1, window.innerWidth))) : 0.5;
    this.originY = typeof origin?.y === 'number' ? 1 - Math.max(0.05, Math.min(0.95, origin.y / Math.max(1, window.innerHeight))) : 0.5;
    this.setColors(palette);
    this.canvas.hidden = false;
    if (this.curtain && this.curtainTitle) {
      this.curtainTitle.textContent = showLogo ? '' : label || '';
      this.curtain.classList.remove('is-leaving', 'is-logo-only', 'is-title-only');
      if (showLogo) {
        this.curtain.classList.add('is-logo-only', 'is-active');
      } else if (label) {
        this.curtain.classList.add('is-title-only', 'is-active');
      } else {
        this.curtain.classList.remove('is-active');
      }
    }
    return this.animate(0, 1, 380);
  }

  async dissolveOut(palette) {
    if (!this.supported) return;
    if (palette) this.setColors(palette);
    if (this.curtain && this.curtain.classList.contains('is-active')) {
      await new Promise((r) => setTimeout(r, 140));
      this.curtain.classList.add('is-leaving');
    }
    await this.animate(1, 2, 480);
    this.canvas.hidden = true;
    if (this.curtain) {
      this.curtain.classList.remove('is-active', 'is-leaving', 'is-logo-only', 'is-title-only');
    }
  }

  abort() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
    this.canvas.hidden = true;
    if (this.curtain) {
      this.curtain.classList.remove('is-active', 'is-leaving', 'is-logo-only', 'is-title-only');
    }
  }
}

class SoftNav {
  constructor() {
    this.pending = false;
    this.queuedPop = null;
    this.currentDocKey = this.getDocKey(location);
    this.listOrigin = history.state?.listOrigin || null;
    this.scrollMemory = new Map();
    this.docScrollMemory = new Map();

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    this.navCounter =
      history.state && typeof history.state.navId === 'number' ? history.state.navId : 1;
    this.currentNavId = this.navCounter;
    try {
      history.replaceState(
        { ...(history.state || {}), soft: true, navId: this.currentNavId },
        '',
        location.href
      );
    } catch {}

    window.addEventListener(
      'scroll',
      () => {
        if (!this.pending) this.saveCurrentScroll();
      },
      { passive: true }
    );

    document.addEventListener('click', (e) => this.onClick(e));
    window.addEventListener('popstate', () => {
      const nextNavId =
        history.state && typeof history.state.navId === 'number' ? history.state.navId : null;
      const nextKey = this.getDocKey(location);
      const savedY =
        nextNavId != null && this.scrollMemory.has(nextNavId)
          ? this.scrollMemory.get(nextNavId)
          : this.docScrollMemory.has(nextKey)
            ? this.docScrollMemory.get(nextKey)
            : null;

      if (nextKey === this.currentDocKey && !this.pending) {
        if (nextNavId != null) this.currentNavId = nextNavId;
        if (typeof savedY === 'number') {
          smoothScrollToTarget(savedY);
        } else if (location.hash) {
          this.scrollToHash(location.hash, 'smooth');
        } else {
          smoothScrollToTarget(0);
        }
        return;
      }
      if (this.pending) {
        this.queuedPop = { href: location.href, restoreScrollY: savedY, navId: nextNavId };
        return;
      }
      this.load(location.href, false, null, '', savedY, nextNavId);
    });
  }

  saveCurrentScroll() {
    const y = window.scrollY;
    if (this.currentNavId != null) {
      this.scrollMemory.set(this.currentNavId, y);
    }
    if (this.currentDocKey) {
      this.docScrollMemory.set(this.currentDocKey, y);
    }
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
    const label = currentLocale() === 'fr' ? 'Chargement de la page' : 'Loading page';
    main.setAttribute('aria-busy', 'true');
    main.replaceChildren();
    const status = document.createElement('p');
    status.className = 'visually-hidden';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.textContent = label;
    main.append(status, this.isProjectPath(pathname) ? this.buildProjectSkeleton() : this.buildHomeSkeleton());
    window.scrollTo(0, 0);
    window.__smoothScroll?.sync();
  }

  scrollToHash(hash, behavior = 'smooth') {
    const instant = behavior === 'auto' || behavior === 'instant';
    if (!hash || hash === '#' || hash === '#home') {
      const top = document.getElementById('home');
      if (top) top.focus({ preventScroll: true });
      smoothScrollToTarget(0, { instant });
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
      smoothScrollToTarget(target, { instant });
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
        this.saveCurrentScroll();
        this.navCounter += 1;
        this.currentNavId = this.navCounter;
        history.pushState({ soft: true, navId: this.currentNavId, listOrigin: this.listOrigin }, '', nextHref);
      }
      this.scrollToHash(hash, 'smooth');
      return;
    }

    e.preventDefault();
    const goingToProject = this.isProjectPath(url.pathname);
    const fromHeader = !!a.closest('.header');
    const titleEl = a.closest('.project-card')?.querySelector('.project-title');
    const cardTitle = titleEl?.dataset.title || titleEl?.textContent?.trim();
    const label = goingToProject ? cardTitle || a.textContent?.trim() || '' : '';
    this.load(url.href, true, { x: e.clientX, y: e.clientY, titleEl, fromHeader }, label);
  }

  isSoftUrl(url) {
    const p = url.pathname;
    if (p.startsWith('/assets/')) return false;
    if (/\.(pdf|png|jpe?g|webp|svg|zip|css|js|json|xml|txt)$/i.test(p)) return false;
    if (p === '/404.html' || p.endsWith('/404.html')) return false;
    return true;
  }

  async load(href, push, origin = null, label = '', restoreScrollY = null, popNavId = null) {
    if (this.pending) return;
    if (!isSafeSameOriginHref(href)) return;
    if (push) this.saveCurrentScroll();
    this.pending = true;
    document.documentElement.classList.add('is-soft-nav');
    if (window.__oceanEngine?.ripple) {
      window.__oceanEngine.ripple(origin?.x, origin?.y);
    }
    let skeletonTimer = 0;
    let shownSkeleton = false;
    const ink = window.__sumiInk;
    const source = origin?.titleEl;
    const target = new URL(href, location.href);
    const from = new URL(this.currentDocKey, location.origin);
    if (this.isProjectPath(target.pathname)) {
      this.listOrigin = push ? null : history.state?.listOrigin || null;
    }
    const returning = this.isProjectPath(from.pathname) &&
      normalizePathname(target.pathname) === '/' + from.pathname.split('/')[1] + '/' &&
      (target.hash === '#projects' || (!push && this.listOrigin?.path === from.pathname)) &&
      (!push || !target.search);
    if (source && push) {
      this.listOrigin = {
        path: target.pathname, search: location.search, y: window.scrollY,
        width: innerWidth, height: innerHeight,
        express: !!window.__projectFilters?.expressMode
      };
    }
    const saved = returning && this.listOrigin?.path === from.pathname ? this.listOrigin : null;
    if (saved && push) {
      target.search = saved.search;
      href = target.href;
    }
    const reverse = returning && !systemReducedMotion() && typeof document.startViewTransition === 'function';
    const shareProject = source?.getClientRects().length && !systemReducedMotion() &&
      typeof document.startViewTransition === 'function';
    const fromHeader = !!origin?.fromHeader;
    const useInkWave =
      !fromHeader && !returning && !shareProject &&
      !!ink?.supported &&
      !systemReducedMotion() &&
      !document.documentElement.classList.contains('ocean-power-save');
    let inkBloomPromise = null;
    try {
      const targetUrl = new URL(href, location.href);
      if (useInkWave) {
        const goingToProject = this.isProjectPath(targetUrl.pathname);
        inkBloomPromise = ink.bloomIn(origin, window.__oceanCurrentPalette || readOceanPaletteFromCss(), {
          label: goingToProject ? label : '',
          showLogo: false
        });
      } else {
        skeletonTimer = window.setTimeout(() => {
          shownSkeleton = true;
          this.showSkeleton(targetUrl.pathname);
        }, shareProject || returning ? 550 : 180);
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
        if (useInkWave) ink.abort();
        location.assign(href);
        return;
      }

      const nextSite = doc.querySelector('.site');
      const curSite = document.querySelector('.site');
      const nextOcean = doc.querySelector('[data-ocean]');
      if (!nextSite || !curSite || !nextOcean) {
        if (useInkWave) ink.abort();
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

        if (push) {
          this.navCounter += 1;
          this.currentNavId = this.navCounter;
          if (!this.isProjectPath(targetUrl.pathname)) this.listOrigin = null;
          history.pushState({ soft: true, navId: this.currentNavId, listOrigin: this.listOrigin }, '', href);
        } else if (popNavId != null) {
          this.currentNavId = popNavId;
        }
        this.currentDocKey = this.getDocKey(targetUrl);

        bootPage({
          animateOcean: true,
          oceanDuration: 1250,
          fromPalette,
          fromFish
        });

        if (returning) return;
        if (!push && typeof restoreScrollY === 'number') {
          const applyRestored = () => {
            const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            window.scrollTo(0, Math.min(restoreScrollY, maxY));
            window.__smoothScroll?.sync();
          };
          applyRestored();
          requestAnimationFrame(applyRestored);
          let userMoved = false;
          const markMoved = () => {
            userMoved = true;
          };
          window.addEventListener('wheel', markMoved, { once: true, passive: true });
          window.addEventListener('touchstart', markMoved, { once: true, passive: true });
          document.addEventListener(
            'portfolio:filters-ready',
            () => {
              if (!userMoved) applyRestored();
            },
            { once: true }
          );
        } else if (targetUrl.hash) {
          this.scrollToHash(targetUrl.hash, 'auto');
          requestAnimationFrame(() => {
            this.scrollToHash(targetUrl.hash, 'auto');
          });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
          window.__smoothScroll?.sync();
        }
      };

      let restoredTitle;
      const restoreList = async () => {
        // Wait for sorting and filtering before measuring the destination.
        const filters = window.__projectFilters;
        await filters?.ready;
        if (saved?.express) filters?.activateExpressTour();
        const row = Array.from(document.querySelectorAll('.project-card .project-link'))
          .find(a => a.pathname === from.pathname)?.closest('.project-card');
        restoredTitle = row?.querySelector('.project-title');
        if (!restoredTitle?.getClientRects().length) {
          this.scrollToHash('#projects', 'auto');
          return;
        }
        document.querySelectorAll('.project-card').forEach(el => el.classList.add('is-in', 'is-revealed'));
        const sameSize = saved?.width === innerWidth && saved.height === innerHeight;
        const y = sameSize ? saved.y : window.scrollY + restoredTitle.getBoundingClientRect().top - innerHeight * 0.4;
        window.scrollTo({ top: y, behavior: 'instant' });
        window.__smoothScroll?.sync();
        if (row && !systemReducedMotion()) {
          row.classList.add('is-return-highlight');
          window.setTimeout(() => row.classList.remove('is-return-highlight'), 1000);
        }
        if (!reverse) return;
        restoredTitle.classList.add('dive-title');
        const rect = restoredTitle.getBoundingClientRect();
        const root = document.documentElement;
        root.style.setProperty('--dive-x', (100 * (rect.left + rect.width / 2) / innerWidth) + '%');
        root.style.setProperty('--dive-y', (100 * (rect.top + rect.height / 2) / innerHeight) + '%');
      };

      if (useInkWave && inkBloomPromise) {
        await inkBloomPromise;
        commitSwap();
        const nextPalette = readOceanPaletteFromCss();
        await ink.dissolveOut(nextPalette);
      } else {
        const canViewTransition =
          !shownSkeleton &&
          !systemReducedMotion() &&
          typeof document.startViewTransition === 'function';

        if (canViewTransition) {
          const root = document.documentElement;
          const dive = shareProject && nextSite.querySelector('.project-hero__title');
          const mode = dive || reverse ? 'is-project-dive' : 'is-vt';
          if (reverse) {
            root.classList.add('is-project-return');
            const title = document.querySelector('.project-hero__title');
            const accent = title?.querySelector('em');
            if (title?.getBoundingClientRect().bottom < 0) root.classList.add('return-from-body');
            if (accent && accent.offsetTop > accent.previousElementSibling.offsetTop + 10) {
              root.classList.add('dive-wrap');
            }
          }
          if (dive) {
            const rect = source.getBoundingClientRect();
            const keyboard = !origin.x && !origin.y;
            const x = keyboard ? rect.left + rect.width / 2 : origin.x;
            const y = keyboard ? rect.top + rect.height / 2 : origin.y;
            root.style.setProperty('--dive-x', (100 * x / innerWidth) + '%');
            root.style.setProperty('--dive-y', (100 * y / innerHeight) + '%');
            source.classList.add('dive-title');
          }
          root.classList.add(mode);
          const cleanup = () => {
            root.classList.remove(mode);
            if (!dive && !reverse) return;
            root.classList.remove('dive-wrap', 'is-project-return', 'return-from-body');
            (restoredTitle || source)?.classList.remove('dive-title');
            root.style.removeProperty('--dive-x');
            root.style.removeProperty('--dive-y');
          };
          try {
            const vt = document.startViewTransition(() => {
              commitSwap();
              if (reverse) return restoreList();
              if (!dive) return;
              // The transition owns the opening frame, including the cover.
              document.querySelectorAll('.project-hero .wrap > *').forEach(el => {
                el.style.animation = 'none';
              });
              const accent = document.querySelector('.project-hero__title em');
              if (accent && accent.offsetTop > accent.previousElementSibling.offsetTop + 10) {
                root.classList.add('dive-wrap');
              }
            });
            await vt.finished;
          } catch {
            if (curSite.isConnected) {
              commitSwap();
              if (returning) await restoreList();
            }
          } finally {
            cleanup();
          }
        } else {
          commitSwap();
          if (returning) await restoreList();
          if (!returning && !systemReducedMotion()) {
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
      if (useInkWave) ink.abort();
      location.assign(href);
    } finally {
      clearTimeout(skeletonTimer);
      this.pending = false;
      document.documentElement.classList.remove('is-soft-nav');
      if (this.queuedPop) {
        const next = this.queuedPop;
        this.queuedPop = null;
        if (this.getDocKey(new URL(next.href, location.href)) !== this.currentDocKey) {
          this.load(next.href, false, null, '', next.restoreScrollY, next.navId);
        }
      }
    }
  }
}

function smoothScrollToTarget(target, { instant = false, block = 'start' } = {}) {
  const scroller = window.__smoothScroll;
  if (scroller && scroller.enabled) {
    scroller.scrollTo(target, { instant, block });
    return;
  }
  const behavior = instant || systemReducedMotion() ? 'auto' : 'smooth';
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior });
  } else if (target && typeof target.scrollIntoView === 'function') {
    target.scrollIntoView({ behavior, block });
  }
}

class SmoothScroll {
  constructor() {
    this.damping = 3.6;
    this.anchorDamping = 4.6;
    this.wheelMultiplier = 0.68;
    this.stopThreshold = 0.35;

    this.enabled = false;
    this.currentY = window.scrollY;
    this.targetY = window.scrollY;
    this.lastAppliedY = window.scrollY;
    this.activeDamping = this.damping;
    this.rafId = 0;
    this.lastTime = 0;
    this.isApplying = false;

    this.onWheel = this.onWheel.bind(this);
    this.onNativeScroll = this.onNativeScroll.bind(this);
    this.onMouseDown = this.onMouseDown.bind(this);
    this.onTouchStart = this.onTouchStart.bind(this);
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onResize = this.onResize.bind(this);
    this.tick = this.tick.bind(this);

    this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    this.onMotionChange = () => this.updateEnabled();
    if (typeof this.reducedMotionQuery.addEventListener === 'function') {
      this.reducedMotionQuery.addEventListener('change', this.onMotionChange);
    }
    if (typeof this.finePointerQuery.addEventListener === 'function') {
      this.finePointerQuery.addEventListener('change', this.onMotionChange);
    }

    window.__smoothScroll = this;
    this.updateEnabled();
  }

  updateEnabled() {
    const shouldEnable = !this.reducedMotionQuery.matches && this.finePointerQuery.matches;
    if (shouldEnable === this.enabled) return;
    if (shouldEnable) this.enable();
    else this.disable();
  }

  enable() {
    if (this.enabled) return;
    this.enabled = true;
    this.sync();
    document.documentElement.classList.add('smooth-scroll-active');
    window.addEventListener('wheel', this.onWheel, { passive: false });
    window.addEventListener('scroll', this.onNativeScroll, { passive: true });
    window.addEventListener('mousedown', this.onMouseDown, { passive: true });
    window.addEventListener('touchstart', this.onTouchStart, { passive: true });
    window.addEventListener('keydown', this.onKeyDown, { passive: true });
    window.addEventListener('resize', this.onResize, { passive: true });
  }

  disable() {
    if (!this.enabled) return;
    this.enabled = false;
    this.stop();
    document.documentElement.classList.remove('smooth-scroll-active');
    window.removeEventListener('wheel', this.onWheel);
    window.removeEventListener('scroll', this.onNativeScroll);
    window.removeEventListener('mousedown', this.onMouseDown);
    window.removeEventListener('touchstart', this.onTouchStart);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('resize', this.onResize);
  }

  getMaxScroll() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  clampY(y) {
    return Math.max(0, Math.min(this.getMaxScroll(), y));
  }

  sync() {
    this.stop();
    const y = window.scrollY;
    this.currentY = y;
    this.targetY = y;
    this.lastAppliedY = y;
  }

  start() {
    if (this.rafId) return;
    this.lastTime = 0;
    this.rafId = requestAnimationFrame(this.tick);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.lastTime = 0;
  }

  isLocked() {
    const body = document.body;
    return (
      body.classList.contains('cmd-palette-open') ||
      body.classList.contains('nav-open') ||
      body.classList.contains('spotlight-open') ||
      body.classList.contains('colophon-open') ||
      document.documentElement.classList.contains('is-soft-nav') ||
      document.documentElement.classList.contains('pond-contemplation')
    );
  }

  shouldBypassTarget(target, deltaY) {
    let el = target instanceof Element ? target : target?.parentElement;
    while (el && el !== document.body && el !== document.documentElement) {
      if (
        el.getAttribute('role') === 'dialog' ||
        el.classList.contains('mini-term') ||
        el.classList.contains('cmd-palette') ||
        el.classList.contains('spotlight')
      ) {
        return true;
      }
      const style = window.getComputedStyle(el);
      const overflowY = style.overflowY;
      if (
        (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
        el.scrollHeight > el.clientHeight + 1
      ) {
        const canScrollDown = deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1;
        const canScrollUp = deltaY < 0 && el.scrollTop > 1;
        if (canScrollDown || canScrollUp) {
          return true;
        }
      }
      el = el.parentElement;
    }
    return false;
  }

  onWheel(e) {
    if (!this.enabled || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.deltaY === 0 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (this.isLocked() || this.shouldBypassTarget(e.target, e.deltaY)) return;

    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 24;
    else if (e.deltaMode === 2) delta *= window.innerHeight;
    delta = Math.max(-420, Math.min(420, delta));

    if (!this.rafId) {
      this.currentY = window.scrollY;
      this.targetY = window.scrollY;
      this.lastAppliedY = window.scrollY;
    }

    e.preventDefault();
    this.activeDamping = this.damping;
    this.targetY = this.clampY(this.targetY + delta * this.wheelMultiplier);
    this.start();
  }

  onNativeScroll() {
    if (this.isApplying) return;
    const y = window.scrollY;
    if (!this.rafId || Math.abs(y - this.lastAppliedY) > 1.5) {
      this.stop();
      this.currentY = y;
      this.targetY = y;
      this.lastAppliedY = y;
    }
  }

  onMouseDown(e) {
    if (e.button === 1 || e.clientX >= document.documentElement.clientWidth) {
      this.sync();
    }
  }

  onTouchStart() {
    this.sync();
  }

  onKeyDown(e) {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
    if (
      e.key === 'ArrowUp' ||
      e.key === 'ArrowDown' ||
      e.key === 'PageUp' ||
      e.key === 'PageDown' ||
      e.key === 'Home' ||
      e.key === 'End' ||
      e.key === ' '
    ) {
      this.sync();
    }
  }

  onResize() {
    this.targetY = this.clampY(this.targetY);
    this.currentY = this.clampY(this.currentY);
  }

  applyScroll(y) {
    this.isApplying = true;
    window.scrollTo(window.scrollX, y);
    this.lastAppliedY = window.scrollY;
    this.isApplying = false;
  }

  tick(now) {
    const dt = this.lastTime ? Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000)) : 1 / 60;
    this.lastTime = now;

    const maxScroll = this.getMaxScroll();
    this.targetY = Math.max(0, Math.min(maxScroll, this.targetY));
    const diff = this.targetY - this.currentY;

    if (Math.abs(diff) <= this.stopThreshold) {
      this.currentY = this.targetY;
      this.applyScroll(this.currentY);
      this.stop();
      return;
    }

    const alpha = 1 - Math.exp(-this.activeDamping * dt);
    this.currentY += diff * alpha;
    this.applyScroll(this.currentY);
    this.rafId = requestAnimationFrame(this.tick);
  }

  scrollTo(target, { instant = false, block = 'start' } = {}) {
    let destY = 0;
    if (typeof target === 'number') {
      destY = target;
    } else if (target instanceof Element) {
      const rect = target.getBoundingClientRect();
      if (block === 'center') {
        destY = rect.top + window.scrollY - Math.max(0, (window.innerHeight - rect.height) / 2);
      } else {
        const marginTop = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
        destY = rect.top + window.scrollY - marginTop;
      }
    } else {
      return;
    }

    destY = this.clampY(destY);

    if (instant || !this.enabled) {
      this.stop();
      this.applyScroll(destY);
      this.currentY = window.scrollY;
      this.targetY = window.scrollY;
      return;
    }

    if (!this.rafId) {
      this.currentY = window.scrollY;
      this.lastAppliedY = window.scrollY;
    }
    this.targetY = destY;
    this.activeDamping = this.anchorDamping;
    this.start();
  }
}

// A travelling wake settles into the section rule. Its phase belongs to
// the viewport, so reversing the scroll retraces the same stroke.
class SectionWake {
  constructor(head, index) {
    this.head = head;
    this.reverse = index === 1;
    const ns = 'http://www.w3.org/2000/svg';
    const water = document.createElementNS(ns, 'svg');
    water.setAttribute('class', 'section-water');
    water.setAttribute('aria-hidden', 'true');
    this.lines = Array.from({ length: 7 }, () => {
      const path = document.createElementNS(ns, 'path');
      water.append(path);
      return path;
    });
    const title = head.querySelector('.section__title');
    const reflection = document.createElement('span');
    reflection.className = 'section-reflection';
    reflection.setAttribute('aria-hidden', 'true');
    this.strips = Array.from({ length: 10 }, (_, i) => {
      const strip = document.createElement('span');
      strip.dataset.reflection = title.textContent;
      strip.style.clipPath = `inset(${i * 10}% 0 ${91 - i * 10}%)`;
      strip.style.opacity = (1 - i / 10) ** 2;
      reflection.append(strip);
      return strip;
    });
    title.append(reflection);
    head.append(water);
  }

  draw(vh, velocity) {
    const { bottom, width, height: headingHeight } = this.head.getBoundingClientRect();
    if (bottom < -80 || bottom > vh + 100) return;
    const t = Math.min(1, Math.max(0, (1.08 - bottom / vh) / 0.78));
    const strength = Math.sin(Math.PI * t) ** 2;
    const crest = this.reverse ? 1 - t : t;
    const height = Math.min(76, width * 0.102) * strength * (1 + Math.abs(velocity) * 0.3);
    const key = [width, headingHeight, t.toFixed(4), height.toFixed(1)].join('/');
    if (key === this.key) return;
    this.key = key;
    this.lines.forEach((line, i) => {
      let d = '';
      for (let j = 0; j <= 100; j++) {
        const x = j / 100;
        const offset = (x - crest) * (this.reverse ? -1 : 1);
        const envelope = Math.exp(-13 * offset ** 2) * Math.sin(Math.PI * x);
        const wave = Math.cos(11 * offset + i * 0.29) - 0.45;
        // Keep the high part of the crest clear of the type on the left.
        const displacement = -height * envelope * (wave + i * 0.12) * Math.min(1, x * 1.65);
        const limit = headingHeight * 0.46;
        const y = displacement > 0 ? limit * Math.tanh(displacement / limit) : displacement;
        d += (j ? 'L' : 'M') + (width * x).toFixed(1) + ' ' + y.toFixed(1);
      }
      line.setAttribute('d', d);
      line.style.opacity = i ? strength * (0.32 - i * 0.03) : 1;
    });
    this.head.style.setProperty('--reflection', (strength * 0.34).toFixed(3));
    this.strips.forEach((strip, i) => {
      const shift = Math.sin(t * 15 + i * 1.7) * (1 + i * 1.4) * strength;
      strip.style.transform = `translateX(${shift}px)`;
    });
  }
}

// Draw between the live edges so the current follows filtering and resizing.
class ProjectCurrent {
  constructor(list, head, signal) {
    this.list = list;
    this.head = head;
    this.section = head.closest('section');
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'project-current';
    this.canvas.setAttribute('aria-hidden', 'true');
    this.ctx = this.canvas.getContext('2d');
    this.section.prepend(this.canvas);
    signal?.addEventListener('abort', () => this.canvas.remove(), { once: true });
  }

  draw(vh, boundary) {
    if (!this.ctx) return;
    const progress = (0.98 - boundary / vh) / 0.87;
    const canvas = this.canvas;
    if (progress <= 0 || progress >= 1 || document.documentElement.classList.contains('ocean-power-save')) {
      canvas.hidden = true;
      this.key = null;
      return;
    }
    const from = this.list.getBoundingClientRect();
    const height = this.head.getBoundingClientRect().bottom - from.bottom;
    const key = [from.width, height, progress, document.documentElement.dataset.theme].join('/');
    if (key === this.key) return;
    this.key = key;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const pixels = Math.round(this.section.clientWidth * ratio);
    canvas.hidden = false;
    if (canvas.width !== pixels || canvas.height !== Math.ceil(380 * ratio)) {
      canvas.width = pixels;
      canvas.height = Math.ceil(380 * ratio);
    }
    canvas.style.top = (from.bottom - boundary) + 'px';
    const ctx = this.ctx;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, pixels / ratio, 380);
    const palette = getComputedStyle(this.section);
    const ink = palette.getPropertyValue('--ink');
    const red = palette.getPropertyValue('--koi-beni');
    const strength = Math.sin(Math.PI * progress);
    const step = from.width < 600 ? 6 : 8;
    ctx.font = step + 'px monospace';
    ctx.textAlign = 'center';
    const marks = '·-+≋:·×';
    const count = Math.floor(from.width / step);
    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) / count;
      const phase = Math.max(0, Math.min(1, progress * 1.8 - (1 - u) * 0.8));
      const bend = phase * phase * (3 - 2 * phase);
      const x = from.left + u * from.width;
      const spread = Math.sin(Math.PI * bend);
      for (let lane = -2; lane <= 2; lane++) {
        const ripple = Math.sin(u * 13 + progress * 6 + lane * 0.52);
        const y = height * bend + spread * (height * 0.11 * ripple + lane * step * 1.4);
        if (y < 2 || y > height - 2) continue;
        ctx.fillStyle = lane === 0 ? red : ink;
        ctx.globalAlpha = strength * (0.68 - Math.abs(lane) * 0.21);
        ctx.fillText(marks[(i * 3 + lane + 2) % marks.length], x, y);
      }
    }
  }
}

class ScrollDynamics {
  constructor(signal) {
    this.signal = signal;
    this.rafId = 0;
    this.lastTime = 0;
    this.lastY = window.scrollY;
    this.smoothVel = 0;
    this.parallaxNodes = [];
    this.velocityList = null;

    if (systemReducedMotion()) return;

    this.collect();
    if (!this.parallaxNodes.length && !this.velocityList) return;

    this.tick = this.tick.bind(this);
    this.onScroll = this.onScroll.bind(this);

    window.addEventListener('scroll', this.onScroll, { passive: true, signal });
    window.addEventListener('resize', this.onScroll, { passive: true, signal });
    signal.addEventListener('abort', () => this.destroy(), { once: true });

    this.updateParallax();
  }

  collect() {
    const addHero = (sel, factor, maxPx) => {
      const el = document.querySelector(sel);
      if (el) this.parallaxNodes.push({ el, mode: 'hero', factor, maxPx, current: 0 });
    };

    addHero('.hero__inner', 0.085, 24);
    addHero('.hero__foot', 0.04, 12);
    addHero('.project-hero__title', 0.08, 22);
    addHero('.project-hero__lead', 0.04, 12);

    const galleryFigs = document.querySelectorAll('.project-gallery figure');
    galleryFigs.forEach((fig, idx) => {
      const amp = idx % 2 === 0 ? 9 : 14;
      this.parallaxNodes.push({ el: fig, mode: 'viewport', amp, current: 0 });
    });

    this.passages = Array.from(document.querySelectorAll('main > .hero, main > .section'), section => ({
      section, layer: section.querySelector(':scope > .wrap, .hero__shell')
    })).filter(item => item.layer);
    if (this.passages.length && typeof ResizeObserver === 'function') {
      const resize = new ResizeObserver(() => this.onScroll());
      this.passages.forEach(({ section }) => resize.observe(section));
      this.signal.addEventListener('abort', () => resize.disconnect(), { once: true });
    }
    this.wakes = Array.from(document.querySelectorAll('.section__head'), (head, i) => new SectionWake(head, i));
    this.velocityList = document.querySelector('.projects-list');
    const about = document.querySelector('#about .section__head');
    if (this.velocityList && about) this.current = new ProjectCurrent(this.velocityList, about, this.signal);
  }

  onScroll() {
    if (!this.rafId) {
      this.lastTime = 0;
      this.rafId = requestAnimationFrame(this.tick);
    }
  }

  updatePassages(vh) {
    // Measure the stable parents, never the moving layers. Both banks of a
    // boundary share one phase, even when filtering changes the page height.
    const bounds = this.passages.map(({ section }) => section.getBoundingClientRect());
    this.passages.forEach((item, index) => {
      const { top, bottom } = bounds[index];
      const swell = x => x > 0 && x < 1 ? Math.sin(Math.PI * x) ** 2 * x : 0;
      const arriving = index ? swell(top / vh) : 0;
      const leaving = index < bounds.length - 1 ? swell(1 - bottom / vh) : 0;
      const depth = Math.max(arriving, leaving);
      const key = depth < 0.001 ? '' : arriving.toFixed(4) + '/' + leaving.toFixed(4);
      if (item.key === key) return;
      item.key = key;
      const { layer, section } = item;
      layer.style.transformOrigin = depth ? `center ${100 * leaving / (arriving + leaving)}%` : '';
      const drift = Math.min(74, vh * 0.09) * (leaving - arriving);
      const scale = section.id === 'projects' ? 1 - depth * 0.11 : 1;
      layer.style.transform = key ? `translateY(${drift}px) scale(${scale})` : '';
      layer.style.opacity = key ? 1 - depth * 0.14 : '';
      layer.style.setProperty('--current', (arriving - leaving).toFixed(4));
      section.style.setProperty('--paper', 1 - depth * 1.15);
      if (section.id === 'about') section.style.setProperty('--arrival', arriving.toFixed(4));
    });
    if (this.current) this.current.draw(vh, this.current.section.getBoundingClientRect().top);
  }

  updateParallax(alpha = 1) {
    const y = window.scrollY;
    const vh = window.innerHeight || 800;
    let moving = false;
    this.updatePassages(vh);
    for (const wake of this.wakes) wake.draw(vh, this.smoothVel);

    for (let i = 0; i < this.parallaxNodes.length; i += 1) {
      const item = this.parallaxNodes[i];
      let target = 0;

      if (item.mode === 'hero') {
        target = Math.max(-item.maxPx, Math.min(item.maxPx, y * item.factor));
      } else {
        const rect = item.el.getBoundingClientRect();
        if (rect.bottom < -vh * 0.35 || rect.top > vh * 1.35) {
          target = item.current;
        } else {
          const center = rect.top + rect.height * 0.5;
          const progress = Math.max(-1, Math.min(1, (center - vh * 0.5) / (vh * 0.65)));
          target = progress * -item.amp;
        }
      }

      item.current += (target - item.current) * alpha;
      if (Math.abs(target - item.current) > 0.08) moving = true;
      else item.current = target;

      item.el.style.translate = Math.abs(item.current) < 0.05 ? '' : `0 ${item.current.toFixed(2)}px`;
    }

    return moving;
  }

  tick(now) {
    const dt = this.lastTime ? Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000)) : 1 / 60;
    this.lastTime = now;

    const y = window.scrollY;
    const dy = y - this.lastY;
    this.lastY = y;

    // Normalized scroll velocity in [-1, 1], smoothly damped
    const rawVel = Math.max(-1, Math.min(1, (dy / dt) / 1800));
    const velAlpha = 1 - Math.exp(-9 * dt);
    this.smoothVel += (rawVel - this.smoothVel) * velAlpha;
    if (Math.abs(this.smoothVel) < 0.003 && Math.abs(dy) < 0.1) {
      this.smoothVel = 0;
    }

    if (this.velocityList) {
      if (this.smoothVel === 0) {
        this.velocityList.style.removeProperty('--scroll-vel');
      } else {
        this.velocityList.style.setProperty('--scroll-vel', this.smoothVel.toFixed(4));
      }
    }

    const parallaxAlpha = 1 - Math.exp(-10 * dt);
    const parallaxMoving = this.updateParallax(parallaxAlpha);

    if (parallaxMoving || this.smoothVel !== 0 || Math.abs(dy) > 0.1) {
      this.rafId = requestAnimationFrame(this.tick);
    } else {
      this.rafId = 0;
      this.lastTime = 0;
    }
  }

  destroy() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.parallaxNodes.forEach(({ el }) => {
      el.style.translate = '';
    });
    if (this.velocityList) {
      this.velocityList.style.removeProperty('--scroll-vel');
    }
  }
}

class GrenobleDaylight {
  constructor() {
    this.apply();
    this.timer = window.setInterval(() => this.apply(), 15 * 60 * 1000);
  }

  getPhase() {
    let hour = new Date().getHours();
    try {
      const str = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Paris',
        hour: 'numeric',
        hour12: false
      }).format(new Date());
      const parsed = parseInt(str, 10);
      if (Number.isFinite(parsed)) hour = parsed % 24;
    } catch {}
    if (hour >= 6 && hour < 11) return 'morning';
    if (hour >= 11 && hour < 17) return 'midday';
    if (hour >= 17 && hour < 21) return 'golden';
    return 'evening';
  }

  apply() {
    const phase = this.getPhase();
    if (document.documentElement.dataset.daylight !== phase) {
      document.documentElement.dataset.daylight = phase;
    }
  }
}

class PondContemplation {
  constructor(signal) {
    this.signal = signal;
    this.active = false;
    this.lastFocus = null;
    this.bar = null;
    this.wasPaused = false;
    this.isDragging = false;
    this.lastDragRipple = 0;
    this.idleTimer = 0;

    if (!isDesktopKeyboardEnv() || isOceanEffectivelyStill()) return;

    window.__pondContemplation = this;

    document.addEventListener(
      'keydown',
      (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const key = (e.key || '').toLowerCase();
        if (key === 'c' && !this.active) {
          const t = e.target;
          if (
            t instanceof HTMLElement &&
            (t.closest('input, textarea, select, [contenteditable="true"]') ||
              document.body.classList.contains('cmd-palette-open') ||
              document.body.classList.contains('mini-term-open') ||
              document.body.classList.contains('spotlight-open') ||
              document.body.classList.contains('colophon-open'))
          ) {
            return;
          }
          e.preventDefault();
          this.enter();
        } else if ((key === 'escape' || key === 'c') && this.active) {
          e.preventDefault();
          this.exit(true);
        }
      },
      { signal }
    );

    this.onFullscreenChange = () => {
      if (this.active && !document.fullscreenElement) {
        this.exit(true, false);
      }
    };
    document.addEventListener('fullscreenchange', this.onFullscreenChange, { signal });

    signal.addEventListener('abort', () => this.exit(false, false), { once: true });
  }

  strings() {
    const isFr = currentLocale() === 'fr';
    return isFr
      ? {
          enter: 'Contemplation',
          hint: 'Clic : nourrir · Glisser : remous · Double-clic : festin',
          feed: 'Nourrir',
          exit: 'Quitter · Esc'
        }
      : {
          enter: 'Contemplation',
          hint: 'Click: feed · Drag: water trail · Double-click: feast',
          feed: 'Feed',
          exit: 'Return · Esc'
        };
  }

  bumpBarActivity() {
    if (!this.bar) return;
    this.bar.classList.remove('is-idle');
    clearTimeout(this.idleTimer);
    this.idleTimer = window.setTimeout(() => {
      if (this.active && this.bar) this.bar.classList.add('is-idle');
    }, 3200);
  }

  ensureBar() {
    if (this.bar) return this.bar;
    const t = this.strings();
    const bar = document.createElement('div');
    bar.className = 'pond-contemplation-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', t.enter);
    bar.hidden = true;

    const hint = document.createElement('span');
    hint.className = 'pond-contemplation-bar__hint';
    hint.textContent = t.hint;

    const feedBtn = document.createElement('button');
    feedBtn.type = 'button';
    feedBtn.className = 'pond-contemplation-bar__btn';
    feedBtn.textContent = t.feed;
    feedBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const engine = window.__oceanEngine;
      if (engine?.scatterFood) engine.scatterFood(undefined, undefined, 7);
      if (engine?.ripple) engine.ripple(window.innerWidth * 0.5, window.innerHeight * 0.5);
      this.bumpBarActivity();
    });

    const exitBtn = document.createElement('button');
    exitBtn.type = 'button';
    exitBtn.className = 'pond-contemplation-bar__exit';
    exitBtn.textContent = t.exit;
    exitBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.exit(true);
    });

    bar.addEventListener('pointerenter', () => {
      clearTimeout(this.idleTimer);
      bar.classList.remove('is-idle');
    });
    bar.addEventListener('pointerleave', () => this.bumpBarActivity());

    bar.append(hint, feedBtn, exitBtn);
    document.body.appendChild(bar);
    this.bar = bar;
    this.exitBtn = exitBtn;
    return bar;
  }

  enter() {
    if (this.active || isOceanEffectivelyStill()) return;
    this.active = true;
    this.lastFocus = document.activeElement;
    this.wasPaused = isOceanPaused();
    if (this.wasPaused) applyOceanPause(false);

    const bar = this.ensureBar();
    bar.hidden = false;
    document.documentElement.classList.add('pond-contemplation');
    window.__oceanEngine?.setQuietZones?.([]);

    if (!document.fullscreenElement && typeof document.documentElement.requestFullscreen === 'function') {
      document.documentElement.requestFullscreen().catch(() => {});
    }

    this.onCanvasClick = (e) => {
      if (!this.active) return;
      if (e.target instanceof Element && e.target.closest('.pond-contemplation-bar')) return;
      const engine = window.__oceanEngine;
      if (engine?.ripple) engine.ripple(e.clientX, e.clientY);
      if (engine?.scatterFood) engine.scatterFood(e.clientX, e.clientY, 3);
      this.bumpBarActivity();
    };
    this.onCanvasDblClick = (e) => {
      if (!this.active) return;
      if (e.target instanceof Element && e.target.closest('.pond-contemplation-bar')) return;
      const engine = window.__oceanEngine;
      if (engine?.ripple) engine.ripple(e.clientX, e.clientY);
      if (engine?.scatterFood) engine.scatterFood(e.clientX, e.clientY, 8);
      if (engine?.lure) engine.lure(e.clientX, e.clientY);
    };
    this.onPointerDown = (e) => {
      if (!this.active || e.button !== 0) return;
      if (e.target instanceof Element && e.target.closest('.pond-contemplation-bar')) return;
      this.isDragging = true;
    };
    this.onPointerMove = (e) => {
      if (!this.active || !this.isDragging) return;
      const now = performance.now();
      if (now - this.lastDragRipple < 75) return;
      this.lastDragRipple = now;
      const engine = window.__oceanEngine;
      if (engine?.ripple) engine.ripple(e.clientX, e.clientY);
      if (engine?.lure) engine.lure(e.clientX, e.clientY);
    };
    this.onPointerUp = () => {
      this.isDragging = false;
    };

    window.addEventListener('click', this.onCanvasClick);
    window.addEventListener('dblclick', this.onCanvasDblClick);
    window.addEventListener('pointerdown', this.onPointerDown, { passive: true });
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    window.addEventListener('pointerup', this.onPointerUp, { passive: true });

    requestAnimationFrame(() => {
      bar.classList.add('is-visible');
      this.bumpBarActivity();
      this.exitBtn?.focus();
    });
  }

  exit(restoreFocus = false, leaveFullscreen = true) {
    clearTimeout(this.idleTimer);
    this.isDragging = false;
    if (!this.active) {
      if (this.bar) {
        this.bar.remove();
        this.bar = null;
      }
      return;
    }
    this.active = false;
    document.documentElement.classList.remove('pond-contemplation');
    window.__syncOceanQuietZones?.();

    if (leaveFullscreen && document.fullscreenElement && typeof document.exitFullscreen === 'function') {
      document.exitFullscreen().catch(() => {});
    }

    if (this.onCanvasClick) window.removeEventListener('click', this.onCanvasClick);
    if (this.onCanvasDblClick) window.removeEventListener('dblclick', this.onCanvasDblClick);
    if (this.onPointerDown) window.removeEventListener('pointerdown', this.onPointerDown);
    if (this.onPointerMove) window.removeEventListener('pointermove', this.onPointerMove);
    if (this.onPointerUp) window.removeEventListener('pointerup', this.onPointerUp);
    this.onCanvasClick = null;
    this.onCanvasDblClick = null;
    this.onPointerDown = null;
    this.onPointerMove = null;
    this.onPointerUp = null;

    if (this.wasPaused) {
      applyOceanPause(true);
      this.wasPaused = false;
    }
    if (this.bar) {
      this.bar.classList.remove('is-visible', 'is-idle');
      const barRef = this.bar;
      window.setTimeout(() => {
        if (!this.active) barRef.hidden = true;
      }, 360);
    }
    if (restoreFocus && this.lastFocus && typeof this.lastFocus.focus === 'function') {
      this.lastFocus.focus();
    }
    this.lastFocus = null;
  }
}

class ColophonModal {
  constructor(signal) {
    this.signal = signal;
    this.open = false;
    this.root = null;
    this.lastFocus = null;

    this.mountTrigger();
    signal.addEventListener('abort', () => this.destroy(), { once: true });
  }

  mountTrigger() {
    const inner = document.querySelector('.footer__inner');
    if (!inner || inner.querySelector('.footer__colophon-btn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'footer__colophon-btn';
    btn.textContent = 'Colophon';
    btn.addEventListener('click', () => this.show(), { signal: this.signal });
    inner.appendChild(btn);
  }

  getDaylightLabel() {
    const phase = document.documentElement.dataset.daylight || 'midday';
    const isFr = currentLocale() === 'fr';
    const map = isFr
      ? { morning: 'Matin · craie fraîche', midday: 'Midi · washi naturel', golden: 'Fin d’après-midi · doré', evening: 'Nuit · ivoire doux' }
      : { morning: 'Morning · cool chalk', midday: 'Midday · natural washi', golden: 'Late afternoon · warm gold', evening: 'Night · soft ivory' };
    let time = '';
    try {
      time = new Intl.DateTimeFormat(isFr ? 'fr-FR' : 'en-GB', {
        timeZone: 'Europe/Paris',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date());
    } catch {}
    return `${map[phase] || phase}${time ? ` (${time} Grenoble)` : ''}`;
  }

  buildDom() {
    if (this.root) return this.root;
    const isFr = currentLocale() === 'fr';
    const root = document.createElement('div');
    root.className = 'colophon-modal';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', isFr ? 'Colophon du site' : 'Site colophon');
    root.hidden = true;

    const backdrop = document.createElement('div');
    backdrop.className = 'colophon-modal__backdrop';
    backdrop.addEventListener('click', () => this.close());

    const panel = document.createElement('div');
    panel.className = 'colophon-modal__panel';

    const head = document.createElement('div');
    head.className = 'colophon-modal__head';
    const title = document.createElement('h2');
    title.className = 'colophon-modal__title';
    title.textContent = isFr ? 'Colophon · Journal technique' : 'Colophon · Technical ledger';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'colophon-modal__close';
    closeBtn.textContent = '✕';
    closeBtn.setAttribute('aria-label', isFr ? 'Fermer' : 'Close');
    closeBtn.addEventListener('click', () => this.close());
    head.append(title, closeBtn);

    const list = document.createElement('dl');
    list.className = 'colophon-modal__list';

    const rows = isFr
      ? [
          ['Architecture', '0 framework · HTML statique, CSS natif, Vanilla JS & TypeScript (esbuild + LightningCSS)'],
          ['Moteurs', 'Étang koïs Canvas 2D · Shader Sumi-e WebGL · Diagramme 3D Three.js (lazy) · FLIP natif'],
          ['Typographie', 'Instrument Serif · Inter · JetBrains Mono'],
          ['Papier vivant', this.getDaylightLabel()]
        ]
      : [
          ['Architecture', '0 frameworks · Static HTML, native CSS, Vanilla JS & TypeScript (esbuild + LightningCSS)'],
          ['Engines', 'Canvas 2D Koi Pond · WebGL Sumi-e Shader · Three.js 3D Arch (lazy) · native FLIP'],
          ['Typography', 'Instrument Serif · Inter · JetBrains Mono'],
          ['Living paper', this.getDaylightLabel()]
        ];

    if (isDesktopKeyboardEnv()) {
      rows.push(
        isFr
          ? ['Raccourcis PC', 'Ctrl/⌘K Palette · Espace Pause · F Nourrir · C Contemplation (F11) · ² Terminal']
          : ['Desktop keys', 'Ctrl/⌘K Palette · Space Pause · F Feed · C Contemplation (F11) · ² Terminal']
      );
    }

    rows.forEach(([k, v], idx) => {
      const row = document.createElement('div');
      row.className = 'colophon-modal__row';
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      if (idx === 3) this.daylightValueEl = dd;
      row.append(dt, dd);
      list.appendChild(row);
    });

    panel.append(head, list);
    root.append(backdrop, panel);
    document.body.appendChild(root);
    this.root = root;
    this.closeBtn = closeBtn;
    return root;
  }

  show() {
    if (this.open) return;
    const root = this.buildDom();
    if (this.daylightValueEl) this.daylightValueEl.textContent = this.getDaylightLabel();
    this.lastFocus = document.activeElement;
    this.open = true;
    root.hidden = false;
    document.body.classList.add('colophon-open');
    this.onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.close();
      }
    };
    document.addEventListener('keydown', this.onKeyDown);
    requestAnimationFrame(() => {
      root.classList.add('is-active');
      this.closeBtn?.focus();
    });
  }

  close() {
    if (!this.open || !this.root) return;
    this.open = false;
    this.root.classList.remove('is-active');
    document.body.classList.remove('colophon-open');
    if (this.onKeyDown) {
      document.removeEventListener('keydown', this.onKeyDown);
      this.onKeyDown = null;
    }
    const rootRef = this.root;
    window.setTimeout(() => {
      if (!this.open) rootRef.hidden = true;
    }, 260);
    if (this.lastFocus && typeof this.lastFocus.focus === 'function') {
      this.lastFocus.focus();
    }
    this.lastFocus = null;
  }

  destroy() {
    this.close();
    if (this.root) {
      this.root.remove();
      this.root = null;
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.dataset.theme = readThemePref();
  new GrenobleDaylight();
  getProjectsCatalog();
  new SmoothScroll();
  new OceanBoot();
  bootPage();
  new SumiInkTransition();
  new SoftNav();
  new CommandPalette();
  new MiniTerminal();
});
