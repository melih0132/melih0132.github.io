(() => {
  const R = String.raw;
  const STORAGE_KEY = 'cc_graphes_progress_v3';
  const main = document.getElementById('main-content');
  const sidebar = document.getElementById('sidebar');

  window.renderMath = function (el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false
    });
  };

  let state = loadState();
  let currentView = 'home';
  let timerInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { solvedEx: {}, theme: 'light', ccNotes: {} };
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    updateProgressUI();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
    const btn = document.getElementById('theme-toggle');
    if (btn) btn.textContent = state.theme === 'dark' ? 'Mode clair' : 'Mode sombre';
  }

  function countModSolved(mod) {
    return mod.exercises.filter(ex => state.solvedEx[ex.id]).length;
  }

  function programmeMods() {
    return window.GRAPH_DATA.modules.filter(m => !m.horsProgramme);
  }

  function updateProgressUI() {
    const mods = programmeMods();
    let mastered = 0;
    window.GRAPH_DATA.modules.forEach(m => {
      const done = countModSolved(m);
      const total = m.exercises.length;
      const statusEl = document.getElementById(`status-${m.id}`);
      if (m.horsProgramme) {
        if (statusEl) statusEl.textContent = 'hors';
        return;
      }
      if (done === total) {
        mastered++;
        if (statusEl) statusEl.textContent = 'OK';
      } else if (done > 0) {
        if (statusEl) statusEl.textContent = `${done}/${total}`;
      } else {
        if (statusEl) statusEl.textContent = '';
      }
    });
    const pct = Math.round((mastered / mods.length) * 100);
    document.getElementById('global-progress-pct').textContent = `${pct} %`;
    document.getElementById('global-progress-fill').style.width = `${pct}%`;
    document.getElementById('global-progress-meta').textContent = `${mastered} / ${mods.length} chapitres au programme`;
  }

  function navigate(view) {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
    currentView = view;
    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    sidebar.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (view === 'home') renderHome();
    else if (view.startsWith('mod-')) renderModule(view);
    else if (view === 'modelisation') renderModelisation();
    else if (view === 'cc-blanc') renderCCBlanc();
    else if (view === 'fiche-a4') renderFicheA4();

    window.renderMath(main);
  }

  /* =========================================================
     ACCUEIL
     ========================================================= */
  function renderHome() {
    const mods = window.GRAPH_DATA.modules;
    main.innerHTML = `
      <header class="doc-header">
        <div class="doc-meta">M1 MIASHS · UE Recherche Opérationnelle et Graphes</div>
        <h2>Préparation au Contrôle Continu - Théorie des Graphes</h2>
        <p><strong>CC :</strong> vendredi 11/12 à 8h30 (arrivée 8h20), 1h, bâtiment Veil salle 210. Feuille A4 manuscrite recto-verso + stylos couleurs + carte étudiant. Imprimés/scannés et électronique interdits.</p>
        <p><strong>Programme :</strong> notions générales, eulériens (Euler + corollaire, dominos, rendre eulérien), MST (Kruskal, multi-modes), coloration (roues, duplication de sommets). <strong>Hors programme (retirés) :</strong> couplages, flots et PL.</p>
        <div class="btn-row" style="margin-top:16px">
          <button class="btn primary" id="start-mod-1">Commencer au Chapitre I</button>
          <button class="btn" id="go-modelisation">Réflexes de modélisation</button>
          <button class="btn" id="go-cc">Ouvrir le sujet CC Blanc</button>
        </div>
      </header>

      <div class="section-block">
        <h3>Méthode de révision efficace</h3>
        <div class="grid-3">
          <div class="env" style="margin:0">
            <span class="env-title">1. Comprendre sans blocage</span>
            Lire l'idée directrice, les règles expliquées en français simple et l'exemple résolu pas à pas de chaque chapitre au programme (I–IV).
          </div>
          <div class="env ok" style="margin:0">
            <span class="env-title">2. Faire par soi-même</span>
            Manipuler l'atelier graphique puis résoudre les exercices actifs (degrés, chaîne eulérienne, trace de Kruskal, coloration).
          </div>
          <div class="env neutral" style="margin:0">
            <span class="env-title">3. Passer en mode DS</span>
            Travailler les réflexes de modélisation, recopier la fiche A4 recto-verso à la main, puis composer le CC Blanc en 60 minutes.
          </div>
        </div>
      </div>

      <h3 style="margin:24px 0 12px;font-family:var(--font-serif);font-size:1.2rem;color:var(--accent)">Sommaire des chapitres</h3>
      <div class="grid-2">
        ${mods.map(m => {
          const done = countModSolved(m);
          const total = m.exercises.length;
          const badge = m.horsProgramme
            ? '<span style="color:var(--ink-muted);font-weight:600">Hors programme</span>'
            : (done === total
              ? '<span style="color:var(--ok);font-weight:600">Validé</span>'
              : (done > 0 ? `<span style="color:var(--warn)">${done}/${total} ex.</span>` : 'À étudier'));
          return `
            <div class="chapter-card" data-open="${m.id}" style="${m.horsProgramme ? 'opacity:0.72' : ''}">
              <div class="ch-top">
                <span>Chapitre ${m.roman}</span>
                <span>${badge}</span>
              </div>
              <h4>${m.title}</h4>
              <p>${m.shortDesc}</p>
            </div>
          `;
        }).join('')}
      </div>
    `;

    main.querySelector('#start-mod-1').onclick = () => navigate('mod-1');
    main.querySelector('#go-modelisation').onclick = () => navigate('modelisation');
    main.querySelector('#go-cc').onclick = () => navigate('cc-blanc');
    main.querySelectorAll('[data-open]').forEach(el => {
      el.onclick = () => navigate(el.dataset.open);
    });
  }

  /* =========================================================
     CHAPITRE (Cours / Atelier / Exercices actifs)
     ========================================================= */
  function renderModule(modId, activeTab = 'cours') {
    const mod = window.GRAPH_DATA.modules.find(m => m.id === modId);
    if (!mod) return renderHome();
    const nextMod = mod.horsProgramme
      ? window.GRAPH_DATA.modules.find(m => m.num === mod.num + 1)
      : programmeMods().find(m => m.num > mod.num);

    main.innerHTML = `
      <header class="doc-header">
        <div class="doc-meta">Chapitre ${mod.roman}${mod.horsProgramme ? ' · Hors programme CC' : ' · Au programme CC'}</div>
        <h2>${mod.title}</h2>
        <p>${mod.shortDesc}</p>
        ${mod.horsProgramme ? '<div class="env warn"><span class="env-title">Hors programme du CC du 11/12</span>Couplages et flots ne sont pas évalués. Prioriser les chapitres I–IV.</div>' : ''}
      </header>

      <div class="tab-bar">
        <button class="tab-btn ${activeTab === 'cours' ? 'active' : ''}" data-tab="cours">1. Cours et exemple résolu</button>
        <button class="tab-btn ${activeTab === 'labo' ? 'active' : ''}" data-tab="labo">2. Atelier interactif</button>
        <button class="tab-btn ${activeTab === 'exos' ? 'active' : ''}" data-tab="exos">3. Exercices d'application (${mod.exercises.length})</button>
      </div>

      <div id="mod-tab-content"></div>

      <div class="btn-row" style="justify-content:space-between;margin-top:26px;padding-top:16px;border-top:1px solid var(--border)">
        <button class="btn" id="mod-back-home">Retour au plan</button>
        ${nextMod
          ? `<button class="btn primary" id="mod-next">Chapitre ${nextMod.roman} : ${nextMod.title}</button>`
          : `<button class="btn primary" id="mod-to-cc">Passer au sujet CC Blanc</button>`}
      </div>
    `;

    const tabContent = main.querySelector('#mod-tab-content');

    if (activeTab === 'cours') {
      tabContent.innerHTML = `
        <div class="section-block">
          <h3>Comprendre avec un exemple concret</h3>
          ${mod.intuition}
        </div>
        <div class="section-block">
          <h3>L'essentiel à retenir</h3>
          ${mod.rules}
        </div>
        <div class="section-block">
          <h3>Application et rédaction au DS</h3>
          ${mod.dsRedaction}
          <div class="btn-row" style="margin-top:16px">
            <button class="btn primary" id="go-lab-btn">Ouvrir l'atelier interactif</button>
            <button class="btn" id="go-exos-direct">Passer directement aux exercices</button>
          </div>
        </div>
      `;
      tabContent.querySelector('#go-lab-btn').onclick = () => renderModule(modId, 'labo');
      tabContent.querySelector('#go-exos-direct').onclick = () => renderModule(modId, 'exos');
    } else if (activeTab === 'labo') {
      tabContent.innerHTML = '<div id="lab-mount"></div><div class="btn-row"><button class="btn primary" id="go-exos-btn">Passer aux exercices d\'application</button></div>';
      window.GRAPH_LABS.render(mod.labId, tabContent.querySelector('#lab-mount'));
      tabContent.querySelector('#go-exos-btn').onclick = () => renderModule(modId, 'exos');
    } else if (activeTab === 'exos') {
      renderExercises(mod, tabContent);
    }

    main.querySelectorAll('.tab-btn').forEach(b => {
      b.onclick = () => renderModule(modId, b.dataset.tab);
    });
    main.querySelector('#mod-back-home').onclick = () => navigate('home');
    const nxt = main.querySelector('#mod-next');
    if (nxt) nxt.onclick = () => navigate(nextMod.id);
    const toCC = main.querySelector('#mod-to-cc');
    if (toCC) toCC.onclick = () => navigate('cc-blanc');

    window.renderMath(main);
  }

  /* =========================================================
     MOTEUR D'EXERCICES ACTIFS (sans QCM)
     ========================================================= */
  function renderExercises(mod, container) {
    container.innerHTML = `
      <div class="section-block">
        <h3>Exercices d'application - Chapitre ${mod.roman}</h3>
        <p style="color:var(--ink-muted);margin-top:0">Prends une feuille de brouillon si besoin. Chaque réponse est vérifiée mathématiquement : en cas d'erreur, l'indice te guide sans te donner immédiatement la solution.</p>
        <div id="ex-list"></div>
      </div>
    `;

    const listEl = container.querySelector('#ex-list');

    mod.exercises.forEach(ex => {
      const card = document.createElement('div');
      card.className = 'ex-card';

      let bodyHtml = '';
      if (ex.type === 'fields') {
        bodyHtml = `
          <div class="ex-fields">
            ${ex.fields.map(f => `
              <label class="ex-field">
                <span>${f.label}</span>
                <input type="text" data-key="${f.key}" autocomplete="off" placeholder="?" />
              </label>
            `).join('')}
          </div>
        `;
      } else if (ex.type === 'table-choice') {
        bodyHtml = `
          <table class="math-table">
            <thead><tr><th>Cas à analyser</th><th>Ta décision</th></tr></thead>
            <tbody>
              ${ex.rows.map((r, i) => `
                <tr>
                  <td>${r.label}</td>
                  <td>
                    <select data-row="${i}">
                      <option value="">-- Choisir --</option>
                      ${r.options.map((opt, oi) => `<option value="${oi}">${opt}</option>`).join('')}
                    </select>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        `;
      } else if (ex.type === 'euler-path') {
        bodyHtml = `
          <div style="margin:12px 0">
            <label class="ex-field" style="max-width:420px">
              <span>Ta chaîne eulérienne (sommets séparés par des tirets)</span>
              <input type="text" id="inp-${ex.id}" placeholder="Ex : B-A-C-..." autocomplete="off" />
            </label>
          </div>
        `;
      } else if (ex.type === 'coloring') {
        bodyHtml = `
          <div class="ex-fields">
            ${ex.nodes.map(n => `
              <label class="ex-field">
                <span>Couleur du sommet ${n}</span>
                <input type="number" min="1" max="6" data-node="${n}" placeholder="1, 2, 3..." />
              </label>
            `).join('')}
          </div>
        `;
      } else if (ex.type === 'hall-set') {
        bodyHtml = `
          <div style="margin:12px 0">
            <label class="ex-field" style="max-width:420px">
              <span>Sous-ensemble S violant Hall (noms séparés par des virgules)</span>
              <input type="text" id="inp-${ex.id}" placeholder="Ex : T2, T3, T4" autocomplete="off" />
            </label>
          </div>
        `;
      }

      const solvedBadge = state.solvedEx[ex.id]
        ? '<span style="color:var(--ok);font-family:var(--font-sans);font-size:0.78rem;font-weight:600;margin-left:8px">[Validé]</span>'
        : '';

      card.innerHTML = `
        <h4>${ex.title}${solvedBadge}</h4>
        <div>${ex.prompt}</div>
        ${bodyHtml}
        <div class="btn-row">
          <button class="btn primary" data-check>Vérifier ma réponse</button>
          <button class="btn" data-hint>Indice</button>
          <button class="btn" data-sol>Afficher le corrigé</button>
        </div>
        <div class="env neutral" data-hint-box style="display:none"><span class="env-title">Indice</span>${ex.hint}</div>
        <div data-fb style="display:none"></div>
        <div class="env ok" data-sol-box style="display:none"><span class="env-title">Corrigé détaillé</span>${ex.solution}</div>
      `;

      const hintBox = card.querySelector('[data-hint-box]');
      const solBox = card.querySelector('[data-sol-box]');
      const fbBox = card.querySelector('[data-fb]');

      card.querySelector('[data-hint]').onclick = () => {
        hintBox.style.display = hintBox.style.display === 'none' ? 'block' : 'none';
        window.renderMath(hintBox);
      };
      card.querySelector('[data-sol]').onclick = () => {
        solBox.style.display = solBox.style.display === 'none' ? 'block' : 'none';
        window.renderMath(solBox);
      };

      card.querySelector('[data-check]').onclick = () => {
        let passed = false;
        let msg = '';

        if (ex.type === 'fields') {
          let good = 0;
          ex.fields.forEach(f => {
            const inp = card.querySelector(`input[data-key="${f.key}"]`);
            const val = (inp.value || '').trim().replace(',', '.').replace(/\s*(cm|m€|m|€|eur)\s*$/i, '');
            const ok = val === f.answer;
            inp.classList.toggle('ex-ok', ok);
            inp.classList.toggle('ex-err', !ok);
            if (ok) good++;
          });
          passed = good === ex.fields.length;
          msg = passed
            ? 'Toutes les valeurs sont exactes. Exercice validé.'
            : `${good} / ${ex.fields.length} valeurs correctes. Corrige les champs encadrés en rouge (utilise l'indice si nécessaire).`;
        }

        else if (ex.type === 'table-choice') {
          let good = 0;
          ex.rows.forEach((r, i) => {
            const sel = card.querySelector(`select[data-row="${i}"]`);
            const ok = sel.value !== '' && Number(sel.value) === r.answer;
            sel.classList.toggle('ex-ok', ok);
            sel.classList.toggle('ex-err', !ok);
            if (ok) good++;
          });
          passed = good === ex.rows.length;
          msg = passed
            ? 'Toutes les décisions sont exactes. Exercice validé.'
            : `${good} / ${ex.rows.length} lignes exactes. Revois les lignes encadrées en rouge.`;
        }

        else if (ex.type === 'euler-path') {
          const inp = card.querySelector(`#inp-${ex.id}`);
          const raw = (inp.value || '').toUpperCase().trim();
          const verts = raw.split(/[\s,\->]+/).filter(Boolean);
          const edgeKey = (a, b) => a < b ? `${a}-${b}` : `${b}-${a}`;
          const validEdges = new Set(ex.edges.map(([a, b]) => edgeKey(a, b)));
          const used = new Set();
          let errReason = '';

          if (verts.length < 2) {
            errReason = 'Entre une suite de sommets séparés par des tirets (ex. B-A-C-...).';
          } else {
            for (let i = 0; i < verts.length - 1; i++) {
              const k = edgeKey(verts[i], verts[i + 1]);
              if (!validEdges.has(k)) {
                errReason = `L'arête ${verts[i]}-${verts[i + 1]} n'existe pas dans le graphe.`;
                break;
              }
              if (used.has(k)) {
                errReason = `Tu es passé deux fois sur l'arête ${verts[i]}-${verts[i + 1]}.`;
                break;
              }
              used.add(k);
            }
            if (!errReason && used.size < validEdges.size) {
              errReason = `Ton tracé est valide mais incomplet : tu n'as parcouru que ${used.size} arêtes sur ${validEdges.size}.`;
            }
          }

          passed = !errReason;
          inp.classList.toggle('ex-ok', passed);
          inp.classList.toggle('ex-err', !passed);
          msg = passed
            ? `Chaîne eulérienne valide : toutes les ${validEdges.size} arêtes sont parcourues exactement une fois. Exercice validé.`
            : errReason;
        }

        else if (ex.type === 'coloring') {
          const colMap = {};
          let missing = false;
          ex.nodes.forEach(n => {
            const inp = card.querySelector(`input[data-node="${n}"]`);
            const v = parseInt(inp.value, 10);
            if (!v || v < 1) { missing = true; inp.classList.add('ex-err'); }
            else { colMap[n] = v; inp.classList.remove('ex-err'); }
          });

          if (missing) {
            msg = 'Attribue un numéro de couleur (entier ≥ 1) à chaque sommet.';
          } else {
            const conflicts = [];
            ex.edges.forEach(([u, v]) => {
              if (colMap[u] === colMap[v]) conflicts.push(`${u}-${v}`);
            });
            const usedColors = new Set(Object.values(colMap)).size;

            if (conflicts.length > 0) {
              msg = `Conflit détecté sur l'arête (ou les arêtes) : ${conflicts.join(', ')}. Deux sommets reliés ont la même couleur.`;
            } else if (usedColors > ex.chi) {
              msg = `Ta coloration est propre (aucun conflit), mais tu utilises ${usedColors} couleurs. On peut faire mieux : essaie d'atteindre ${ex.chi} couleurs !`;
            } else {
              passed = true;
              ex.nodes.forEach(n => card.querySelector(`input[data-node="${n}"]`).classList.add('ex-ok'));
              msg = `Coloration propre optimale en exactement ${usedColors} couleurs. Exercice validé.`;
            }
          }
        }

        else if (ex.type === 'hall-set') {
          const inp = card.querySelector(`#inp-${ex.id}`);
          const raw = (inp.value || '').toUpperCase().trim();
          const chosen = Array.from(new Set(raw.split(/[\s,;]+/).filter(Boolean)));
          const unknown = chosen.filter(t => !ex.neighbors[t]);
          if (!chosen.length) {
            msg = 'Saisis au moins une tâche (ex. T2, T3, T4).';
          } else if (unknown.length) {
            msg = `Tâche(s) inconnue(s) : ${unknown.join(', ')}. Utilise T1, T2, T3, T4.`;
          } else {
            const neigh = new Set();
            chosen.forEach(t => ex.neighbors[t].forEach(e => neigh.add(e)));
            if (neigh.size < chosen.length) {
              passed = true;
              msg = `Exact ! Pour $S = \\{${chosen.join(', ')}\\}$, on a $|S| = ${chosen.length}$ et $N(S) = \\{${Array.from(neigh).join(', ')}\\}$, donc $|N(S)| = ${neigh.size} < ${chosen.length} = |S|$. La condition de Hall est violée.`;
            } else {
              msg = `Pour $S = \\{${chosen.join(', ')}\\}$, on a $|S| = ${chosen.length}$ et $|N(S)| = ${neigh.size}$ : la condition $|N(S)| \\ge |S|$ est respectée ici. Cherche un sous-ensemble où $|N(S)| < |S|$.`;
            }
          }
          inp.classList.toggle('ex-ok', passed);
          inp.classList.toggle('ex-err', !passed);
        }

        fbBox.style.display = 'block';
        fbBox.className = passed ? 'env ok' : 'env err';
        fbBox.innerHTML = `<span class="env-title">${passed ? 'Correct' : 'À retravailler'}</span>${msg}`;
        window.renderMath(fbBox);

        if (passed) {
          state.solvedEx[ex.id] = true;
          saveState();
        }
      };

      listEl.appendChild(card);
    });

    window.renderMath(listEl);
  }

  /* =========================================================
     REFLEXES DE MODELISATION
     ========================================================= */
  function renderModelisation() {
    const cards = window.GRAPH_DATA.modelisationCards;
    let idx = 0;
    let revealed = false;

    function draw() {
      const c = cards[idx];
      main.innerHTML = `
        <header class="doc-header">
          <div class="doc-meta">Entraînement DS - Section A</div>
          <h2>Réflexes de modélisation</h2>
          <p>Identifier rapidement les sommets, les arêtes, le problème de graphe et le théorème associé à partir d'un énoncé concret.</p>
        </header>

        <div class="section-block">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <span style="font-family:var(--font-sans);font-size:0.82rem;color:var(--ink-muted)">Cas ${idx + 1} / ${cards.length}</span>
            <div class="btn-row" style="margin:0">
              <button class="btn" id="m-prev" ${idx === 0 ? 'disabled' : ''}>Précédent</button>
              <button class="btn primary" id="m-next" ${idx === cards.length - 1 ? 'disabled' : ''}>Suivant</button>
            </div>
          </div>

          <div class="env" style="font-size:1.04rem">
            <span class="env-title">Énoncé</span>
            ${c.scenario}
          </div>

          ${!revealed
            ? '<div class="btn-row"><button class="btn primary" id="m-reveal">Afficher la modélisation</button></div>'
            : `
              <div class="env ok">
                <span class="env-title">Modélisation attendue - ${c.answer}</span>
                <table class="math-table" style="margin-top:8px">
                  <tr><th style="width:170px">Sommets $V$</th><td>${c.sommets}</td></tr>
                  <tr><th>Arêtes / Arcs $E$</th><td>${c.aretes}</td></tr>
                  <tr><th>Outil / Théorème</th><td><strong>${c.outil}</strong></td></tr>
                </table>
              </div>
            `}
        </div>

        <div class="section-block">
          <h3>Tableau de correspondance (Programme CC)</h3>
          <table class="math-table">
            <thead><tr><th>Contexte de l'énoncé</th><th>Modèle</th><th>Outil principal</th></tr></thead>
            <tbody>
              <tr><td>Traits, ponts, court de tennis, dominos en boucle</td><td>Eulérien</td><td>Théorème d'Euler ($0$ ou $2$ degrés impairs ; $k/2$ arêtes à ajouter)</td></tr>
              <tr><td>Canalisations, traductions, domaine skiable multi-modes</td><td>MST</td><td>Kruskal par poids croissants ($n - 1$ arêtes + trace)</td></tr>
              <tr><td>Camion, hauteur max, goulot d'étranglement</td><td>Maximin</td><td>Kruskal décroissant jusqu'à connecter $s$ et $t$</td></tr>
              <tr><td>Planning, containers, carrefour à feux (+ duplication)</td><td>Coloration $\\chi(G)$</td><td>Borne inf (clique / roue $R_5$) + coloration propre explicite</td></tr>
            </tbody>
          </table>
        </div>
      `;

      const rev = main.querySelector('#m-reveal');
      if (rev) rev.onclick = () => { revealed = true; draw(); };
      main.querySelector('#m-prev').onclick = () => { if (idx > 0) { idx--; revealed = false; draw(); } };
      main.querySelector('#m-next').onclick = () => { if (idx < cards.length - 1) { idx++; revealed = false; draw(); } };
      window.renderMath(main);
    }

    draw();
  }

  /* =========================================================
     CC BLANC CHRONOMETRE
     ========================================================= */
  function renderCCBlanc() {
    const exos = window.GRAPH_DATA.ccBlanc;
    let remaining = 60 * 60;
    let running = false;

    function fmt(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, '0');
      const s = String(sec % 60).padStart(2, '0');
      return `${m}:${s}`;
    }

    main.innerHTML = `
      <header class="doc-header">
        <div class="doc-meta">Entraînement DS - Barème sur 20 · Durée : 60 min (durée réelle du CC)</div>
        <h2>Sujet CC Blanc - Théorie des Graphes</h2>
        <p><strong>Consignes :</strong> justifier chaque réponse (théorème, démonstration, trace d'algorithme). Feuille A4 manuscrite recto-verso uniquement. Programme : bases, eulérien, Kruskal, coloration.</p>
      </header>

      <div class="timer-bar">
        <div>
          <span style="font-size:0.84rem;color:var(--ink-muted)">Temps restant :</span>
          <span class="timer-clock" id="cc-clock">60:00</span>
        </div>
        <div class="btn-row" style="margin:0">
          <button class="btn primary" id="cc-start">Démarrer</button>
          <button class="btn" id="cc-reset-timer">Réinitialiser</button>
          <button class="btn" id="cc-show-all">Afficher tous les corrigés</button>
        </div>
      </div>

      <div id="cc-exos">
        ${exos.map(ex => `
          <div class="section-block">
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap;border-bottom:1px solid var(--border);padding-bottom:6px;margin-bottom:12px">
              <h3 style="border:none;padding:0;margin:0">${ex.title}</h3>
              <label style="font-family:var(--font-sans);font-size:0.82rem;color:var(--ink-muted)">
                Note :
                <input type="number" min="0" max="${ex.points}" step="0.5" value="0" class="cc-score-in" data-max="${ex.points}" style="width:58px;padding:3px 6px" />
                / ${ex.points}
              </label>
            </div>
            <div>${ex.prompt}</div>
            <textarea class="cc-note" data-ex="${ex.id}" placeholder="Brouillon / rédaction personnelle (sauvegardé localement)...">${state.ccNotes[ex.id] || ''}</textarea>
            <div class="btn-row">
              <button class="btn" data-toggle-sol="${ex.id}">Afficher / masquer le corrigé</button>
            </div>
            <div class="env ok cc-sol" id="sol-${ex.id}" style="display:none">
              <span class="env-title">Corrigé rédigé</span>
              ${ex.solution}
            </div>
          </div>
        `).join('')}
      </div>

      <div class="section-block" style="text-align:center">
        <h3 style="border:none">Auto-évaluation</h3>
        <div style="font-size:1.7rem;font-weight:700;color:var(--accent)" id="cc-total">0 / 20</div>
        <p id="cc-verdict" style="color:var(--ink-muted)">Attribuer une note à chaque exercice après consultation des corrigés.</p>
      </div>
    `;

    const clockEl = main.querySelector('#cc-clock');
    const startBtn = main.querySelector('#cc-start');

    startBtn.onclick = () => {
      if (running) {
        clearInterval(timerInterval); timerInterval = null; running = false;
        startBtn.textContent = 'Reprendre';
      } else {
        running = true; startBtn.textContent = 'Pause';
        timerInterval = setInterval(() => {
          if (remaining > 0) { remaining--; clockEl.textContent = fmt(remaining); }
          else { clearInterval(timerInterval); running = false; clockEl.textContent = '00:00 - Fin'; }
        }, 1000);
      }
    };

    main.querySelector('#cc-reset-timer').onclick = () => {
      if (timerInterval) clearInterval(timerInterval);
      timerInterval = null; running = false; remaining = 60 * 60;
      clockEl.textContent = '60:00'; startBtn.textContent = 'Démarrer';
    };

    main.querySelector('#cc-show-all').onclick = () => {
      main.querySelectorAll('.cc-sol').forEach(el => { el.style.display = 'block'; window.renderMath(el); });
    };

    main.querySelectorAll('[data-toggle-sol]').forEach(btn => {
      btn.onclick = () => {
        const el = main.querySelector(`#sol-${btn.dataset.toggleSol}`);
        el.style.display = el.style.display === 'none' ? 'block' : 'none';
        if (el.style.display === 'block') window.renderMath(el);
      };
    });

    main.querySelectorAll('.cc-note').forEach(ta => {
      ta.oninput = () => { state.ccNotes[ta.dataset.ex] = ta.value; saveState(); };
    });

    function recalcScore() {
      let sum = 0;
      main.querySelectorAll('.cc-score-in').forEach(inp => {
        sum += Math.min(Number(inp.dataset.max), Math.max(0, Number(inp.value) || 0));
      });
      main.querySelector('#cc-total').textContent = `${sum} / 20`;
      const vEl = main.querySelector('#cc-verdict');
      if (sum >= 16) vEl.textContent = 'Très bonne maîtrise : prêt pour le contrôle continu.';
      else if (sum >= 12) vEl.textContent = 'Niveau satisfaisant : revoir les justifications sur les points perdus.';
      else if (sum > 0) vEl.textContent = 'Reprendre les chapitres et ateliers correspondant aux exercices manqués.';
    }

    main.querySelectorAll('.cc-score-in').forEach(inp => { inp.oninput = recalcScore; });
  }

  /* =========================================================
     FICHE A4 RECTO-VERSO
     ========================================================= */
  function renderFicheA4() {
    main.innerHTML = R`
      <header class="doc-header no-print">
        <div class="doc-meta">CC 11/12 8h30 · Feuille manuscrite uniquement (imprimés/scannés interdits)</div>
        <h2>Fiche A4 Recto-Verso - Synthèse au programme</h2>
        <p>À recopier à la main. Programme : notions générales, eulériens, Kruskal, coloration. Hors programme : couplages, flots, PL.</p>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn primary" onclick="window.print()">Aperçu pour recopiage</button>
        </div>
      </header>

      <div class="a4-grid">
        <div class="a4-side">
          <h3>Recto - Bases, Eulérien, Arbres et MST</h3>
          <div class="a4-block">
            <strong class="a4-h">1. Vocabulaire et degrés</strong>
            Graphe simple $G=(V,E)$, ordre $n=|V|$, taille $m=|E| \le \frac{n(n-1)}{2}$ (égalité $\iff K_n$).<br>
            <strong>Poignées de main :</strong> $\sum_{v \in V} d(v) = 2m \implies$ nombre de degrés impairs pair.<br>
            Séquences : $0 \le d_i \le n-1$ ; incompatibilité $0$ et $n-1$ simultanés.<br>
            Sous-graphe induit $G[S]$ : toutes les arêtes de $G$ entre sommets de $S$.
          </div>
          <div class="a4-block">
            <strong class="a4-h">2. Matrices (graphe simple)</strong>
            Adjacence $A$ ($n \times n$) : coefficients dans $\{0,1\}$, symétrique, diagonale nulle.<br>
            Incidence $I$ ($n \times m$) : coefficients dans $\{0,1\}$, exactement deux $1$ par colonne, colonnes distinctes.
          </div>
          <div class="a4-block">
            <strong class="a4-h">3. Connexité et Eulérien</strong>
            Connexe $\implies m \ge n - 1$. Chaîne simple (arêtes distinctes) ; élémentaire (sommets distincts).<br>
            <strong>Théorème d'Euler ($G$ connexe) :</strong> cycle eulérien $\iff 0$ degré impair ; chaîne eulérienne $\iff 0$ ou $2$ degrés impairs.<br>
            <strong>Rendre eulérien :</strong> $k$ degrés impairs $\implies$ ajouter au min $k / 2$ arêtes (pour une chaîne ouverte : $(k - 2) / 2$).<br>
            <strong>Cas $K_n$ :</strong> degrés tous égaux à $n - 1 \implies K_n$ eulérien $\iff n$ impair.
          </div>
          <div class="a4-block">
            <strong class="a4-h">4. Arbres et forêts</strong>
            Forêt = acyclique ; Arbre = forêt connexe. Si $n \ge 2$, au moins $2$ feuilles.<br>
            <strong>2 sur 3 $\implies$ 3<sup>e</sup> :</strong> {connexe, $m = n - 1$, acyclique}.<br>
            Équivalences : connexe minimal $\iff$ acyclique maximal $\iff$ unique chaîne entre toute paire.
          </div>
          <div class="a4-block">
            <strong class="a4-h">5. MST (Kruskal et Prim)</strong>
            <strong>Kruskal :</strong> tri croissant, ajouter sans cycle, arrêt à $n - 1$ arêtes.<br>
            Trace obligatoire : arête / poids / cycle détecté ? / arête prise ?<br>
            <strong>Prim :</strong> croître une composante par arête de poids min sortante.<br>
            Si plusieurs liaisons possibles entre $u$ et $v$, ne retenir que $w(uv) = \min$ des coûts.
          </div>
        </div>

        <div class="a4-side">
          <h3>Verso - Coloration, Pièges et Méthode DS</h3>
          <div class="a4-block">
            <strong class="a4-h">6. Coloration $\chi(G)$</strong>
            $\omega(G) \le \chi(G) \le \Delta(G) + 1$. Biparti $\iff \chi(G) \le 2 \iff$ aucun cycle impair.<br>
            Cycles : $\chi(C_{2k}) = 2$, $\chi(C_{2k+1}) = 3$. Roues $R_n$ : $n$ pair $\Rightarrow 3$ ; $n$ impair $\Rightarrow 4$.<br>
            <strong>Preuve DS en 2 temps :</strong> (1) borne inf (clique $K_k$, cycle impair ou roue impaire $R_{2k+1}$) + (2) coloration propre explicite.<br>
            <strong>Contrainte de multiplicité :</strong> un sommet devant apparaître $p$ fois dans un cycle se modélise par $p$ copies formant une clique $K_p$ ayant les mêmes voisins.
          </div>
          <div class="a4-block">
            <strong class="a4-h">7. Pièges fréquents</strong>
            Toujours vérifier/écrire que $G$ est <strong>connexe</strong> avant Euler ; chaîne $\ne$ cycle eulérien.<br>
            Kruskal : refuser toute arête qui ferme un cycle ; s'arrêter dès $n - 1$ arêtes.<br>
            $\omega(G)$ peut être strictement inférieur à $\chi(G)$ (ex. $R_5$ : $\omega = 3 < 4 = \chi$).
          </div>
          <div class="a4-block">
            <strong class="a4-h">8. Mémo de modélisation</strong>
            <table class="math-table" style="margin-top:4px;font-size:0.82rem">
              <tr><td>Parcourir chaque lien exactement une fois</td><td>Eulérien (parité des degrés)</td></tr>
              <tr><td>Relier tous les sommets au coût total min</td><td>MST (Kruskal croissant)</td></tr>
              <tr><td>Répartir des éléments en conflit en nb min de groupes</td><td>Coloration $\chi(G)$</td></tr>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  /* =========================================================
     INITIALISATION
     ========================================================= */
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.view));
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  });

  document.getElementById('reset-progress').addEventListener('click', () => {
    if (confirm('Réinitialiser toute la progression (exercices et brouillons CC) ?')) {
      state = { solvedEx: {}, theme: state.theme, ccNotes: {} };
      saveState();
      navigate(currentView);
    }
  });

  document.getElementById('menu-btn').addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  applyTheme();
  updateProgressUI();
  navigate('home');

  window.addEventListener('load', () => window.renderMath(main));
})();
