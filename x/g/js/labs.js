window.GRAPH_LABS = (() => {
  function svgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  }

  function typeset(el) {
    if (window.renderMath) window.renderMath(el);
  }

  /* =========================================================
     LAB 1: Constructeur de graphe + Matrices + Séquence
     ========================================================= */
  function renderLab1(container) {
    const nodes = [
      { id: 0, label: '1', x: 160, y: 52 },
      { id: 1, label: '2', x: 268, y: 120 },
      { id: 2, label: '3', x: 228, y: 230 },
      { id: 3, label: '4', x: 92, y: 230 },
      { id: 4, label: '5', x: 52, y: 120 },
    ];
    let edges = new Set(['0-1', '1-2', '0-2', '2-3']);
    let selectedNode = null;

    container.innerHTML = `
      <div class="lab-box">
        <h4>Atelier 1.1 - Constructeur de graphe et matrices associées</h4>
        <p class="lab-lead">Cliquer successivement sur deux sommets pour ajouter ou retirer une arête (ou cliquer sur une arête pour la supprimer). Les degrés, la relation $\\sum d(v) = 2m$ et les deux matrices se mettent à jour en direct.</p>
        <div class="btn-row">
          <button class="btn" id="l1-c5">Cycle C5</button>
          <button class="btn" id="l1-k5">Complet K5</button>
          <button class="btn" id="l1-clear">Vider</button>
        </div>
        <div class="grid-2" style="align-items:start">
          <div>
            <svg id="l1-svg" class="svg-stage" viewBox="0 0 320 280" height="260"></svg>
            <div class="stat-strip" id="l1-stats"></div>
          </div>
          <div>
            <div style="margin-bottom:14px">
              <div style="font-size:0.88rem;font-weight:600;margin-bottom:5px">Matrice d'adjacence $A$ ($5 \\times 5$)</div>
              <div id="l1-adj"></div>
            </div>
            <div>
              <div style="font-size:0.88rem;font-weight:600;margin-bottom:5px">Matrice d'incidence $I$ ($5 \\times m$)</div>
              <div id="l1-inc" style="overflow-x:auto"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="lab-box">
        <h4>Atelier 1.2 - Testeur de séquences de degrés (TD 3)</h4>
        <p class="lab-lead">Saisir une suite d'entiers séparés par des virgules ou charger un cas du TD 3 :</p>
        <div class="btn-row">
          <input type="text" id="l1-seq-input" value="0, 2, 2, 3, 4, 5" style="width:210px" />
          <button class="btn primary" id="l1-seq-test">Tester</button>
          <button class="btn" data-seq="1,2,2,4,5,5">TD3a (impair)</button>
          <button class="btn" data-seq="3,3,3,3,3,5">TD3d (Roue R5)</button>
          <button class="btn" data-seq="0,2,2,3,4,5">TD3f (0 et 5)</button>
          <button class="btn" data-seq="5,5,5,5,2,2">TD3g (quatre 5)</button>
        </div>
        <div id="l1-seq-result" class="env neutral">Cliquer sur « Tester » pour afficher l'analyse complète.</div>
      </div>
    `;

    const svg = container.querySelector('#l1-svg');
    const statsEl = container.querySelector('#l1-stats');
    const adjEl = container.querySelector('#l1-adj');
    const incEl = container.querySelector('#l1-inc');

    function edgeKey(a, b) { return a < b ? `${a}-${b}` : `${b}-${a}`; }

    function redraw() {
      svg.innerHTML = '';
      const edgeList = Array.from(edges).map(k => k.split('-').map(Number));
      const deg = Array(nodes.length).fill(0);
      edgeList.forEach(([u, v]) => { deg[u]++; deg[v]++; });

      edgeList.forEach(([u, v], idx) => {
        const line = svgEl('line', {
          x1: nodes[u].x, y1: nodes[u].y,
          x2: nodes[v].x, y2: nodes[v].y,
          stroke: 'var(--accent)', 'stroke-width': 2, style: 'cursor:pointer'
        });
        line.onclick = () => { edges.delete(edgeKey(u, v)); redraw(); };
        svg.appendChild(line);

        const mx = (nodes[u].x + nodes[v].x) / 2;
        const my = (nodes[u].y + nodes[v].y) / 2;
        const lbl = svgEl('text', {
          x: mx, y: my - 5, fill: 'var(--ink-muted)',
          'font-size': 10.5, 'font-style': 'italic', 'text-anchor': 'middle'
        });
        lbl.textContent = `e${idx + 1}`;
        svg.appendChild(lbl);
      });

      nodes.forEach(n => {
        const isSel = selectedNode === n.id;
        const isOdd = deg[n.id] % 2 === 1;
        const g = svgEl('g', { style: 'cursor:pointer' });
        const circle = svgEl('circle', {
          cx: n.x, cy: n.y, r: 19,
          fill: isSel ? 'var(--accent)' : 'var(--svg-node-fill)',
          stroke: isSel ? 'var(--accent)' : (isOdd ? 'var(--err)' : 'var(--ok)'),
          'stroke-width': isSel ? 2.5 : 2
        });
        const txt = svgEl('text', {
          x: n.x, y: n.y + 4,
          fill: isSel ? '#ffffff' : 'var(--svg-text)',
          'font-size': 13.5, 'font-weight': '600', 'text-anchor': 'middle'
        });
        txt.textContent = n.label;
        const dTxt = svgEl('text', {
          x: n.x, y: n.y + 32,
          fill: isOdd ? 'var(--err)' : 'var(--ok)',
          'font-size': 11, 'text-anchor': 'middle'
        });
        dTxt.textContent = `d=${deg[n.id]}`;
        g.append(circle, txt, dTxt);
        g.onclick = () => {
          if (selectedNode === null) selectedNode = n.id;
          else if (selectedNode === n.id) selectedNode = null;
          else {
            const k = edgeKey(selectedNode, n.id);
            if (edges.has(k)) edges.delete(k); else edges.add(k);
            selectedNode = null;
          }
          redraw();
        };
        svg.appendChild(g);
      });

      const sumD = deg.reduce((a, b) => a + b, 0);
      const oddCount = deg.filter(d => d % 2 === 1).length;
      statsEl.innerHTML = `
        <div class="stat-pill">Ordre : <strong>$n = ${nodes.length}$</strong></div>
        <div class="stat-pill">Taille : <strong>$m = ${edgeList.length}$</strong></div>
        <div class="stat-pill">$\\sum d(v) = ${sumD} = 2 \\times ${edgeList.length}$</div>
        <div class="stat-pill">Degrés impairs : <strong>${oddCount}</strong></div>
      `;

      let adjHtml = '<div class="matrix-wrap"><table><tr><td class="hdr"></td>' +
        nodes.map(n => `<td class="hdr">${n.label}</td>`).join('') + '</tr>';
      for (let i = 0; i < nodes.length; i++) {
        adjHtml += `<tr><td class="hdr">${nodes[i].label}</td>`;
        for (let j = 0; j < nodes.length; j++) {
          const val = edges.has(edgeKey(i, j)) ? 1 : 0;
          adjHtml += `<td class="${val ? 'one' : ''}">${val}</td>`;
        }
        adjHtml += '</tr>';
      }
      adjHtml += '</table></div>';
      adjEl.innerHTML = adjHtml;

      if (edgeList.length === 0) {
        incEl.innerHTML = '<em style="color:var(--ink-muted);font-size:0.86rem">Aucune arête dans le graphe.</em>';
      } else {
        let incHtml = '<div class="matrix-wrap"><table><tr><td class="hdr"></td>' +
          edgeList.map((_, idx) => `<td class="hdr">e${idx + 1}</td>`).join('') + '</tr>';
        for (let i = 0; i < nodes.length; i++) {
          incHtml += `<tr><td class="hdr">${nodes[i].label}</td>`;
          for (let c = 0; c < edgeList.length; c++) {
            const val = (edgeList[c][0] === i || edgeList[c][1] === i) ? 1 : 0;
            incHtml += `<td class="${val ? 'one' : ''}">${val}</td>`;
          }
          incHtml += '</tr>';
        }
        incHtml += '</table></div>';
        incEl.innerHTML = incHtml;
      }
      typeset(statsEl);
    }

    container.querySelector('#l1-c5').onclick = () => { edges = new Set(['0-1','1-2','2-3','3-4','0-4']); selectedNode = null; redraw(); };
    container.querySelector('#l1-k5').onclick = () => {
      edges = new Set();
      for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) edges.add(`${i}-${j}`);
      selectedNode = null; redraw();
    };
    container.querySelector('#l1-clear').onclick = () => { edges = new Set(); selectedNode = null; redraw(); };

    function testSequence(str) {
      const nums = str.split(/[,;\s]+/).filter(Boolean).map(Number);
      const resEl = container.querySelector('#l1-seq-result');
      if (!nums.length || nums.some(x => !Number.isInteger(x) || x < 0)) {
        resEl.className = 'env err';
        resEl.innerHTML = 'Saisir des entiers naturels séparés par des virgules (ex. <code>2, 2, 2, 3, 3</code>).';
        return;
      }
      const n = nums.length;
      const sum = nums.reduce((a, b) => a + b, 0);
      const maxD = Math.max(...nums);
      const minD = Math.min(...nums);

      if (sum % 2 !== 0) {
        resEl.className = 'env err';
        resEl.innerHTML = `<strong>Non réalisable.</strong> La somme des degrés vaut $${sum}$ (impaire), ce qui contredit le lemme des poignées de main ($\\sum d(v) = 2m$ pair).`;
        typeset(resEl); return;
      }
      if (maxD >= n) {
        resEl.className = 'env err';
        resEl.innerHTML = `<strong>Non réalisable.</strong> Un sommet a degré $${maxD} > n - 1 = ${n - 1}$, impossible dans un graphe simple.`;
        typeset(resEl); return;
      }
      if (maxD === n - 1 && minD === 0) {
        resEl.className = 'env err';
        resEl.innerHTML = `<strong>Non réalisable.</strong> Incompatibilité $0 / (n-1)$ : le sommet de degré $${n - 1}$ doit être adjacent à tous les autres sommets, ce qui contredit l'existence d'un sommet de degré $0$.`;
        typeset(resEl); return;
      }

      let seq = [...nums].sort((a, b) => b - a);
      const steps = [];
      let ok = true;
      while (seq.length > 0) {
        seq.sort((a, b) => b - a);
        const d = seq.shift();
        if (d === 0) break;
        if (d > seq.length) { ok = false; break; }
        for (let i = 0; i < d; i++) {
          seq[i]--;
          if (seq[i] < 0) ok = false;
        }
        steps.push(`(${seq.join(', ')})`);
        if (!ok) break;
      }

      if (ok) {
        resEl.className = 'env ok';
        resEl.innerHTML = `<strong>Séquence réalisable.</strong> Somme paire ($${sum} = 2 \\times ${sum / 2}$) et critère de Havel-Hakimi satisfait.<br><small>Réductions : ${steps.join(' $\\to$ ')}</small>`;
      } else {
        resEl.className = 'env err';
        resEl.innerHTML = `<strong>Non réalisable.</strong> Bien que la somme ($${sum}$) soit paire et $0 \\le d_i \\le n - 1$, les degrés élevés imposent des connexions incompatibles avec les faibles degrés (échec de Havel-Hakimi).`;
      }
      typeset(resEl);
    }

    const seqInput = container.querySelector('#l1-seq-input');
    container.querySelector('#l1-seq-test').onclick = () => testSequence(seqInput.value);
    container.querySelectorAll('[data-seq]').forEach(btn => {
      btn.onclick = () => { seqInput.value = btn.dataset.seq; testSequence(btn.dataset.seq); };
    });

    redraw();
    typeset(container);
  }

  /* =========================================================
     LAB 2: Graphes eulériens (TD 5 - Sans lever le crayon)
     ========================================================= */
  function renderLab2(container) {
    const houses = {
      a: {
        name: 'Figure (a) - Maison avec base du toit, sans diagonales',
        nodes: [
          { id: 'T', x: 180, y: 40 },
          { id: 'HG', x: 100, y: 120 },
          { id: 'HD', x: 260, y: 120 },
          { id: 'BG', x: 100, y: 240 },
          { id: 'BD', x: 260, y: 240 },
        ],
        edges: [
          ['T', 'HG'], ['T', 'HD'], ['HG', 'HD'],
          ['HG', 'BG'], ['HD', 'BD'], ['BG', 'BD']
        ],
        solution: ['HG', 'T', 'HD', 'HG', 'BG', 'BD', 'HD']
      },
      b: {
        name: 'Figure (b) - Maison avec diagonales, sans base du toit',
        nodes: [
          { id: 'T', x: 180, y: 40 },
          { id: 'HG', x: 100, y: 120 },
          { id: 'HD', x: 260, y: 120 },
          { id: 'C', x: 180, y: 180 },
          { id: 'BG', x: 100, y: 240 },
          { id: 'BD', x: 260, y: 240 },
        ],
        edges: [
          ['T', 'HG'], ['T', 'HD'],
          ['HG', 'BG'], ['HD', 'BD'], ['BG', 'BD'],
          ['HG', 'C'], ['HD', 'C'], ['BG', 'C'], ['BD', 'C']
        ],
        solution: null
      },
      c: {
        name: 'Figure (c) - Maison complète (diagonales et base du toit)',
        nodes: [
          { id: 'T', x: 180, y: 40 },
          { id: 'HG', x: 100, y: 120 },
          { id: 'HD', x: 260, y: 120 },
          { id: 'C', x: 180, y: 180 },
          { id: 'BG', x: 100, y: 240 },
          { id: 'BD', x: 260, y: 240 },
        ],
        edges: [
          ['T', 'HG'], ['T', 'HD'], ['HG', 'HD'],
          ['HG', 'BG'], ['HD', 'BD'], ['BG', 'BD'],
          ['HG', 'C'], ['HD', 'C'], ['BG', 'C'], ['BD', 'C']
        ],
        solution: ['BG', 'HG', 'T', 'HD', 'HG', 'C', 'BD', 'BG', 'C', 'HD', 'BD']
      }
    };

    let currentKey = 'a';
    let visitedEdges = new Set();
    let currentPos = null;
    let pathLog = [];

    container.innerHTML = `
      <div class="lab-box">
        <h4>Atelier 2 - Tracé eulérien interactif (TD 5)</h4>
        <p class="lab-lead">Cliquer sur un sommet de départ puis sur les sommets voisins pour parcourir chaque arête une unique fois. Les contours verts indiquent un degré pair, les contours rouges un degré impair.</p>
        <div class="btn-row">
          <button class="btn primary" data-h="a">Figure (a)</button>
          <button class="btn" data-h="b">Figure (b)</button>
          <button class="btn" data-h="c">Figure (c)</button>
          <button class="btn" id="l2-reset">Effacer le tracé</button>
          <button class="btn ok" id="l2-solve">Animer une solution</button>
        </div>
        <div class="grid-2" style="align-items:start">
          <svg id="l2-svg" class="svg-stage" viewBox="0 0 360 285" height="275"></svg>
          <div>
            <div id="l2-verdict" class="env"></div>
            <div class="stat-pill" id="l2-trace" style="margin-top:10px"></div>
          </div>
        </div>
      </div>
    `;

    const svg = container.querySelector('#l2-svg');
    const verdictEl = container.querySelector('#l2-verdict');
    const traceEl = container.querySelector('#l2-trace');

    function eKey(a, b) { return a < b ? `${a}-${b}` : `${b}-${a}`; }

    function redraw() {
      const h = houses[currentKey];
      svg.innerHTML = '';

      const deg = {};
      h.nodes.forEach(n => deg[n.id] = 0);
      h.edges.forEach(([u, v]) => { deg[u]++; deg[v]++; });
      const oddNodes = h.nodes.filter(n => deg[n.id] % 2 === 1).map(n => n.id);

      if (oddNodes.length === 0) {
        verdictEl.className = 'env ok';
        verdictEl.innerHTML = `<span class="env-title">${h.name}</span>$0$ sommet de degré impair : existence d'un <strong>cycle eulérien</strong>.`;
      } else if (oddNodes.length === 2) {
        verdictEl.className = 'env ok';
        verdictEl.innerHTML = `<span class="env-title">${h.name}</span>Exactement $2$ sommets de degré impair ($${oddNodes.join(', ')}$) : existence d'une <strong>chaîne eulérienne</strong> entre $${oddNodes[0]}$ et $${oddNodes[1]}$.`;
      } else {
        verdictEl.className = 'env err';
        verdictEl.innerHTML = `<span class="env-title">${h.name}</span>$${oddNodes.length}$ sommets de degré impair ($${oddNodes.join(', ')}$) : <strong>aucune chaîne eulérienne</strong> (théorème d'Euler).`;
      }

      const nodeMap = Object.fromEntries(h.nodes.map(n => [n.id, n]));
      h.edges.forEach(([u, v]) => {
        const used = visitedEdges.has(eKey(u, v));
        const line = svgEl('line', {
          x1: nodeMap[u].x, y1: nodeMap[u].y,
          x2: nodeMap[v].x, y2: nodeMap[v].y,
          stroke: used ? 'var(--ok)' : 'var(--svg-edge)',
          'stroke-width': used ? 3.5 : 1.8,
          'stroke-dasharray': used ? '' : '5 4'
        });
        svg.appendChild(line);
      });

      h.nodes.forEach(n => {
        const isOdd = deg[n.id] % 2 === 1;
        const isCur = currentPos === n.id;
        const g = svgEl('g', { style: 'cursor:pointer' });
        const c = svgEl('circle', {
          cx: n.x, cy: n.y, r: isCur ? 19 : 17,
          fill: isCur ? 'var(--accent)' : 'var(--svg-node-fill)',
          stroke: isCur ? 'var(--accent)' : (isOdd ? 'var(--err)' : 'var(--ok)'),
          'stroke-width': isCur ? 2.5 : 2
        });
        const t = svgEl('text', {
          x: n.x, y: n.y + 4,
          fill: isCur ? '#ffffff' : 'var(--svg-text)',
          'font-size': 11.5, 'font-weight': '600', 'text-anchor': 'middle'
        });
        t.textContent = n.id;
        const dt = svgEl('text', {
          x: n.x + 24, y: n.y + 4,
          fill: isOdd ? 'var(--err)' : 'var(--ok)',
          'font-size': 10.5, 'font-weight': '600'
        });
        dt.textContent = `d=${deg[n.id]}`;
        g.append(c, t, dt);
        g.onclick = () => {
          if (currentPos === null) { currentPos = n.id; pathLog = [n.id]; }
          else if (currentPos !== n.id) {
            const k = eKey(currentPos, n.id);
            if (h.edges.some(([a, b]) => eKey(a, b) === k) && !visitedEdges.has(k)) {
              visitedEdges.add(k); currentPos = n.id; pathLog.push(n.id);
            }
          }
          redraw();
        };
        svg.appendChild(g);
      });

      const done = visitedEdges.size === h.edges.length;
      traceEl.innerHTML = `
        <strong>Arêtes parcourues : ${visitedEdges.size} / ${h.edges.length}</strong>${done ? ' - Chaîne eulérienne complète.' : ''}<br>
        <span style="font-family:var(--font-mono);font-size:0.82rem">${pathLog.length ? pathLog.join(' -> ') : 'Sélectionner un sommet de départ.'}</span>
      `;
      typeset(verdictEl);
    }

    container.querySelectorAll('[data-h]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-h]').forEach(b => b.classList.remove('primary'));
        btn.classList.add('primary');
        currentKey = btn.dataset.h; visitedEdges = new Set(); currentPos = null; pathLog = []; redraw();
      };
    });
    container.querySelector('#l2-reset').onclick = () => { visitedEdges = new Set(); currentPos = null; pathLog = []; redraw(); };
    container.querySelector('#l2-solve').onclick = () => {
      const h = houses[currentKey];
      if (!h.solution) { alert('Aucune solution n\'existe : cette figure possède 4 sommets de degré impair.'); return; }
      visitedEdges = new Set(); pathLog = [h.solution[0]]; currentPos = h.solution[0]; redraw();
      let step = 1;
      const timer = setInterval(() => {
        if (step >= h.solution.length) { clearInterval(timer); return; }
        visitedEdges.add(eKey(h.solution[step - 1], h.solution[step]));
        currentPos = h.solution[step]; pathLog.push(currentPos); redraw(); step++;
      }, 380);
    };

    redraw();
  }

  /* =========================================================
     LAB 3: Kruskal MST & Camion Maximin (TD 12)
     ========================================================= */
  function renderLab3(container) {
    const presets = {
      mst: {
        title: 'MST - Réseau de 5 sommets (Kruskal croissant)',
        mode: 'min',
        nodes: [
          { id: 'A', x: 70, y: 140 }, { id: 'B', x: 180, y: 55 },
          { id: 'C', x: 180, y: 225 }, { id: 'D', x: 300, y: 140 }, { id: 'E', x: 410, y: 140 }
        ],
        edges: [
          { u: 'C', v: 'D', w: 1 }, { u: 'A', v: 'B', w: 2 }, { u: 'B', v: 'C', w: 3 },
          { u: 'A', v: 'C', w: 4 }, { u: 'D', v: 'E', w: 4 }, { u: 'B', v: 'D', w: 5 },
          { u: 'C', v: 'E', w: 6 }, { u: 'B', v: 'E', w: 7 }
        ]
      },
      camion: {
        title: 'Maximin - Problème du camion (TD 12, Kruskal décroissant)',
        mode: 'maximin', source: 'A', target: 'B',
        nodes: [
          { id: 'A', x: 45, y: 140 }, { id: '5', x: 135, y: 65 }, { id: '6', x: 255, y: 65 },
          { id: '1', x: 135, y: 215 }, { id: '2', x: 235, y: 215 }, { id: '3', x: 325, y: 165 },
          { id: '4', x: 395, y: 215 }, { id: 'B', x: 435, y: 110 }
        ],
        edges: [
          { u: '5', v: '6', w: 870 }, { u: '3', v: '4', w: 850 }, { u: 'A', v: '5', w: 550 },
          { u: '1', v: '2', w: 500 }, { u: 'A', v: '1', w: 490 }, { u: '4', v: 'B', w: 490 },
          { u: '2', v: '3', w: 480 }, { u: '6', v: 'B', w: 470 }, { u: '6', v: '3', w: 425 }
        ]
      }
    };

    let presetKey = 'mst', stepIdx = 0, decisions = [], parent = {};
    function initPreset(key) {
      presetKey = key; stepIdx = 0; decisions = []; parent = {};
      presets[key].nodes.forEach(n => parent[n.id] = n.id);
    }
    function find(x) { while (parent[x] !== x) x = parent[x]; return x; }
    function union(a, b) { const ra = find(a), rb = find(b); if (ra === rb) return false; parent[ra] = rb; return true; }

    container.innerHTML = `
      <div class="lab-box">
        <h4>Atelier 3 - Exécution pas à pas de Kruskal</h4>
        <p class="lab-lead">À chaque itération, l'arête candidate est mise en évidence en ocre. Décider si elle doit être retenue ou refusée (formation d'un cycle).</p>
        <div class="btn-row">
          <button class="btn primary" data-p="mst">MST (poids croissants)</button>
          <button class="btn" data-p="camion">Camion TD 12 (poids décroissants)</button>
          <button class="btn" id="l3-reset">Réinitialiser</button>
        </div>
        <div id="l3-prompt" class="env"></div>
        <div class="btn-row">
          <button class="btn ok" id="l3-take">Retenir l'arête</button>
          <button class="btn err" id="l3-reject">Refuser (cycle)</button>
        </div>
        <div id="l3-feedback" style="min-height:24px;font-size:0.9rem;margin-bottom:8px"></div>
        <div class="grid-2" style="align-items:start">
          <svg id="l3-svg" class="svg-stage" viewBox="0 0 475 275" height="265"></svg>
          <div style="max-height:265px;overflow-y:auto">
            <table class="math-table" style="margin:0">
              <thead><tr><th>Étape</th><th>Arête</th><th>Poids</th><th>Décision</th></tr></thead>
              <tbody id="l3-trace"></tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    const svg = container.querySelector('#l3-svg');
    const promptEl = container.querySelector('#l3-prompt');
    const fbEl = container.querySelector('#l3-feedback');
    const traceEl = container.querySelector('#l3-trace');
    const takeBtn = container.querySelector('#l3-take');
    const rejBtn = container.querySelector('#l3-reject');

    function isFinished() {
      const p = presets[presetKey];
      if (p.mode === 'min') return decisions.filter(d => d.status === 'taken').length >= p.nodes.length - 1 || stepIdx >= p.edges.length;
      return find(p.source) === find(p.target) || stepIdx >= p.edges.length;
    }

    function redraw() {
      const p = presets[presetKey];
      const done = isFinished();
      takeBtn.disabled = done; rejBtn.disabled = done;

      if (done) {
        if (p.mode === 'min') {
          const total = decisions.filter(d => d.status === 'taken').reduce((s, d) => s + d.e.w, 0);
          promptEl.className = 'env ok';
          promptEl.innerHTML = `<strong>Arrêt de l'algorithme.</strong> On a retenu $n - 1 = ${p.nodes.length - 1}$ arêtes. Poids total minimum : $W = ${total}$.`;
        } else {
          const last = decisions[decisions.length - 1];
          promptEl.className = 'env ok';
          promptEl.innerHTML = `<strong>Arrêt : $A$ et $B$ sont connectés.</strong> Dernière arête ajoutée : $${last.e.u}-${last.e.v}$ de hauteur $${last.e.w}\\text{ cm} = ${last.e.w / 100}\\text{ m}$ (hauteur maximale optimale).`;
        }
      } else {
        const cur = p.edges[stepIdx];
        promptEl.className = 'env';
        promptEl.innerHTML = `<span class="env-title">${p.title}</span>Étape $${stepIdx + 1}$ - Arête candidate : $${cur.u}-${cur.v}$ de poids $${cur.w}$.`;
      }

      svg.innerHTML = '';
      const nodeMap = Object.fromEntries(p.nodes.map(n => [n.id, n]));
      p.edges.forEach((e, idx) => {
        const dec = decisions[idx];
        let stroke = 'var(--svg-edge)', width = 1.6, dash = '4 4';
        if (dec && dec.status === 'taken') { stroke = 'var(--ok)'; width = 3.2; dash = ''; }
        else if (dec && dec.status === 'rejected') { stroke = 'var(--err)'; width = 1.5; dash = '2 4'; }
        else if (!done && idx === stepIdx) { stroke = 'var(--warn)'; width = 3.5; dash = ''; }

        svg.appendChild(svgEl('line', {
          x1: nodeMap[e.u].x, y1: nodeMap[e.u].y, x2: nodeMap[e.v].x, y2: nodeMap[e.v].y,
          stroke, 'stroke-width': width, 'stroke-dasharray': dash
        }));

        const mx = (nodeMap[e.u].x + nodeMap[e.v].x) / 2;
        const my = (nodeMap[e.u].y + nodeMap[e.v].y) / 2;
        const bg = svgEl('rect', { x: mx - 15, y: my - 9, width: 30, height: 16, rx: 2, fill: 'var(--svg-label-bg)', stroke: 'var(--border)' });
        const lbl = svgEl('text', {
          x: mx, y: my + 3, fill: idx === stepIdx && !done ? 'var(--warn)' : 'var(--svg-text)',
          'font-size': 10.5, 'font-weight': '600', 'text-anchor': 'middle'
        });
        lbl.textContent = e.w;
        svg.append(bg, lbl);
      });

      p.nodes.forEach(n => {
        const isSpecial = p.mode === 'maximin' && (n.id === p.source || n.id === p.target);
        const c = svgEl('circle', {
          cx: n.x, cy: n.y, r: 16,
          fill: isSpecial ? 'var(--accent)' : 'var(--svg-node-fill)',
          stroke: 'var(--accent)', 'stroke-width': 1.8
        });
        const t = svgEl('text', {
          x: n.x, y: n.y + 4, fill: isSpecial ? '#ffffff' : 'var(--svg-text)',
          'font-size': 12.5, 'font-weight': '600', 'text-anchor': 'middle'
        });
        t.textContent = n.id;
        svg.append(c, t);
      });

      traceEl.innerHTML = decisions.map((d, i) => `
        <tr>
          <td>${i + 1}</td>
          <td>$${d.e.u}-${d.e.v}$</td>
          <td>$${d.e.w}$</td>
          <td style="color:${d.status === 'taken' ? 'var(--ok)' : 'var(--err)'};font-weight:600">
            ${d.status === 'taken' ? 'Retenue' : 'Refusée (cycle)'}
          </td>
        </tr>
      `).join('');
      typeset(promptEl);
      typeset(traceEl);
    }

    function handleChoice(wantTake) {
      const p = presets[presetKey];
      const cur = p.edges[stepIdx];
      const createsCycle = find(cur.u) === find(cur.v);
      if (wantTake && createsCycle) {
        fbEl.innerHTML = `<span style="color:var(--err)">Erreur : $${cur.u}$ et $${cur.v}$ appartiennent déjà à la même composante connexe (formation d'un cycle).</span>`;
        typeset(fbEl); return;
      }
      if (!wantTake && !createsCycle) {
        fbEl.innerHTML = `<span style="color:var(--err)">Erreur : $${cur.u}$ et $${cur.v}$ sont dans deux composantes distinctes (aucun cycle), l'arête doit être retenue.</span>`;
        typeset(fbEl); return;
      }
      if (wantTake) {
        union(cur.u, cur.v); decisions.push({ e: cur, status: 'taken' });
        fbEl.innerHTML = `<span style="color:var(--ok)">Correct : arête $${cur.u}-${cur.v}$ retenue.</span>`;
      } else {
        decisions.push({ e: cur, status: 'rejected' });
        fbEl.innerHTML = `<span style="color:var(--ok)">Correct : arête $${cur.u}-${cur.v}$ refusée (cycle évité).</span>`;
      }
      stepIdx++; redraw(); typeset(fbEl);
    }

    takeBtn.onclick = () => handleChoice(true);
    rejBtn.onclick = () => handleChoice(false);
    container.querySelector('#l3-reset').onclick = () => { initPreset(presetKey); fbEl.innerHTML = ''; redraw(); };
    container.querySelectorAll('[data-p]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-p]').forEach(b => b.classList.remove('primary'));
        btn.classList.add('primary'); initPreset(btn.dataset.p); fbEl.innerHTML = ''; redraw();
      };
    });

    initPreset('mst'); redraw();
  }

  /* =========================================================
     LAB 4: Coloration propre (C5, R4, R5, TD 16)
     ========================================================= */
  function renderLab4(container) {
    const palette = ['#2563eb', '#dc2626', '#15803d', '#d97706', '#7c3aed'];
    const graphs = {
      c5: {
        name: 'Cycle $C_5$ (impair)', chi: 3,
        nodes: [
          { id: 'v1', x: 180, y: 40 }, { id: 'v2', x: 285, y: 115 },
          { id: 'v3', x: 245, y: 235 }, { id: 'v4', x: 115, y: 235 }, { id: 'v5', x: 75, y: 115 }
        ],
        edges: [['v1','v2'],['v2','v3'],['v3','v4'],['v4','v5'],['v5','v1']]
      },
      r4: {
        name: 'Roue $R_4$ ($n=4$ pair)', chi: 3,
        nodes: [
          { id: 'u', x: 180, y: 140 },
          { id: 'v1', x: 100, y: 60 }, { id: 'v2', x: 260, y: 60 },
          { id: 'v3', x: 260, y: 220 }, { id: 'v4', x: 100, y: 220 }
        ],
        edges: [['v1','v2'],['v2','v3'],['v3','v4'],['v4','v1'],['u','v1'],['u','v2'],['u','v3'],['u','v4']]
      },
      r5: {
        name: 'Roue $R_5$ ($n=5$ impair)', chi: 4,
        nodes: [
          { id: 'u', x: 180, y: 145 },
          { id: 'v1', x: 180, y: 35 }, { id: 'v2', x: 290, y: 115 },
          { id: 'v3', x: 250, y: 240 }, { id: 'v4', x: 110, y: 240 }, { id: 'v5', x: 70, y: 115 }
        ],
        edges: [
          ['v1','v2'],['v2','v3'],['v3','v4'],['v4','v5'],['v5','v1'],
          ['u','v1'],['u','v2'],['u','v3'],['u','v4'],['u','v5']
        ]
      },
      chimie: {
        name: 'TD 16 - Produits chimiques ($P_1 \\dots P_8$)', chi: 4,
        nodes: [
          { id: 'P5', x: 180, y: 145 },
          { id: 'P1', x: 180, y: 40 }, { id: 'P2', x: 285, y: 105 },
          { id: 'P7', x: 255, y: 230 }, { id: 'P8', x: 110, y: 230 }, { id: 'P6', x: 75, y: 105 },
          { id: 'P3', x: 355, y: 175 }, { id: 'P4', x: 340, y: 255 }
        ],
        edges: [
          ['P1','P2'],['P2','P7'],['P7','P8'],['P8','P6'],['P6','P1'],
          ['P5','P1'],['P5','P2'],['P5','P7'],['P5','P8'],['P5','P6'],
          ['P3','P2'],['P3','P4'],['P3','P7'],['P4','P8'],['P4','P7']
        ],
        r5Hint: ['P5', 'P1', 'P2', 'P7', 'P8', 'P6']
      }
    };

    let gKey = 'c5', selColor = 0, nodeColors = {}, showHint = false;

    container.innerHTML = `
      <div class="lab-box">
        <h4>Atelier 4 - Coloration propre interactive</h4>
        <p class="lab-lead">Sélectionner une couleur puis cliquer sur les sommets pour construire une coloration propre avec le nombre minimum de couleurs $\\chi(G)$.</p>
        <div class="btn-row">
          <button class="btn primary" data-g="c5">C5</button>
          <button class="btn" data-g="r4">Roue R4</button>
          <button class="btn" data-g="r5">Roue R5</button>
          <button class="btn" data-g="chimie">Produits TD 16</button>
          <button class="btn" id="l4-clear">Effacer</button>
          <button class="btn" id="l4-hint" style="display:none">Mettre en évidence la roue R5</button>
        </div>
        <div class="btn-row" id="l4-palette"></div>
        <div class="grid-2" style="align-items:start">
          <svg id="l4-svg" class="svg-stage" viewBox="0 0 410 285" height="275"></svg>
          <div id="l4-status" class="env"></div>
        </div>
      </div>
    `;

    const svg = container.querySelector('#l4-svg');
    const statusEl = container.querySelector('#l4-status');
    const palEl = container.querySelector('#l4-palette');
    const hintBtn = container.querySelector('#l4-hint');

    function renderPalette() {
      palEl.innerHTML = '<span style="font-size:0.84rem;color:var(--ink-muted);font-family:var(--font-sans)">Couleur active :</span>';
      palette.forEach((col, i) => {
        const b = document.createElement('button');
        b.className = 'swatch' + (selColor === i ? ' selected' : '');
        b.style.background = col;
        b.title = `Couleur ${i + 1}`;
        b.onclick = () => { selColor = i; renderPalette(); };
        palEl.appendChild(b);
      });
    }

    function redraw() {
      const g = graphs[gKey];
      hintBtn.style.display = gKey === 'chimie' ? 'inline-flex' : 'none';
      svg.innerHTML = '';
      const map = Object.fromEntries(g.nodes.map(n => [n.id, n]));
      let conflicts = 0;

      g.edges.forEach(([u, v]) => {
        const cu = nodeColors[u], cv = nodeColors[v];
        const bad = cu !== undefined && cu === cv;
        if (bad) conflicts++;
        const inHint = showHint && g.r5Hint && g.r5Hint.includes(u) && g.r5Hint.includes(v);
        svg.appendChild(svgEl('line', {
          x1: map[u].x, y1: map[u].y, x2: map[v].x, y2: map[v].y,
          stroke: bad ? 'var(--err)' : (inHint ? 'var(--warn)' : 'var(--svg-edge)'),
          'stroke-width': bad ? 3.5 : (inHint ? 2.8 : 1.8)
        }));
      });

      g.nodes.forEach(n => {
        const colIdx = nodeColors[n.id];
        const grp = svgEl('g', { style: 'cursor:pointer' });
        const c = svgEl('circle', {
          cx: n.x, cy: n.y, r: 18,
          fill: colIdx !== undefined ? palette[colIdx] : 'var(--svg-node-fill)',
          stroke: 'var(--ink)', 'stroke-width': 1.6
        });
        const t = svgEl('text', {
          x: n.x, y: n.y + 4,
          fill: colIdx !== undefined ? '#ffffff' : 'var(--svg-text)',
          'font-size': 12, 'font-weight': '600', 'text-anchor': 'middle'
        });
        t.textContent = n.id;
        grp.append(c, t);
        grp.onclick = () => { nodeColors[n.id] = selColor; redraw(); };
        svg.appendChild(grp);
      });

      const coloredCount = Object.keys(nodeColors).length;
      const usedColors = new Set(Object.values(nodeColors)).size;

      if (conflicts > 0) {
        statusEl.className = 'env err';
        statusEl.innerHTML = `<span class="env-title">Conflit détecté</span>$${conflicts}$ arête(s) relient deux sommets de même couleur.`;
      } else if (coloredCount === g.nodes.length) {
        if (usedColors === g.chi) {
          statusEl.className = 'env ok';
          statusEl.innerHTML = `<span class="env-title">Coloration optimale</span>Coloration propre valide de ${g.name} en exactement $\\chi(G) = ${g.chi}$ couleurs.`;
        } else {
          statusEl.className = 'env warn';
          statusEl.innerHTML = `<span class="env-title">Coloration propre non optimale</span>Vous utilisez $${usedColors}$ couleurs ; le minimum est $\\chi(G) = ${g.chi}$.`;
        }
      } else {
        statusEl.className = 'env';
        statusEl.innerHTML = `<span class="env-title">${g.name}</span>Sommets coloriés : $${coloredCount} / ${g.nodes.length}$ · Couleurs utilisées : $${usedColors}$ · Objectif : $\\chi(G) = ${g.chi}$.`;
      }
      typeset(statusEl);
    }

    container.querySelectorAll('[data-g]').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('[data-g]').forEach(b => b.classList.remove('primary'));
        btn.classList.add('primary'); gKey = btn.dataset.g; nodeColors = {}; showHint = false; redraw();
      };
    });
    container.querySelector('#l4-clear').onclick = () => { nodeColors = {}; redraw(); };
    hintBtn.onclick = () => { showHint = !showHint; redraw(); };

    renderPalette(); redraw(); typeset(container);
  }

  /* =========================================================
     LAB 5: Couplage biparti & Théorème de Hall (TD 19)
     ========================================================= */
  function renderLab5(container) {
    const left = [
      { id: 'Alice', y: 40 }, { id: 'Charlotte', y: 95 }, { id: 'David', y: 150 },
      { id: 'Bob', y: 205 }, { id: 'Éline', y: 260 }
    ];
    const right = [
      { id: 'M1 (Moto)', key: 'M1', y: 40 }, { id: 'V1 (Voiture)', key: 'V1', y: 95 },
      { id: 'C1 (Camion)', key: 'C1', y: 150 }, { id: 'Q1 (Quad 1)', key: 'Q1', y: 205 },
      { id: 'Q2 (Quad 2)', key: 'Q2', y: 260 }
    ];
    const edges = [
      ['Alice','M1'], ['Alice','V1'], ['Charlotte','M1'], ['Charlotte','V1'],
      ['David','M1'], ['David','V1'],
      ['Bob','M1'], ['Bob','V1'], ['Bob','C1'], ['Bob','Q1'], ['Bob','Q2'],
      ['Éline','V1'], ['Éline','C1'], ['Éline','Q1'], ['Éline','Q2']
    ];

    let mode = 'hall', selectedS = new Set(['C1', 'Q1', 'Q2']), matching = new Set();

    container.innerHTML = `
      <div class="lab-box">
        <h4>Atelier 5 - Couplage biparti et condition de Hall (TD 19)</h4>
        <div class="btn-row">
          <button class="btn primary" id="l5-mode-hall">Testeur de Hall</button>
          <button class="btn" id="l5-mode-match">Construire un couplage</button>
          <button class="btn" id="l5-reset">Réinitialiser</button>
        </div>
        <p id="l5-help" class="lab-lead"></p>
        <div class="grid-2" style="align-items:start">
          <svg id="l5-svg" class="svg-stage" viewBox="0 0 420 300" height="290"></svg>
          <div id="l5-info" class="env"></div>
        </div>
      </div>
    `;

    const svg = container.querySelector('#l5-svg');
    const helpEl = container.querySelector('#l5-help');
    const infoEl = container.querySelector('#l5-info');

    function redraw() {
      svg.innerHTML = '';
      const lMap = Object.fromEntries(left.map(x => [x.id, x]));
      const rMap = Object.fromEntries(right.map(x => [x.key, x]));
      const nOfS = new Set();
      edges.forEach(([p, v]) => { if (selectedS.has(v)) nOfS.add(p); });

      edges.forEach(([p, v]) => {
        const k = `${p}|${v}`;
        const isMatched = matching.has(k);
        const isHallEdge = mode === 'hall' && selectedS.has(v);
        const line = svgEl('line', {
          x1: 110, y1: lMap[p].y, x2: 290, y2: rMap[v].y,
          stroke: mode === 'match'
            ? (isMatched ? 'var(--ok)' : 'var(--svg-edge)')
            : (isHallEdge ? 'var(--warn)' : 'var(--border)'),
          'stroke-width': isMatched ? 3.2 : (isHallEdge ? 2.4 : 1.2),
          style: mode === 'match' ? 'cursor:pointer' : ''
        });
        if (mode === 'match') {
          line.onclick = () => {
            if (matching.has(k)) matching.delete(k);
            else {
              const conflict = Array.from(matching).some(m => { const [mp, mv] = m.split('|'); return mp === p || mv === v; });
              if (!conflict) matching.add(k);
            }
            redraw();
          };
        }
        svg.appendChild(line);
      });

      left.forEach(p => {
        const inN = mode === 'hall' && nOfS.has(p.id);
        svg.appendChild(svgEl('rect', {
          x: 15, y: p.y - 15, width: 95, height: 30, rx: 3,
          fill: inN ? 'var(--warn-soft)' : 'var(--svg-node-fill)',
          stroke: inN ? 'var(--warn)' : 'var(--accent)', 'stroke-width': inN ? 2 : 1.4
        }));
        const t = svgEl('text', {
          x: 62, y: p.y + 4, fill: 'var(--svg-text)', 'font-size': 12, 'font-weight': '600', 'text-anchor': 'middle'
        });
        t.textContent = p.id;
        svg.appendChild(t);
      });

      right.forEach(v => {
        const inS = mode === 'hall' && selectedS.has(v.key);
        const grp = svgEl('g', { style: mode === 'hall' ? 'cursor:pointer' : '' });
        grp.appendChild(svgEl('rect', {
          x: 290, y: v.y - 15, width: 115, height: 30, rx: 3,
          fill: inS ? 'var(--accent)' : 'var(--svg-node-fill)',
          stroke: 'var(--accent)', 'stroke-width': 1.5
        }));
        const t = svgEl('text', {
          x: 347, y: v.y + 4, fill: inS ? '#ffffff' : 'var(--svg-text)',
          'font-size': 11.5, 'font-weight': '600', 'text-anchor': 'middle'
        });
        t.textContent = v.id;
        grp.appendChild(t);
        if (mode === 'hall') {
          grp.onclick = () => { if (selectedS.has(v.key)) selectedS.delete(v.key); else selectedS.add(v.key); redraw(); };
        }
        svg.appendChild(grp);
      });

      if (mode === 'hall') {
        helpEl.innerHTML = 'Cliquer sur les véhicules (colonne de droite) pour composer un sous-ensemble $S \\subseteq V$ et observer son voisinage $N(S)$.';
        const violated = nOfS.size < selectedS.size;
        infoEl.className = violated ? 'env err' : 'env ok';
        infoEl.innerHTML = `
          <span class="env-title">${violated ? 'Condition de Hall violée' : 'Condition de Hall respectée sur S'}</span>
          $S = \\{${Array.from(selectedS).join(', ') || '\\varnothing'}\\} \\implies |S| = ${selectedS.size}$<br>
          $N(S) = \\{${Array.from(nOfS).join(', ') || '\\varnothing'}\\} \\implies |N(S)| = ${nOfS.size}$<br><br>
          ${violated
            ? `On a $|N(S)| = ${nOfS.size} < ${selectedS.size} = |S|$ : il n'existe aucun couplage saturant $V$.`
            : 'Ici $|N(S)| \\ge |S|$. Sélectionner $\\{C_1, Q_1, Q_2\\}$ pour exhiber le contre-exemple.'}
        `;
      } else {
        helpEl.innerHTML = 'Cliquer sur les arêtes pour construire un couplage $M$ (les arêtes incidentes à un sommet déjà couvert sont bloquées).';
        infoEl.className = matching.size === 4 ? 'env ok' : 'env';
        infoEl.innerHTML = `
          <span class="env-title">Cardinalité du couplage</span>
          $|M| = ${matching.size} / 5$.<br>
          ${matching.size === 4
            ? 'Couplage maximum atteint ($|M| = 4$). La taille $5$ est inatteignable d\'après Hall.'
            : 'Poursuivre la sélection d\'arêtes deux à deux disjointes.'}
        `;
      }
      typeset(helpEl); typeset(infoEl);
    }

    const bHall = container.querySelector('#l5-mode-hall');
    const bMatch = container.querySelector('#l5-mode-match');
    bHall.onclick = () => { mode = 'hall'; bHall.classList.add('primary'); bMatch.classList.remove('primary'); redraw(); };
    bMatch.onclick = () => { mode = 'match'; bMatch.classList.add('primary'); bHall.classList.remove('primary'); redraw(); };
    container.querySelector('#l5-reset').onclick = () => { selectedS = new Set(); matching = new Set(); redraw(); };
    redraw();
  }

  /* =========================================================
     LAB 6: Ford-Fulkerson (TD 21)
     ========================================================= */
  function renderLab6(container) {
    const nodes = [
      { id: 'a', x: 50, y: 140 }, { id: 'b', x: 170, y: 55 }, { id: 'c', x: 170, y: 225 },
      { id: 'd', x: 310, y: 55 }, { id: 'e', x: 310, y: 225 }, { id: 'f', x: 430, y: 140 }
    ];
    const stages = [
      {
        title: 'État initial - Flot $f_0$ de valeur $|f_0| = 10$',
        desc: 'Flot initial donné dans le TD 21 : $f(a,b) = 9$ et $f(a,c) = 1$, soit $|f_0| = 10$.',
        val: 10, highlightPath: [], backwardEdge: null, showCut: false,
        flows: { 'a-b': [9,10], 'a-c': [1,6], 'b-d': [1,7], 'b-c': [8,12], 'c-d': [0,2], 'c-e': [9,11], 'd-f': [1,7], 'e-f': [9,9] }
      },
      {
        title: 'Itération 1 - Chemin $P_1 : a \\to b \\to d \\to f$ ($\\Delta_1 = 1$)',
        desc: 'Capacités résiduelles : $\\min(10-9,\\, 7-1,\\, 7-1) = 1$. L\'arc $a \\to b$ est saturé ($10/10$). Nouveau flot : $|f_1| = 11$.',
        val: 11, highlightPath: ['a-b', 'b-d', 'd-f'], backwardEdge: null, showCut: false,
        flows: { 'a-b': [10,10], 'a-c': [1,6], 'b-d': [2,7], 'b-c': [8,12], 'c-d': [0,2], 'c-e': [9,11], 'd-f': [2,7], 'e-f': [9,9] }
      },
      {
        title: 'Itération 2 - Chemin $P_2 : a \\to c \\to d \\to f$ ($\\Delta_2 = 2$)',
        desc: 'Capacités résiduelles : $\\min(6-1,\\, 2-0,\\, 7-2) = 2$. L\'arc $c \\to d$ est saturé ($2/2$). Nouveau flot : $|f_2| = 13$.',
        val: 13, highlightPath: ['a-c', 'c-d', 'd-f'], backwardEdge: null, showCut: false,
        flows: { 'a-b': [10,10], 'a-c': [3,6], 'b-d': [2,7], 'b-c': [8,12], 'c-d': [2,2], 'c-e': [9,11], 'd-f': [4,7], 'e-f': [9,9] }
      },
      {
        title: 'Itération 3 - Arc retour $c \\to b$ : $P_3 : a \\to c \\to b \\to d \\to f$ ($\\Delta_3 = 3$)',
        desc: 'En $c$, $c \\to d$ et $e \\to f$ sont saturés, mais $b \\to c$ porte un flot de $8 > 0$ (arc retour $c \\to b$ de capacité résiduelle $8$). $\\Delta_3 = \\min(3, 8, 5, 3) = 3$ : on soustrait $3$ sur $b \\to c$ ($8 \\to 5$) et on ajoute $3$ sur les arcs directs. Nouveau flot : $|f_3| = 16$.',
        val: 16, highlightPath: ['a-c', 'b-d', 'd-f'], backwardEdge: 'b-c', showCut: false,
        flows: { 'a-b': [10,10], 'a-c': [6,6], 'b-d': [5,7], 'b-c': [5,12], 'c-d': [2,2], 'c-e': [9,11], 'd-f': [7,7], 'e-f': [9,9] }
      },
      {
        title: 'Arrêt et certificat - Coupe minimale ($|f^*| = c(S, T) = 16$)',
        desc: 'Tous les arcs sortant de $a$ sont saturés ($10/10$ et $6/6$). Dans $G_f$, seul $S = \\{a\\}$ est atteignable depuis $a$. La coupe $(\\{a\\}, \\{b,c,d,e,f\\})$ a pour capacité $c(a,b) + c(a,c) = 10 + 6 = 16 = |f^*|$, certifiant l\'optimalité.',
        val: 16, highlightPath: [], backwardEdge: null, showCut: true,
        flows: { 'a-b': [10,10], 'a-c': [6,6], 'b-d': [5,7], 'b-c': [5,12], 'c-d': [2,2], 'c-e': [9,11], 'd-f': [7,7], 'e-f': [9,9] }
      }
    ];

    let idx = 0;

    container.innerHTML = `
      <div class="lab-box">
        <h4>Atelier 6 - Trace interactive de Ford-Fulkerson (TD 21)</h4>
        <div class="btn-row">
          <button class="btn" id="l6-prev">Précédent</button>
          <button class="btn primary" id="l6-next">Itération suivante</button>
          <span class="stat-pill">Valeur du flot : <strong id="l6-val">10</strong></span>
        </div>
        <div id="l6-desc" class="env"></div>
        <svg id="l6-svg" class="svg-stage" viewBox="0 0 480 280" height="275"></svg>
      </div>
    `;

    const svg = container.querySelector('#l6-svg');
    const descEl = container.querySelector('#l6-desc');
    const valEl = container.querySelector('#l6-val');
    const prevBtn = container.querySelector('#l6-prev');
    const nextBtn = container.querySelector('#l6-next');

    function redraw() {
      const st = stages[idx];
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === stages.length - 1;
      valEl.textContent = st.val;
      descEl.className = st.showCut ? 'env ok' : (st.backwardEdge ? 'env warn' : 'env');
      descEl.innerHTML = `<span class="env-title">${st.title}</span>${st.desc}`;

      svg.innerHTML = `
        <defs>
          <marker id="arr-def" viewBox="0 0 10 10" refX="25" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/>
          </marker>
          <marker id="arr-hi" viewBox="0 0 10 10" refX="25" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#166534"/>
          </marker>
          <marker id="arr-back" viewBox="0 0 10 10" refX="25" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#92400e"/>
          </marker>
        </defs>
      `;

      const map = Object.fromEntries(nodes.map(n => [n.id, n]));

      if (st.showCut) {
        svg.appendChild(svgEl('line', {
          x1: 108, y1: 15, x2: 108, y2: 265,
          stroke: 'var(--err)', 'stroke-width': 2, 'stroke-dasharray': '6 5'
        }));
        const cutTxt = svgEl('text', { x: 116, y: 26, fill: 'var(--err)', 'font-size': 11.5, 'font-weight': '600' });
        cutTxt.textContent = 'Coupe min S = {a} : c(S, T) = 10 + 6 = 16';
        svg.appendChild(cutTxt);
      }

      Object.entries(st.flows).forEach(([k, [f, c]]) => {
        const [u, v] = k.split('-');
        const isHi = st.highlightPath.includes(k);
        const isBack = st.backwardEdge === k;
        const sat = f === c;
        svg.appendChild(svgEl('line', {
          x1: map[u].x, y1: map[u].y, x2: map[v].x, y2: map[v].y,
          stroke: isBack ? 'var(--warn)' : (isHi ? 'var(--ok)' : (sat ? 'var(--err)' : 'var(--svg-edge)')),
          'stroke-width': (isHi || isBack) ? 3 : 1.8,
          'marker-end': isBack ? 'url(#arr-back)' : (isHi ? 'url(#arr-hi)' : 'url(#arr-def)')
        }));

        const mx = (map[u].x + map[v].x) / 2;
        const my = (map[u].y + map[v].y) / 2;
        const dx = (u === 'b' && v === 'c') ? -24 : 0;
        const dy = (u === 'c' && v === 'd') ? -10 : -8;
        svg.appendChild(svgEl('rect', {
          x: mx + dx - 21, y: my + dy - 9, width: 42, height: 17, rx: 2,
          fill: 'var(--svg-label-bg)', stroke: sat ? 'var(--err)' : 'var(--border)'
        }));
        const txt = svgEl('text', {
          x: mx + dx, y: my + dy + 3,
          fill: isBack ? 'var(--warn)' : (sat ? 'var(--err)' : 'var(--svg-text)'),
          'font-size': 10.5, 'font-weight': '600', 'text-anchor': 'middle'
        });
        txt.textContent = `${f}/${c}`;
        svg.appendChild(txt);
      });

      nodes.forEach(n => {
        const isEnd = n.id === 'a' || n.id === 'f';
        svg.appendChild(svgEl('circle', {
          cx: n.x, cy: n.y, r: 17,
          fill: isEnd ? 'var(--accent)' : 'var(--svg-node-fill)',
          stroke: 'var(--accent)', 'stroke-width': 1.8
        }));
        const t = svgEl('text', {
          x: n.x, y: n.y + 4, fill: isEnd ? '#ffffff' : 'var(--svg-text)',
          'font-size': 13, 'font-weight': '600', 'font-style': 'italic', 'text-anchor': 'middle'
        });
        t.textContent = n.id;
        svg.appendChild(t);
      });
      typeset(descEl);
    }

    prevBtn.onclick = () => { if (idx > 0) { idx--; redraw(); } };
    nextBtn.onclick = () => { if (idx < stages.length - 1) { idx++; redraw(); } };
    redraw();
  }

  return {
    render(labId, container) {
      if (labId === 'lab-1') renderLab1(container);
      else if (labId === 'lab-2') renderLab2(container);
      else if (labId === 'lab-3') renderLab3(container);
      else if (labId === 'lab-4') renderLab4(container);
      else if (labId === 'lab-5') renderLab5(container);
      else if (labId === 'lab-6') renderLab6(container);
    }
  };
})();
