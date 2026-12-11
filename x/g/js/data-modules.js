const R = String.raw;

window.GRAPH_DATA = {
  modules: [
    /* =========================================================================
       CHAPITRE I - BASES, DEGRES ET MATRICES
       ========================================================================= */
    {
      id: 'mod-1',
      num: 1,
      roman: 'I',
      title: 'Bases, Degrés et Matrices',
      shortDesc: 'Partir de zéro : comprendre ce qu’est un graphe, compter les degrés, repérer les séquences impossibles et lire une matrice.',
      intuition: R`
        <p>Un <strong>graphe</strong>, c'est simplement un dessin fait de <strong>points</strong> (appelés <em>sommets</em>) reliés par des <strong>traits</strong> (appelés <em>arêtes</em>).</p>
        <p>Imagine 4 amis : Alice, Bob, Chloé et David. Si deux personnes se connaissent, on trace un trait entre elles. C'est déjà un graphe !</p>
        <div class="env neutral">
          <span class="env-title">Convention importante de tout le cours</span>
          Un graphe est toujours <strong>simple et non orienté</strong> (sauf mention contraire) :
          <ul>
            <li><strong>Simple</strong> : pas de boucle (un sommet ne se relie pas à lui-même) et au plus un seul trait entre deux sommets.</li>
            <li><strong>Non orienté</strong> : pas de flèche sur les traits (si $A$ est relié à $B$, alors $B$ est relié à $A$).</li>
          </ul>
        </div>
      `,
      rules: R`
        <h4>1. Les 4 mots de vocabulaire à traduire tout de suite</h4>
        <ul>
          <li><strong>Sommets et arêtes</strong> : on écrit $G = (V, E)$. $V$ est l'ensemble des points, $E$ est l'ensemble des traits.</li>
          <li><strong>Ordre $n$</strong> : le <em>nombre de sommets</em> ($n = |V|$).</li>
          <li><strong>Taille $m$</strong> : le <em>nombre d'arêtes</em> ($m = |E|$).</li>
          <li><strong>Degré $d(v)$ d'un sommet $v$</strong> : le <em>nombre de traits qui partent de $v$</em> (son nombre de voisins).</li>
        </ul>

        <div class="env ok">
          <span class="env-title">La formule n°1 : Lemme des poignées de main</span>
          $$ \sum_{v \in V} d(v) = 2m $$
          <p><strong>En français simple :</strong> si tu additionnes les degrés de tous les sommets, tu obtiens toujours <strong>le double du nombre d'arêtes</strong> (car chaque trait a 2 bouts).</p>
          <p><strong>Conséquence directe :</strong> la somme des degrés est toujours <strong>paire</strong>, donc le nombre de sommets de degré <strong>impair</strong> est toujours <strong>pair</strong>.</p>
        </div>

        <h4>2. Les graphes particuliers à connaître</h4>
        <ul>
          <li><strong>Graphe complet $K_n$</strong> (ou <em>clique</em>) : tout le monde est relié à tout le monde. Chaque sommet a degré $n - 1$, et il y a $m = \binom{n}{2} = \dfrac{n(n-1)}{2}$ arêtes.</li>
          <li><strong>Cycle $C_n$</strong> : $n$ sommets disposés en anneau (tous de degré $2$).</li>
          <li><strong>Chemin $P_n$</strong> : $n$ sommets en ligne droite (les 2 bouts ont degré $1$, les autres degré $2$).</li>
          <li><strong>Sous-graphe induit par $S$</strong> : tu gardes les sommets de $S$ et tu es <em>obligé</em> de garder toutes les arêtes du graphe initial qui relient deux sommets de $S$.</li>
        </ul>

        <h4>3. Tester une séquence de degrés (4 filtres)</h4>
        <ol>
          <li><strong>Somme paire ?</strong> Sinon : impossible (poignées de main).</li>
          <li><strong>Degrés entre $0$ et $n - 1$ ?</strong> Un sommet a au plus $n - 1$ voisins.</li>
          <li><strong>Conflit $0$ et $n - 1$ ensemble :</strong> un sommet de degré $n - 1$ est relié à <em>tous</em> les autres, donc personne ne peut avoir degré $0$.</li>
          <li><strong>Trop de sommets universels :</strong> ex. $(5,5,5,5,2,2)$ sur $6$ sommets force les deux autres sommets à avoir degré $\ge 4$, donc $2$ est impossible.</li>
        </ol>

        <h4>4. Lire et reconnaître une matrice (TD 2)</h4>
        <table class="math-table">
          <thead>
            <tr><th>Type</th><th>Format</th><th>Critères obligatoires (graphe simple)</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Adjacence $A$</strong></td>
              <td>Carrée $n \times n$</td>
              <td>Uniquement des $0$ et $1$, <strong>symétrique</strong> ($A_{ij} = A_{ji}$), <strong>diagonale nulle</strong>. La somme de la ligne $i$ vaut $d(v_i)$.</td>
            </tr>
            <tr>
              <td><strong>Incidence $I$</strong></td>
              <td>$n \times m$</td>
              <td>Uniquement des $0$ et $1$, <strong>exactement deux $1$ par colonne</strong>, et colonnes toutes distinctes.</td>
            </tr>
          </tbody>
        </table>
      `,
      dsRedaction: R`
        <h4>Exemple résolu pas à pas</h4>
        <div class="proof-box">
          <p><strong>Question :</strong> La matrice $M = \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}$ peut-elle être une matrice d'adjacence ? d'incidence ?</p>
          <ul>
            <li><em>Adjacence :</em> <strong>Oui.</strong> Carrée $4 \times 4$, binaire, symétrique et diagonale nulle. Les degrés (sommes des lignes) sont $(2, 2, 3, 1)$, donc $m = 8 / 2 = 4$ arêtes.</li>
            <li><em>Incidence :</em> <strong>Non.</strong> La colonne $3$ contient trois $1$ (une arête a exactement deux extrémités).</li>
          </ul>
        </div>
      `,
      labId: 'lab-1',
      exercises: [
        {
          id: 'm1-ex1',
          type: 'fields',
          title: 'Exercice 1.1 - Calculer degrés, taille et somme à la main',
          prompt: R`Graphe simple à $5$ sommets $\{1, 2, 3, 4, 5\}$ d'arêtes : $1-2$, $1-3$, $2-3$, $3-4$, $3-5$, $4-5$. Calcule à la main :`,
          hint: R`Compte combien de fois chaque numéro apparaît dans la liste des arêtes, puis vérifie $\sum d(v) = 2m$.`,
          fields: [
            { key: 'm', label: 'Nombre d’arêtes m', answer: '6' },
            { key: 'd1', label: 'Degré d(1)', answer: '2' },
            { key: 'd3', label: 'Degré d(3)', answer: '4' },
            { key: 'd4', label: 'Degré d(4)', answer: '2' },
            { key: 'sum', label: 'Somme des degrés', answer: '12' },
            { key: 'odd', label: 'Nombre de sommets impairs', answer: '0' }
          ],
          solution: R`$d(1)=2, d(2)=2, d(3)=4, d(4)=2, d(5)=2$. Somme $= 12 = 2 \times 6$, $0$ sommet impair.`
        },
        {
          id: 'm1-ex2',
          type: 'fields',
          title: 'Exercice 1.2 - Lire une matrice d’adjacence',
          prompt: R`Voici la matrice d'adjacence d'un graphe simple à $4$ sommets :
          $$ A = \begin{pmatrix} 0 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 0 \\ 1 & 1 & 0 & 0 \end{pmatrix} $$
          Détermine les degrés de chaque sommet et le nombre total d'arêtes $m$ :`,
          hint: R`Le degré du sommet $i$ est le nombre de $1$ sur la ligne $i$, et $m = (\sum d) / 2$.`,
          fields: [
            { key: 'd1', label: 'd(1)', answer: '2' },
            { key: 'd2', label: 'd(2)', answer: '3' },
            { key: 'd3', label: 'd(3)', answer: '1' },
            { key: 'd4', label: 'd(4)', answer: '2' },
            { key: 'm', label: 'Nombre d’arêtes m', answer: '4' }
          ],
          solution: R`Degrés $(2, 3, 1, 2)$, somme $= 8 \implies m = 4$ arêtes.`
        },
        {
          id: 'm1-ex3',
          type: 'table-choice',
          title: 'Exercice 1.3 - Diagnostiquer des séquences de degrés',
          prompt: R`Pour chaque séquence sur $n = 6$ sommets, indique si elle est réalisable par un graphe simple et la raison exacte :`,
          hint: R`Teste : (1) somme paire ? (2) degrés $\le 5$ ? (3) pas de $0$ et $5$ ensemble ? (4) trop de degrés $5$ ?`,
          rows: [
            { label: '$(1, 2, 2, 4, 5, 5)$', options: ['Réalisable', 'Impossible : somme impaire', 'Impossible : conflit 0 et n-1', 'Impossible : trop de degrés 5'], answer: 1 },
            { label: '$(0, 2, 2, 3, 4, 5)$', options: ['Réalisable', 'Impossible : somme impaire', 'Impossible : conflit 0 et n-1', 'Impossible : trop de degrés 5'], answer: 2 },
            { label: '$(5, 5, 5, 5, 2, 2)$', options: ['Réalisable', 'Impossible : somme impaire', 'Impossible : conflit 0 et n-1', 'Impossible : trop de degrés 5'], answer: 3 },
            { label: '$(3, 3, 3, 3, 3, 5)$', options: ['Réalisable', 'Impossible : somme impaire', 'Impossible : conflit 0 et n-1', 'Impossible : trop de degrés 5'], answer: 0 }
          ],
          solution: R`1) Somme $19$ (impair). 2) Présence simultanée de $0$ et $5$. 3) Quatre sommets de degré $5$ forcent les deux autres à avoir degré $\ge 4$. 4) Réalisable : c'est la roue $R_5$.`
        }
      ]
    },

    /* =========================================================================
       CHAPITRE II - CONNEXITE ET EULERIEN (aligné Exo 1, 2, 3 du CC !)
       ========================================================================= */
    {
      id: 'mod-2',
      num: 2,
      roman: 'II',
      title: 'Connexité et Graphes Eulériens',
      shortDesc: 'Théorème d’Euler, dominos en boucle fermée (Kn), rendre un graphe eulérien et tracé sans lever le crayon.',
      intuition: R`
        <p>Un problème <strong>eulérien</strong> demande de parcourir <strong>chaque arête exactement une fois</strong> (tracer une figure sans lever le crayon, peindre toutes les lignes d'un court de tennis, ou aligner tous les dominos en boucle fermée).</p>
        <p>À chaque fois qu'on traverse un sommet sans y démarrer ni y finir, on utilise 1 arête pour entrer et 1 arête pour sortir : ça consomme <strong>2 arêtes</strong>. Donc tous les sommets intermédiaires doivent avoir un degré <strong>pair</strong>.</p>
      `,
      rules: R`
        <h4>1. Théorème d'Euler et son corollaire</h4>
        <div class="env ok">
          <span class="env-title">Critère d'Euler (pour un graphe CONNEXE)</span>
          <p>On note $k$ le nombre de sommets de <strong>degré impair</strong> dans un graphe connexe $G$ :</p>
          <table class="math-table">
            <thead>
              <tr><th>Nombre de sommets impairs $k$</th><th>Verdict</th><th>Départ / Arrivée</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>$k = 0$</strong> (tous pairs)</td><td><strong>Cycle eulérien</strong> ($G$ est eulérien)</td><td>Départ n'importe où, retour au départ.</td></tr>
              <tr><td><strong>$k = 2$</strong></td><td><strong>Chaîne eulérienne</strong> (non fermée)</td><td>Départ sur un sommet impair, arrivée sur l'autre.</td></tr>
              <tr><td><strong>$k \ge 4$</strong></td><td><strong>Pas de chaîne eulérienne</strong></td><td>Impossible en un seul trait.</td></tr>
            </tbody>
          </table>
        </div>

        <h4>2. Les 2 grands classiques du fichier de révision CC !</h4>
        <div class="env">
          <span class="env-title">Classique A - Rendre un graphe eulérien (Exo 1 &amp; Court de tennis Exo 3)</span>
          <p>Si un graphe connexe possède <strong>$k$ sommets de degré impair</strong> ($k$ est toujours pair), chaque arête ajoutée entre deux sommets impairs augmente leur degré de $+1$ (ils deviennent pairs !).</p>
          <p><strong>Résultat à connaître par cœur :</strong> il faut ajouter au minimum <strong>$k / 2$ arêtes</strong> pour rendre le graphe eulérien (cycle eulérien), ou <strong>$(k - 2) / 2$</strong> déplacements « sans peindre » pour tout couvrir en une seule chaîne ouverte !</p>
        </div>

        <div class="env">
          <span class="env-title">Classique B - Les dominos en boucle fermée (Exo 2 du CC)</span>
          <p>On prend tous les dominos <strong>non doubles</strong> sur les chiffres $\{1, \dots, n\}$ :</p>
          <ul>
            <li><strong>Sommets :</strong> les $n$ chiffres $\{1, \dots, n\}$.</li>
            <li><strong>Arêtes :</strong> chaque domino $[a|b]$ ($a \ne b$) est l'arête $ab$ $\implies$ c'est le <strong>graphe complet $K_n$</strong> (qui a $\binom{n}{2} = \frac{n(n-1)}{2}$ dominos).</li>
            <li><strong>Boucle fermée</strong> $\iff$ <strong>cycle eulérien</strong> dans $K_n$ $\iff$ tous les degrés ($= n - 1$) sont pairs $\iff$ <strong>$n$ est IMPAIR !</strong></li>
          </ul>
          <p>Pour $n = 5$ : $10$ dominos, tous les degrés valent $4$ (pairs) $\implies$ <strong>OUI</strong>, boucle fermée possible !</p>
        </div>
      `,
      dsRedaction: R`
        <h4>Exemple résolu : Les dominos sur $\{1, 2, 3, 4, 5\}$ (Exo 2 du CC)</h4>
        <div class="proof-box">
          <ol>
            <li><strong>Nombre de dominos non doubles :</strong> paires distinctes parmi $5$ chiffres $= \binom{5}{2} = \dfrac{5 \times 4}{2} = 10$.</li>
            <li><strong>Modélisation :</strong> sommets $= \{1, 2, 3, 4, 5\}$, arête $ab$ = domino $[a|b]$. On obtient le graphe complet $K_5$. Une boucle fermée utilisant chaque domino une fois correspond à un <strong>cycle eulérien</strong>.</li>
            <li><strong>Preuve :</strong> $K_5$ est connexe et chaque sommet est de degré $4$ (pair). Par le théorème d'Euler, $K_5$ est eulérien (ex. $1-2-3-1-4-2-5-3-4-5-1$).</li>
            <li><strong>Généralisation à $n$ :</strong> dans $K_n$ ($n \ge 2$, connexe), tous les sommets ont degré $n - 1$. Donc $K_n$ est eulérien $\iff n - 1$ pair $\iff$ <strong>$n$ impair</strong>.</li>
          </ol>
        </div>
      `,
      labId: 'lab-2',
      exercises: [
        {
          id: 'm2-ex1',
          type: 'fields',
          title: 'Exercice 2.1 - Analyser les degrés et rendre un graphe eulérien (Exo 1)',
          prompt: R`1) Soit un graphe connexe à $5$ sommets $\{A,B,C,D,E\}$ d'arêtes $AB, AC, BC, BD, CD, CE, DE$. Calcule les degrés et le nombre $k$ de sommets impairs.<br>
          2) Un autre graphe connexe (plan d'une ville) possède exactement <strong>$8$ sommets de degré impair</strong>. Combien d'arêtes au minimum faut-il ajouter pour le rendre eulérien (cycle eulérien) ?`,
          hint: R`Pour rendre un graphe à $k$ sommets impairs eulérien, on apparie les sommets impairs deux par deux : il faut $k / 2$ arêtes !`,
          fields: [
            { key: 'dB', label: 'd(B)', answer: '3' },
            { key: 'dC', label: 'd(C)', answer: '4' },
            { key: 'dD', label: 'd(D)', answer: '3' },
            { key: 'k', label: 'Nb de sommets impairs k (graphe 1)', answer: '2' },
            { key: 'add', label: 'Arêtes min à ajouter si 8 impairs', answer: '4' }
          ],
          solution: R`1) $d(A)=2, d(B)=3, d(C)=4, d(D)=3, d(E)=2$, soit $k = 2$ sommets impairs ($B$ et $D$ : chaîne eulérienne). 2) Avec $8$ sommets impairs, on les relie par paires : $8 / 2 = 4$ arêtes au minimum.`
        },
        {
          id: 'm2-ex2',
          type: 'euler-path',
          title: 'Exercice 2.2 - Construire toi-même une chaîne eulérienne',
          prompt: R`Reprends le graphe de la question 1 (arêtes : $AB, AC, BC, BD, CD, CE, DE$) et écris une <strong>chaîne eulérienne valide</strong> (lettres séparées par des tirets, ex. <code>B-A-C-...</code>) passant par les $7$ arêtes exactement une fois :`,
          hint: R`Les deux sommets impairs sont $B$ et $D$ : tu dois démarrer en $B$ et finir en $D$ (ou inversement).`,
          edges: [['A','B'],['A','C'],['B','C'],['B','D'],['C','D'],['C','E'],['D','E']],
          solution: R`Exemple valide : <code>B-A-C-B-D-C-E-D</code> (7 arêtes distinctes, départ $B$, arrivée $D$).`
        },
        {
          id: 'm2-ex3',
          type: 'fields',
          title: 'Exercice 2.3 - Les dominos sur {1, ..., n} (Exo 2 du CC)',
          prompt: R`On considère des dominos <strong>non doubles</strong> dont les faces vont de $1$ à $n$ (modèle $K_n$) :
          <ul>
            <li>Pour $n = 5$ : combien de dominos non doubles existe-t-il ? Quel est le degré de chaque sommet dans $K_5$ ?</li>
            <li>Pour $n = 6$ : combien de dominos non doubles existe-t-il ? Quel est le degré de chaque sommet dans $K_6$ ? Combien de sommets de $K_6$ ont un degré impair ?</li>
          </ul>`,
          hint: R`Nombre de dominos non doubles $= \dfrac{n(n-1)}{2}$. Dans $K_n$, chaque sommet est relié aux $n - 1$ autres, donc son degré vaut $n - 1$.`,
          fields: [
            { key: 'm5', label: 'Nb dominos non doubles (n=5)', answer: '10' },
            { key: 'd5', label: 'Degré de chaque sommet dans K5', answer: '4' },
            { key: 'm6', label: 'Nb dominos non doubles (n=6)', answer: '15' },
            { key: 'd6', label: 'Degré de chaque sommet dans K6', answer: '5' },
            { key: 'imp6', label: 'Nb de sommets impairs dans K6', answer: '6' }
          ],
          solution: R`Pour $n = 5$ : $\binom{5}{2} = 10$ dominos, degrés tous égaux à $4$ (pair $\implies$ boucle fermée possible). Pour $n = 6$ : $\binom{6}{2} = 15$ dominos, degrés tous égaux à $5$ (impair $\implies 6$ sommets impairs $\implies$ boucle fermée impossible !).`
        }
      ]
    },

    /* =========================================================================
       CHAPITRE III - ARBRES & MST (KRUSKAL) - aligné Exo 4 & Exo 5 du CC !
       ========================================================================= */
    {
      id: 'mod-3',
      num: 3,
      roman: 'III',
      title: 'Arbres et MST (Algorithme de Kruskal)',
      shortDesc: 'Propriétés des arbres, trace complète de Kruskal (Exo 4) et modélisation multi-modes sur domaine skiable (Exo 5).',
      intuition: R`
        <p>Tu veux relier plusieurs lieux (villages, stations de ski, langues à traduire) pour qu'on puisse circuler partout au <strong>coût total minimum</strong>.</p>
        <p>Toute boucle (cycle) est un gaspillage : en supprimant une arête d'un cycle, tout reste connecté et ça coûte moins cher. Un réseau <strong>connexe sans cycle</strong> s'appelle un <strong>arbre</strong>, et le moins cher s'appelle un <strong>Arbre Couvrant de Poids Minimum (MST)</strong>.</p>
      `,
      rules: R`
        <h4>1. Règle d'or des arbres (le « 2 sur 3 »)</h4>
        <div class="env ok">
          <span class="env-title">Caractérisation d'un arbre d'ordre $n$</span>
          <p>Dès qu'un graphe vérifie <strong>deux</strong> des trois propriétés suivantes, il vérifie automatiquement la troisième et c'est un <strong>arbre</strong> :</p>
          <ol>
            <li><strong>Connexe</strong> (un seul morceau) ;</li>
            <li><strong>Acyclique</strong> (sans cycle) ;</li>
            <li><strong>$m = n - 1$ arêtes</strong>.</li>
          </ol>
        </div>

        <h4>2. Algorithme de Kruskal (trace obligatoire au CC !)</h4>
        <ol>
          <li><strong>Trier</strong> toutes les arêtes par poids <strong>croissant</strong>.</li>
          <li>Parcourir les arêtes une par une :
            <ul>
              <li>Si elle ne crée pas de cycle (relie 2 composantes distinctes) $\implies$ <strong>Retenue</strong>.</li>
              <li>Si elle ferme un cycle $\implies$ <strong>Refusée</strong> (toujours citer le cycle détecté !).</li>
            </ul>
          </li>
          <li><strong>Arrêt</strong> dès qu'on a retenu exactement <strong>$n - 1$ arêtes</strong> !</li>
        </ol>

        <h4>3. Astuce de modélisation multi-modes (Exo 5 - Domaine skiable)</h4>
        <div class="env">
          <span class="env-title">Quand plusieurs modes de transport existent entre deux mêmes lieux</span>
          <p>Si entre deux lieux $u$ et $v$ on peut construire un chemin (coût $1{,}5$), une télécabine (coût $2$) ou un téléphérique (coût $5$), on ne garde sur l'arête $uv$ que le <strong>coût minimum</strong> : $w(uv) = \min(1{,}5,\; 2,\; 5) = 1{,}5$ (chemin). Ensuite, on applique simplement <strong>Kruskal</strong> sur le graphe pondéré obtenu !</p>
        </div>

        <h4>4. Cas classiques à connaître</h4>
        <ul>
          <li><strong>Grille $n \times n$</strong> (verticales $= 1$, horizontales $= 2$) : $n(n-1)$ verticales + $(n-1)$ horizontales $\implies W(n) = n^2 + n - 2$.</li>
          <li><strong>Problème du camion (maximin)</strong> : hauteur max d'un camion de $A$ à $B$ = <strong>Kruskal décroissant</strong> jusqu'à connecter $A$ et $B$.</li>
        </ul>
      `,
      dsRedaction: R`
        <h4>Exemple résolu : Exo 4 du fichier CC (Kruskal sur 6 sommets)</h4>
        <div class="proof-box">
          <p>Sommets $\{A,B,C,D,E,F\}$ ($n = 6 \implies$ arrêt à $n - 1 = 5$ arêtes). Arêtes triées : $BD(1), DF(2), CD(3), AC(4), BF(5), AB(6), AE(7), EF(8), CE(9)$.</p>
          <table class="math-table">
            <thead><tr><th>Arête</th><th>Poids</th><th>Cycle détecté ?</th><th>Arête prise ?</th></tr></thead>
            <tbody>
              <tr><td>$BD$</td><td>$1$</td><td>Non</td><td>Oui (1re)</td></tr>
              <tr><td>$DF$</td><td>$2$</td><td>Non</td><td>Oui (2e)</td></tr>
              <tr><td>$CD$</td><td>$3$</td><td>Non</td><td>Oui (3e)</td></tr>
              <tr><td>$AC$</td><td>$4$</td><td>Non</td><td>Oui (4e)</td></tr>
              <tr><td>$BF$</td><td>$5$</td><td>Oui ($B-D-F-B$)</td><td>Non</td></tr>
              <tr><td>$AB$</td><td>$6$</td><td>Oui ($A-C-D-B-A$)</td><td>Non</td></tr>
              <tr><td>$AE$</td><td>$7$</td><td>Non</td><td>Oui (5e : <strong>ARRÊT !</strong>)</td></tr>
            </tbody>
          </table>
          <p><strong>Poids total minimum :</strong> $1 + 2 + 3 + 4 + 7 = 17$.</p>
        </div>
      `,
      labId: 'lab-3',
      exercises: [
        {
          id: 'm3-ex1',
          type: 'fields',
          title: 'Exercice 3.1 - Calculs sur les arbres et la grille',
          prompt: R`Réponds directement en utilisant les propriétés des arbres :`,
          hint: R`Un arbre à $n$ sommets a $n - 1$ arêtes. Pour la grille $4 \times 4$, $4$ colonnes $\times 3$ verticales $= 12$, puis $3$ horizontales.`,
          fields: [
            { key: 't15', label: 'Nb d’arêtes d’un arbre à 15 sommets', answer: '14' },
            { key: 'g_vert', label: 'Grille 4x4 : arêtes verticales (poids 1)', answer: '12' },
            { key: 'g_hor', label: 'Grille 4x4 : arêtes horizontales prises (poids 2)', answer: '3' },
            { key: 'g_tot', label: 'Grille 4x4 : poids total du MST', answer: '18' }
          ],
          solution: R`$15 - 1 = 14$. Grille $4 \times 4$ : $12 \times 1 + 3 \times 2 = 18 = 4^2 + 4 - 2$.`
        },
        {
          id: 'm3-ex2',
          type: 'table-choice',
          title: 'Exercice 3.2 - Trace de Kruskal (Exo 4 exact du fichier CC)',
          prompt: R`Graphe à $6$ sommets $\{A,B,C,D,E,F\}$ ($n = 6 \implies$ il faut $5$ arêtes). Voici les arêtes triées par poids croissant : choisis la décision de Kruskal pour chaque ligne (attention aux cycles et à l'arrêt !).`,
          hint: R`Suis les composantes au brouillon : après $BD, DF, CD, AC$, les $5$ sommets $\{A,B,C,D,F\}$ sont tous dans la même composante !`,
          rows: [
            { label: '1. $B-D$ (poids $1$)', options: ['Retenue', 'Refusée (cycle)', 'Non examinée (arrêt)'], answer: 0 },
            { label: '2. $D-F$ (poids $2$)', options: ['Retenue', 'Refusée (cycle)', 'Non examinée (arrêt)'], answer: 0 },
            { label: '3. $C-D$ (poids $3$)', options: ['Retenue', 'Refusée (cycle)', 'Non examinée (arrêt)'], answer: 0 },
            { label: '4. $A-C$ (poids $4$)', options: ['Retenue', 'Refusée (cycle)', 'Non examinée (arrêt)'], answer: 0 },
            { label: '5. $B-F$ (poids $5$)', options: ['Retenue', 'Refusée (cycle)', 'Non examinée (arrêt)'], answer: 1 },
            { label: '6. $A-B$ (poids $6$)', options: ['Retenue', 'Refusée (cycle)', 'Non examinée (arrêt)'], answer: 1 },
            { label: '7. $A-E$ (poids $7$)', options: ['Retenue', 'Refusée (cycle)', 'Non examinée (arrêt)'], answer: 0 },
            { label: '8. $E-F$ (poids $8$)', options: ['Retenue', 'Refusée (cycle)', 'Non examinée (arrêt)'], answer: 2 }
          ],
          solution: R`Retenues : $BD(1), DF(2), CD(3), AC(4), AE(7)$ (poids total $= 17$). Refusées : $BF$ (cycle $B-D-F-B$) et $AB$ (cycle $A-C-D-B-A$). $EF(8)$ n'est pas examinée car on a déjà $5 = n - 1$ arêtes.`
        },
        {
          id: 'm3-ex3',
          type: 'fields',
          title: 'Exercice 3.3 - Mobilité sur le domaine skiable (Exo 5 du fichier CC)',
          prompt: R`5 lieux $\{B, C, P, R, V\}$. Un téléphérique coûte <strong>5 M€</strong> entre n'importe quelle paire. Un chemin coûte <strong>1,5 M€</strong> uniquement entre $P$ et $B$. Les télécabines coûtent : $B-C: 1$, $R-V: 1$, $B-P: 2$, $C-P: 4$, et toutes les autres paires $\ge 6$.<br>
          1) Quel poids minimal $w$ retiens-tu pour $P-B$, $P-C$ et $B-R$ ?<br>
          2) Applique Kruskal ($n = 5 \implies 4$ arêtes) pour trouver le <strong>coût total minimum</strong> (en M€) :`,
          hint: R`Pour chaque paire, prends le minimum entre chemin, télécabine et téléphérique ($5$). Ensuite trie : $B-C(1)$, $R-V(1)$, $B-P(1{,}5)$, $C-P(4)$ (refusée : cycle $B-C-P$ !), puis une liaison à $5$ entre $\{B,C,P\}$ et $\{R,V\}$.`,
          fields: [
            { key: 'wpb', label: 'Poids minimal w(P-B) en M€', answer: '1.5' },
            { key: 'wpc', label: 'Poids minimal w(P-C) en M€', answer: '4' },
            { key: 'wbr', label: 'Poids minimal w(B-R) en M€', answer: '5' },
            { key: 'total', label: 'Coût total minimum du MST (en M€)', answer: '8.5' }
          ],
          solution: R`$w(P-B) = \min(1{,}5,\; 2,\; 5) = 1{,}5$ (chemin) ; $w(P-C) = \min(4,\; 5) = 4$ (télécabine) ; $w(B-R) = \min(6,\; 5) = 5$ (télép.). Kruskal prend $B-C(1)$, $R-V(1)$, $B-P(1{,}5)$, refuse $C-P(4)$ (cycle), puis prend $B-R(5)$. Coût total $= 1 + 1 + 1{,}5 + 5 = 8{,}5\text{ M€}$.`
        }
      ]
    },

    /* =========================================================================
       CHAPITRE IV - COLORATION, ROUES & FEUX (aligné Exo 6 du CC !)
       ========================================================================= */
    {
      id: 'mod-4',
      num: 4,
      roman: 'IV',
      title: 'Coloration, Roues et Régulation de Circulation',
      shortDesc: 'Nombre chromatique χ(G), preuve en deux étapes, roues Rn et duplication de sommets sur carrefour à feux (Exo 6).',
      intuition: R`
        <p>La coloration résout tous les problèmes de <strong>conflits</strong> : régler des feux de circulation (deux voies qui se croisent ne peuvent pas être vertes en même temps), ranger des produits chimiques incompatibles ou planifier des examens.</p>
        <p>On relie par une arête deux éléments en conflit. Chaque <strong>couleur</strong> représente une phase / un container. Le nombre minimum de couleurs nécessaires est le <strong>nombre chromatique $\chi(G)$</strong>.</p>
      `,
      rules: R`
        <h4>1. Encadrement et valeurs à connaître par cœur</h4>
        <div class="env ok">
          <span class="env-title">Encadrement fondamental</span>
          $$ \omega(G) \le \chi(G) \le \Delta(G) + 1 $$
          <p>où $\omega(G)$ est la taille de la plus grande clique (ex. une clique $K_4$ force $\chi(G) \ge 4$).<br>
          <strong>Biparti :</strong> $G$ est biparti $\iff \chi(G) \le 2 \iff G$ ne contient <strong>aucun cycle impair</strong>.</p>
        </div>

        <table class="math-table">
          <thead><tr><th>Graphe</th><th>$\chi(G)$</th><th>Pourquoi</th></tr></thead>
          <tbody>
            <tr><td>Arbre ($m \ge 1$) / Cycle pair $C_{2k}$</td><td><strong>$2$</strong></td><td>Aucun cycle impair (biparti).</td></tr>
            <tr><td>Cycle impair $C_{2k+1}$</td><td><strong>$3$</strong></td><td>Impossible en 2 couleurs ; alternance + 3e couleur.</td></tr>
            <tr><td>Clique $K_k$</td><td><strong>$k$</strong></td><td>Tous reliés deux à deux.</td></tr>
            <tr><td>Roue $R_n$ ($n$ pair, $n \ge 4$)</td><td><strong>$3$</strong></td><td>$2$ couleurs sur $C_n$ + $1$ pour le centre.</td></tr>
            <tr><td>Roue $R_n$ ($n$ impair, $n \ge 3$)</td><td><strong>$4$</strong></td><td>$3$ couleurs sur $C_n$ + $1$ pour le centre (attention : $\omega(R_5) = 3 < 4$ !).</td></tr>
          </tbody>
        </table>

        <h4>2. Astuce clé du CC : Duplication de sommets (Exo 6 - Carrefour à feux)</h4>
        <div class="env warn">
          <span class="env-title">Comment modéliser « la voie $V_2$ doit passer au vert 2 fois par cycle » ?</span>
          <p>On <strong>duplique</strong> le sommet $V_2$ en deux sommets $V_{2a}$ et $V_{2b}$ :</p>
          <ul>
            <li>$V_{2a}$ et $V_{2b}$ héritent des <strong>mêmes voisins</strong> que $V_2$ ;</li>
            <li>On ajoute une <strong>arête entre $V_{2a}$ et $V_{2b}$</strong> pour les obliger à avoir deux couleurs (phases) différentes !</li>
          </ul>
          <p><strong>Conséquence sur une clique :</strong> si $\{V_2, V_4, V_6, V_8\}$ formait une clique $K_4$, et qu'on duplique $V_2$ et $V_4$, alors $\{V_{2a}, V_{2b}, V_{4a}, V_{4b}, V_6, V_8\}$ forme une <strong>clique $K_6$</strong> $\implies \chi(G') \ge 6$ !</p>
        </div>
      `,
      dsRedaction: R`
        <h4>Exemple résolu : Preuve en 2 temps (Exo 6 du fichier CC)</h4>
        <div class="proof-box">
          <p><strong>Question :</strong> Peut-on réguler le carrefour de Kuala Lumpur en moins de $4$ phases ? Et si $V_2$ et $V_4$ doivent passer 2 fois par cycle ?</p>
          <ul>
            <li><strong>Cas initial :</strong> Non, $\chi(G) = 4$.<br>
              <em>Borne inf :</em> $\{V_2, V_4, V_6, V_8\}$ forme une clique $K_4$ (conflits de croisements / même destination), donc $\chi(G) \ge \omega(G) \ge 4$.<br>
              <em>Borne sup :</em> les 4 phases données $\{V_1, V_2, V_3\}$, $\{V_4, V_5, V_9\}$, $\{V_6, V_7\}$, $\{V_8\}$ forment une $4$-coloration propre.</li>
            <li><strong>Avec duplication de $V_2$ et $V_4$ :</strong> on remplace $V_2$ par $V_{2a}, V_{2b}$ (reliés entre eux) et $V_4$ par $V_{4a}, V_{4b}$ (reliés entre eux). Alors $\{V_{2a}, V_{2b}, V_{4a}, V_{4b}, V_6, V_8\}$ est une clique $K_6 \implies \chi(G') \ge 6$. En ajoutant 2 phases pour $\{V_{2b}\}$ et $\{V_{4b}\}$, on obtient une $6$-coloration propre, donc $\chi(G') = 6$.</li>
          </ul>
        </div>
      `,
      labId: 'lab-4',
      exercises: [
        {
          id: 'm4-ex1',
          type: 'fields',
          title: 'Exercice 4.1 - Déterminer χ(G) sur les familles classiques',
          prompt: R`Donne directement le nombre chromatique $\chi(G)$ de chacun des graphes suivants :`,
          hint: R`Vérifie la parité de $n$ pour les cycles et les roues !`,
          fields: [
            { key: 'c7', label: 'Cycle C7', answer: '3' },
            { key: 'c8', label: 'Cycle C8', answer: '2' },
            { key: 'r7', label: 'Roue R7', answer: '4' },
            { key: 'r8', label: 'Roue R8', answer: '3' },
            { key: 'k5', label: 'Clique K5', answer: '5' },
            { key: 't10', label: 'Arbre à 10 sommets', answer: '2' }
          ],
          solution: R`$\chi(C_7)=3$, $\chi(C_8)=2$, $\chi(R_7)=4$, $\chi(R_8)=3$, $\chi(K_5)=5$, $\chi(\text{arbre})=2$.`
        },
        {
          id: 'm4-ex2',
          type: 'coloring',
          title: 'Exercice 4.2 - Construire une coloration propre optimale à la main',
          prompt: R`Graphe à $6$ sommets $\{1, 2, 3, 4, 5, 6\}$ d'arêtes : $1-2, 2-3, 3-1, 2-4, 3-4, 4-5, 5-6, 4-6$.<br>Attribue un numéro de couleur (<code>1, 2, 3...</code>) à chaque sommet pour obtenir une <strong>coloration propre optimale</strong> :`,
          hint: R`Le triangle $\{1,2,3\}$ impose au moins $3$ couleurs. Réutilise-les proprement pour $4, 5, 6$.`,
          nodes: ['1', '2', '3', '4', '5', '6'],
          edges: [['1','2'],['2','3'],['3','1'],['2','4'],['3','4'],['4','5'],['5','6'],['4','6']],
          chi: 3,
          solution: R`Triangle $\{1,2,3\} \implies \chi \ge 3$. Coloration optimale : $c(1)=1, c(2)=2, c(3)=3, c(4)=1, c(5)=2, c(6)=3$, donc $\chi(G) = 3$.`
        },
        {
          id: 'm4-ex3',
          type: 'fields',
          title: 'Exercice 4.3 - Duplication de sommets sur un carrefour (Exo 6 du CC)',
          prompt: R`Sur un carrefour, les voies $\{V_2, V_4, V_6, V_8\}$ sont toutes deux à deux en conflit (elles forment une clique $K_4$, et le graphe entier est $4$-coloriable).<br>
          1) Si l'on souhaite que <strong>$V_2$ et $V_4$</strong> passent chacune $2$ fois par cycle (duplication), quelle est la taille de la clique obtenue et le nombre minimal de phases ?<br>
          2) Et si l'on souhaitait que <strong>$V_2$ passe $3$ fois</strong> par cycle (et $V_4, V_6, V_8$ une seule fois) ?`,
          hint: R`Remplacer un sommet d'une clique par $p$ copies reliées entre elles augmente la taille de la clique de $+(p - 1)$ !`,
          fields: [
            { key: 'q1', label: 'Taille de clique / nb phases (V2 et V4 x2)', answer: '6' },
            { key: 'q2', label: 'Taille de clique / nb phases (V2 x3)', answer: '6' }
          ],
          solution: R`1) Dupliquer $V_2$ et $V_4$ transforme $K_4$ en $K_6$ ($\{V_{2a}, V_{2b}, V_{4a}, V_{4b}, V_6, V_8\}$), donc $6$ phases minimum. 2) Tripler $V_2$ transforme $K_4$ en $K_6$ ($\{V_{2a}, V_{2b}, V_{2c}, V_4, V_6, V_8\}$), soit également $6$ phases minimum.`
        }
      ]
    }
  ],

  modelisationCards: [
    {
      scenario: R`Aligner tous les dominos non doubles numérotés de $1$ à $n$ en une boucle fermée respectant la règle de contact.`,
      answer: 'Cycle eulérien dans le graphe complet $K_n$',
      sommets: R`Les $n$ chiffres $\{1, \dots, n\}$`,
      aretes: R`Chaque domino non double $[a|b]$ ($m = \frac{n(n-1)}{2}$)`,
      outil: R`Théorème d'Euler : $K_n$ est eulérien $\iff$ degré $n-1$ pair $\iff n$ impair`
    },
    {
      scenario: R`Peindre toutes les lignes d'un court de tennis en une seule fois en minimisant le nombre de déplacements de la machine sans peindre.`,
      answer: 'Chaîne / cycle eulérien (et ajout minimal d’arêtes)',
      sommets: 'Les coins et intersections de lignes du court',
      aretes: 'Les segments de lignes entre deux intersections consécutives',
      outil: R`Compter les $k$ sommets de degré impair : $(k-2)/2$ déplacements sans peindre (ou $k/2$ pour un cycle)`
    },
    {
      scenario: R`Relier 5 lieux d'un domaine skiable (Belvédère, Chalet, Plateau, Ruisseau, Village) au coût minimum en choisissant entre chemin, télécabine et téléphérique.`,
      answer: 'Arbre couvrant de poids minimum (MST) multi-modes',
      sommets: R`Les $5$ lieux $\{B, C, P, R, V\}$`,
      aretes: 'Toutes les paires de lieux, pondérées par le coût minimum parmi les modes disponibles',
      outil: R`Algorithme de Kruskal ($n - 1 = 4$ arêtes + tableau de trace)`
    },
    {
      scenario: R`Régler les feux tricolores de 9 voies à un carrefour en un nombre minimum de phases, puis faire passer deux voies très fréquentées 2 fois par cycle.`,
      answer: R`Coloration $\chi(G)$ + duplication de sommets`,
      sommets: R`Les $9$ voies (puis duplication $V_{2a}, V_{2b}$ et $V_{4a}, V_{4b}$)`,
      aretes: 'Conflit si deux voies se croisent ou ont la même destination (plus arête entre copies)',
      outil: R`Borne inf par clique ($K_4 \to K_6$) + cycle de phases explicite`
    },
    {
      scenario: R`Ranger 8 lots de produits chimiques incompatibles dans le nombre minimum de containers (indice : pas de clique $K_4$).`,
      answer: R`Coloration $\chi(G)$ avec borne inf par roue $R_5$`,
      sommets: R`Les $8$ lots de produits chimiques`,
      aretes: 'Incompatibilité entre deux lots',
      outil: R`Exhiber la roue impaire $R_5 \subseteq G$ ($\chi \ge 4$) + 4-coloration propre explicite`
    },
    {
      scenario: R`Traduire un document de l'anglais vers 8 autres langues au coût total minimum (tarifs symétriques).`,
      answer: 'Arbre couvrant de poids minimum (MST)',
      sommets: R`Les $9$ langues`,
      aretes: 'Toutes les paires pondérées par le tarif de traduction',
      outil: R`Kruskal ($8$ arêtes), puis enraciner l'arbre en « anglais »`
    }
  ],

  ccBlanc: [
    {
      id: 'ex1',
      title: 'Exercice 1 - Réseau de rues, parcours eulérien et dominos (5 pts)',
      prompt: R`
        <p><strong>Partie A — Plan d'une ville.</strong> Une ville est composée de $21$ rues, toutes de longueur $1$, représentées par les arêtes du graphe connexe $G_1$ ci-dessous ($12$ carrefours) :</p>
        <svg class="svg-stage" viewBox="0 0 360 190" height="185" style="margin:10px 0">
          <!-- Grille 4x3 -->
          <line x1="60" y1="35" x2="300" y2="35" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="60" y1="95" x2="300" y2="95" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="60" y1="155" x2="300" y2="155" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="60" y1="35" x2="60" y2="155" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="140" y1="35" x2="140" y2="155" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="220" y1="35" x2="220" y2="155" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="300" y1="35" x2="300" y2="155" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <!-- 4 diagonales d'angle -->
          <line x1="60" y1="35" x2="140" y2="95" stroke="var(--accent)" stroke-width="1.8"/>
          <line x1="300" y1="35" x2="220" y2="95" stroke="var(--accent)" stroke-width="1.8"/>
          <line x1="60" y1="155" x2="140" y2="95" stroke="var(--accent)" stroke-width="1.8"/>
          <line x1="300" y1="155" x2="220" y2="95" stroke="var(--accent)" stroke-width="1.8"/>
          <!-- 12 sommets -->
          <circle cx="60" cy="35" r="5" fill="var(--ink)"/><circle cx="140" cy="35" r="5" fill="var(--ink)"/><circle cx="220" cy="35" r="5" fill="var(--ink)"/><circle cx="300" cy="35" r="5" fill="var(--ink)"/>
          <circle cx="60" cy="95" r="5" fill="var(--ink)"/><circle cx="140" cy="95" r="5" fill="var(--ink)"/><circle cx="220" cy="95" r="5" fill="var(--ink)"/><circle cx="300" cy="95" r="5" fill="var(--ink)"/>
          <circle cx="60" cy="155" r="5" fill="var(--ink)"/><circle cx="140" cy="155" r="5" fill="var(--ink)"/><circle cx="220" cy="155" r="5" fill="var(--ink)"/><circle cx="300" cy="155" r="5" fill="var(--ink)"/>
        </svg>
        <p><strong>1.</strong> Le graphe $G_1$ est-il eulérien (possède-t-il un cycle eulérien) ? Sinon, combien d'arêtes au minimum faut-il ajouter pour le rendre eulérien ? Justifier en donnant le degré de chaque type de sommet.</p>
        <p><strong>2.</strong> Si l'on souhaite seulement parcourir toutes les rues sans forcément revenir au point de départ (comme une machine à peindre un court de tennis), combien d'arêtes au minimum faut-il ajouter ?</p>
        <p><strong>Partie B — Dominos généralisés.</strong></p>
        <p><strong>3.</strong> On prend tous les dominos <strong>non doubles</strong> numérotés de $1$ à $n$ ($n \ge 2$). Modéliser et démontrer la condition nécessaire et suffisante sur $n$ pour les arranger en une boucle fermée. Cette condition change-t-elle si l'on inclut aussi les $n$ dominos doubles $[i|i]$ ? Justifier.</p>
      `,
      points: 5,
      solution: R`
        <p><strong>1. Cycle eulérien sur $G_1$ (2 pts) :</strong></p>
        <ul>
          <li>Les $4$ coins ont degré $2 + 1 = 3$ (impair).</li>
          <li>Les $6$ autres sommets du bord (haut, bas, gauche, droite) ont degré $3$ (impair).</li>
          <li>Les $2$ sommets intérieurs ont degré $4 + 2 = 6$ (pair).</li>
          <li>Vérification : $\sum d(v) = 10 \times 3 + 2 \times 6 = 42 = 2 \times 21$ ✓.</li>
        </ul>
        <p>$G_1$ possède <strong>$10$ sommets de degré impair</strong> : par le théorème d'Euler, il n'est <strong>pas eulérien</strong>. Chaque arête ajoutée relie au plus $2$ sommets impairs (rendant leurs degrés pairs) : il faut donc ajouter au minimum $10 / 2 = \mathbf{5}$ arêtes.</p>
        <p><strong>2. Parcours ouvert (1 pt) :</strong> Pour obtenir une chaîne eulérienne, il faut ramener le nombre de sommets impairs de $10$ à $2$ (les deux extrémités), soit $(10 - 2) / 2 = \mathbf{4}$ arêtes (déplacements à vide).</p>
        <p><strong>3. Dominos sur $\{1,\dots,n\}$ (2 pts) :</strong> Modèle : sommets $= \{1,\dots,n\}$, arêtes = dominos non doubles $\implies$ graphe complet $K_n$ (connexe, degrés tous égaux à $n - 1$). $K_n$ est eulérien $\iff n - 1$ pair $\iff$ <strong>$n$ impair</strong>.<br>
        Si l'on ajoute les $n$ dominos doubles $[i|i]$, cela revient à ajouter une <strong>boucle</strong> sur chaque sommet, ce qui augmente chaque degré de $+2$ (la parité ne change pas !). La condition reste donc inchangée : <strong>$n$ impair</strong> (on insère chaque double dès qu'on passe sur le chiffre correspondant).</p>
      `
    },
    {
      id: 'ex2',
      title: 'Exercice 2 - Algorithme de Kruskal et unicité du MST (4 pts)',
      prompt: R`
        <p>On considère le graphe pondéré $G_2$ à $7$ sommets $\{a, b, c, d, e, f, g\}$ représenté ci-dessous :</p>
        <svg class="svg-stage" viewBox="0 0 460 220" height="215" style="margin:10px 0">
          <!-- Arêtes -->
          <line x1="55" y1="40" x2="295" y2="40" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="55" y1="40" x2="125" y2="110" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="55" y1="40" x2="55" y2="180" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="125" y1="110" x2="225" y2="110" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="125" y1="110" x2="55" y2="180" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="225" y1="110" x2="295" y2="40" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="225" y1="110" x2="295" y2="180" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="295" y1="40" x2="295" y2="180" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="55" y1="180" x2="295" y2="180" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="295" y1="40" x2="405" y2="110" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="225" y1="110" x2="405" y2="110" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="295" y1="180" x2="405" y2="110" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <!-- Poids -->
          <rect x="163" y="25" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="174" y="37" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">6</text>
          <rect x="85" y="65" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="96" y="77" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">4</text>
          <rect x="36" y="102" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="47" y="114" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">7</text>
          <rect x="164" y="95" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="175" y="107" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">3</text>
          <rect x="85" y="138" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="96" y="150" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">9</text>
          <rect x="242" y="62" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="253" y="74" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">1</text>
          <rect x="242" y="138" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="253" y="150" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">2</text>
          <rect x="284" y="128" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="295" y="140" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">5</text>
          <rect x="163" y="172" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="174" y="184" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">8</text>
          <rect x="348" y="58" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="359" y="70" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">8</text>
          <rect x="330" y="95" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="341" y="107" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">5</text>
          <rect x="348" y="142" width="22" height="16" rx="2" fill="var(--svg-label-bg)" stroke="var(--border)"/><text x="359" y="154" font-size="10.5" font-weight="600" text-anchor="middle" fill="var(--svg-text)">5</text>
          <!-- Sommets -->
          <circle cx="55" cy="40" r="14" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="55" y="44" font-size="12" font-weight="600" font-style="italic" text-anchor="middle" fill="var(--svg-text)">a</text>
          <circle cx="295" cy="40" r="14" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="295" y="44" font-size="12" font-weight="600" font-style="italic" text-anchor="middle" fill="var(--svg-text)">b</text>
          <circle cx="125" cy="110" r="14" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="125" y="114" font-size="12" font-weight="600" font-style="italic" text-anchor="middle" fill="var(--svg-text)">c</text>
          <circle cx="225" cy="110" r="14" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="225" y="114" font-size="12" font-weight="600" font-style="italic" text-anchor="middle" fill="var(--svg-text)">d</text>
          <circle cx="55" cy="180" r="14" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="55" y="184" font-size="12" font-weight="600" font-style="italic" text-anchor="middle" fill="var(--svg-text)">e</text>
          <circle cx="295" cy="180" r="14" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="295" y="184" font-size="12" font-weight="600" font-style="italic" text-anchor="middle" fill="var(--svg-text)">f</text>
          <circle cx="405" cy="110" r="14" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="405" y="114" font-size="12" font-weight="600" font-style="italic" text-anchor="middle" fill="var(--svg-text)">g</text>
        </svg>
        <p><strong>1.</strong> Appliquer l'algorithme de <strong>Kruskal</strong> sur $G_2$ en donnant la trace complète (Arête | Poids | Cycle détecté ? | Arête prise ?) et le poids total minimum.</p>
        <p><strong>2.</strong> L'arbre couvrant de poids minimum obtenu est-il <strong>unique</strong> ? Justifier précisément en exhibant un autre MST s'il existe.</p>
      `,
      points: 4,
      solution: R`
        <p><strong>1. Trace de Kruskal (3 pts) :</strong> $n = 7 \implies$ arrêt à $n - 1 = 6$ arêtes.</p>
        <table class="math-table">
          <thead><tr><th>Arête</th><th>Poids</th><th>Cycle détecté ?</th><th>Prise ?</th></tr></thead>
          <tbody>
            <tr><td>$bd$</td><td>$1$</td><td>Non</td><td>Oui (1)</td></tr>
            <tr><td>$df$</td><td>$2$</td><td>Non</td><td>Oui (2)</td></tr>
            <tr><td>$cd$</td><td>$3$</td><td>Non</td><td>Oui (3)</td></tr>
            <tr><td>$ac$</td><td>$4$</td><td>Non</td><td>Oui (4)</td></tr>
            <tr><td>$bf$</td><td>$5$</td><td>Oui ($b-d-f-b$)</td><td>Non</td></tr>
            <tr><td>$dg$</td><td>$5$</td><td>Non</td><td>Oui (5)</td></tr>
            <tr><td>$fg$</td><td>$5$</td><td>Oui ($d-f-g-d$)</td><td>Non</td></tr>
            <tr><td>$ab$</td><td>$6$</td><td>Oui ($a-c-d-b-a$)</td><td>Non</td></tr>
            <tr><td>$ae$</td><td>$7$</td><td>Non (6e arête : arrêt)</td><td>Oui (6)</td></tr>
          </tbody>
        </table>
        <p><strong>Poids total minimum :</strong> $1 + 2 + 3 + 4 + 5 + 7 = \mathbf{22}$.</p>
        <p><strong>2. Unicité (1 pt) :</strong> <strong>Non.</strong> À poids $5$, on pouvait choisir $fg$ à la place de $dg$ (aucune des deux ne créait de cycle avant le choix). L'arbre $\{bd, df, cd, ac, fg, ae\}$ est un second MST distinct de même poids total $22$.</p>
      `
    },
    {
      id: 'ex3',
      title: 'Exercice 3 - Modélisation MST : Mobilité sur le domaine skiable (5 pts)',
      prompt: R`
        <p>Un domaine skiable comporte $5$ lieux : Belvédère ($B$), Chalet ($C$), Plateau ($P$), Ruisseau ($R$) et Village ($V$). On souhaite que les visiteurs puissent circuler partout au coût total minimum en choisissant parmi $3$ modes (coûts en M€) :</p>
        <ul>
          <li><strong>Chemin :</strong> uniquement possible entre $P$ et $B$, coût $= 1{,}5$ M€.</li>
          <li><strong>Téléphérique :</strong> toujours possible entre n'importe quelle paire de lieux, coût constant $= 5$ M€.</li>
          <li><strong>Télécabine :</strong> coûts donnés par la matrice symétrique ci-dessous :</li>
        </ul>
        <table class="math-table" style="max-width:420px">
          <thead><tr><th>M€</th><th>$B$</th><th>$C$</th><th>$P$</th><th>$R$</th><th>$V$</th></tr></thead>
          <tbody>
            <tr><td><strong>$B$</strong></td><td>$0$</td><td>$1$</td><td>$2$</td><td>$6$</td><td>$7$</td></tr>
            <tr><td><strong>$C$</strong></td><td>$1$</td><td>$0$</td><td>$4$</td><td>$10$</td><td>$8$</td></tr>
            <tr><td><strong>$P$</strong></td><td>$2$</td><td>$4$</td><td>$0$</td><td>$7{,}5$</td><td>$6$</td></tr>
            <tr><td><strong>$R$</strong></td><td>$6$</td><td>$10$</td><td>$7{,}5$</td><td>$0$</td><td>$1$</td></tr>
            <tr><td><strong>$V$</strong></td><td>$7$</td><td>$8$</td><td>$6$</td><td>$1$</td><td>$0$</td></tr>
          </tbody>
        </table>
        <p><strong>1.</strong> Quel mode vaut-il mieux choisir entre $P$ et $B$ ? Entre $P$ et $C$ ? Entre $P$ et $R$ ? Justifier.</p>
        <p><strong>2.</strong> Modéliser rigoureusement en un problème de graphe (sommets, arêtes, poids, nom du problème).</p>
        <p><strong>3.</strong> Appliquer Kruskal (trace complète), lister les $4$ constructions retenues et le coût total minimum. Combien existe-t-il de solutions optimales différentes ?</p>
      `,
      points: 5,
      solution: R`
        <p><strong>1. Comparaison des modes (1 pt) :</strong> $P-B$ : $\min(1{,}5,\, 2,\, 5) = 1{,}5$ (chemin) ; $P-C$ : $\min(4,\, 5) = 4$ (télécabine) ; $P-R$ : $\min(7{,}5,\, 5) = 5$ (téléphérique).</p>
        <p><strong>2. Modélisation (1,5 pt) :</strong> graphe complet pondéré sur $V = \{B, C, P, R, V\}$ où $w(uv)$ est le <strong>minimum</strong> des coûts disponibles entre $u$ et $v$ : $BC:1$, $RV:1$, $BP:1{,}5$, $CP:4$, et $5$ (téléphérique) sur les $6$ paires reliant $\{B,C,P\}$ à $\{R,V\}$. Problème : <strong>MST</strong> (connexité au coût minimal).</p>
        <p><strong>3. Trace de Kruskal et dénombrement (2,5 pts) :</strong> $n = 5 \implies 4$ arêtes. (1) $BC$ ($1$, télécabine) : prise ; (2) $RV$ ($1$, télécabine) : prise ; (3) $BP$ ($1{,}5$, chemin) : prise ; (4) $CP$ ($4$, télécabine) : refusée (cycle $C-B-P$) ; (5) $BR$ ($5$, téléphérique) : prise (4e arête : arrêt).<br>
        <strong>Coût total minimum :</strong> $1 + 1 + 1{,}5 + 5 = \mathbf{8{,}5\text{ M€}}$.<br>
        <strong>Nombre de solutions optimales :</strong> pour relier $\{B,C,P\}$ ($3$ lieux) à $\{R,V\}$ ($2$ lieux), chacune des $3 \times 2 = \mathbf{6}$ liaisons par téléphérique à $5$ M€ ($BR, BV, CR, CV, PR, PV$) convient $\implies \mathbf{6}$ MST optimaux distincts !</p>
      `
    },
    {
      id: 'ex4',
      title: 'Exercice 4 - Coloration avancée : roue cachée et duplication (6 pts)',
      prompt: R`
        <p><strong>Partie A — Stockage sans clique $K_4$.</strong> On considère le graphe de conflits $G_4$ ci-dessous ($8$ produits chimiques $\{1, \dots, 8\}$, une arête = incompatibilité) :</p>
        <svg class="svg-stage" viewBox="0 0 420 265" height="255" style="margin:10px 0">
          <!-- Arêtes -->
          <line x1="175" y1="35" x2="275" y2="95" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="275" y1="95" x2="245" y2="215" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="245" y1="215" x2="105" y2="215" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="105" y1="215" x2="75" y2="95" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="75" y1="95" x2="175" y2="35" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="175" y1="135" x2="175" y2="35" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="175" y1="135" x2="275" y2="95" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="175" y1="135" x2="245" y2="215" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="175" y1="135" x2="105" y2="215" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="175" y1="135" x2="75" y2="95" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <!-- Sommets 3 et 4 -->
          <line x1="355" y1="150" x2="275" y2="95" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="355" y1="150" x2="245" y2="215" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="355" y1="150" x2="340" y2="235" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="340" y1="235" x2="245" y2="215" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <line x1="340" y1="235" x2="105" y2="215" stroke="var(--svg-edge)" stroke-width="1.8"/>
          <!-- Sommets -->
          <circle cx="175" cy="35" r="15" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="175" y="39" font-size="12" font-weight="600" text-anchor="middle" fill="var(--svg-text)">1</text>
          <circle cx="275" cy="95" r="15" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="275" y="99" font-size="12" font-weight="600" text-anchor="middle" fill="var(--svg-text)">2</text>
          <circle cx="355" cy="150" r="15" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="355" y="154" font-size="12" font-weight="600" text-anchor="middle" fill="var(--svg-text)">3</text>
          <circle cx="340" cy="235" r="15" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="340" y="239" font-size="12" font-weight="600" text-anchor="middle" fill="var(--svg-text)">4</text>
          <circle cx="175" cy="135" r="15" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="175" y="139" font-size="12" font-weight="600" text-anchor="middle" fill="var(--svg-text)">5</text>
          <circle cx="75" cy="95" r="15" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="75" y="99" font-size="12" font-weight="600" text-anchor="middle" fill="var(--svg-text)">6</text>
          <circle cx="245" cy="215" r="15" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="245" y="219" font-size="12" font-weight="600" text-anchor="middle" fill="var(--svg-text)">7</text>
          <circle cx="105" cy="215" r="15" fill="var(--svg-node-fill)" stroke="var(--accent)" stroke-width="1.8"/><text x="105" y="219" font-size="12" font-weight="600" text-anchor="middle" fill="var(--svg-text)">8</text>
        </svg>
        <p><strong>1.</strong> Expliquer pourquoi le graphe $G_4$ ne contient <strong>aucune clique $K_4$</strong> ($\omega(G_4) = 3$).</p>
        <p><strong>2.</strong> Démontrer rigoureusement que $\chi(G_4) = 4$ (borne inférieure en exhibant un sous-graphe remarquable + borne supérieure par coloration explicite).</p>
        <p><strong>Partie B — Carrefour avec duplication de sommets (Exo 6).</strong></p>
        <p><strong>3.</strong> Sur un carrefour de $9$ voies $\{V_1, \dots, V_9\}$, on sait que $\{V_2, V_4, V_6, V_8\}$ forme une clique $K_4$ et que le cycle à $4$ phases $\{V_1,V_2,V_3\}$, $\{V_4,V_5,V_9\}$, $\{V_6,V_7\}$, $\{V_8\}$ est valide. On impose désormais que $V_2$ et $V_4$ passent au vert <strong>deux fois par cycle</strong>. Expliquer comment modifier le graphe, prouver le nouveau nombre minimal de phases et donner un cycle optimal.</p>
      `,
      points: 6,
      solution: R`
        <p><strong>1. Absence de $K_4$ (1 pt) :</strong> Le voisinage de $5$ est $N(5) = \{1,2,6,7,8\}$, qui induit un cycle $C_5$ (aucun triangle dans $N(5)$, donc aucun $K_4$ contenant $5$). Pour $3$, $N(3) = \{2,4,7\}$ et $2-4 \notin E$. Pour $4$, $N(4) = \{3,7,8\}$ et $3-8 \notin E$. Donc $\omega(G_4) = 3$.</p>
        <p><strong>2. Preuve de $\chi(G_4) = 4$ (2,5 pts) :</strong><br>
        <em>Borne inf :</em> Le sommet $5$ est adjacent aux $5$ sommets du cycle impair $C_5 = (1-2-7-8-6-1)$, formant la <strong>roue impaire $R_5$</strong> en sous-graphe. Comme $\chi(C_5) = 3$ et $5$ touche tous ses sommets, $\chi(G_4) \ge \chi(R_5) = 4$.<br>
        <em>Borne sup :</em> Coloration propre explicite en $4$ couleurs : $C_1 = \{1, 3, 8\}$, $C_2 = \{2, 4\}$, $C_3 = \{5\}$, $C_4 = \{6, 7\}$ (aucune arête interne à une classe). Donc $\chi(G_4) = \mathbf{4}$.</p>
        <p><strong>3. Duplication de $V_2$ et $V_4$ (2,5 pts) :</strong> On remplace $V_2$ par $V_{2a}, V_{2b}$ (reliés entre eux + mêmes voisins que $V_2$) et $V_4$ par $V_{4a}, V_{4b}$ de même. Alors $\{V_{2a}, V_{2b}, V_{4a}, V_{4b}, V_6, V_8\}$ forme une <strong>clique $K_6$</strong> dans $G'$, donc $\chi(G') \ge 6$. Cycle optimal à $6$ phases : (1) $\{V_1, V_{2a}, V_3\}$, (2) $\{V_{4a}, V_5, V_9\}$, (3) $\{V_6, V_7\}$, (4) $\{V_8\}$, (5) $\{V_{2b}\}$, (6) $\{V_{4b}\}$. Donc $\chi(G') = \mathbf{6}$.</p>
      `
    }
  ]
};
