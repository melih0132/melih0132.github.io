import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  Group,
  HemisphereLight,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  NormalBlending,
  OrthographicCamera,
  PlaneGeometry,
  Points,
  Raycaster,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

export interface Arch3DNode {
  id?: string;
  title: string;
  eyebrow?: string;
  layer?: string;
  col: number; // 0 = client/input, 1 = core, 2 = data/infra
  isCore?: boolean;
  ref?: unknown;
}

export interface Arch3DEdge {
  from: number;
  to: number;
  label?: string;
}

export interface Arch3DPalette {
  accent?: string;
  gold?: string;
  cream?: string;
}

export interface Arch3DOptions {
  nodes: Arch3DNode[];
  edges: Arch3DEdge[];
  palette?: Arch3DPalette;
  onHover?: (node: Arch3DNode | null) => void;
  onSelect?: (node: Arch3DNode) => void;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

const FLOOR_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FLOOR_FRAG = /* glsl */ `
  uniform vec3 uGold;
  uniform vec3 uAccent;
  uniform vec2 uRippleCenter;
  uniform float uRippleTime;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float radial = 1.0 - smoothstep(0.42, 0.98, length(p * vec2(0.86, 1.08)));
    if (radial < 0.01) discard;

    // Fine blueprint cell grid + major architectural divisions
    vec2 subUv = vUv * vec2(36.0, 22.0);
    vec2 subD = abs(fract(subUv - 0.5) - 0.5) / max(vec2(0.0001), fwidth(subUv));
    float subGrid = 1.0 - smoothstep(0.0, 1.15, min(subD.x, subD.y));

    vec2 majUv = vUv * vec2(9.0, 5.5);
    vec2 majD = abs(fract(majUv - 0.5) - 0.5) / max(vec2(0.0001), fwidth(majUv));
    float majGrid = 1.0 - smoothstep(0.0, 1.3, min(majD.x, majD.y));

    // Subtle column zone dividers separating Client | Core | Data
    float zoneL = 1.0 - smoothstep(0.0, 0.0045, abs(p.x + 0.30));
    float zoneR = 1.0 - smoothstep(0.0, 0.0045, abs(p.x - 0.30));
    float zones = max(zoneL, zoneR);

    // Expanding koi-pond ripple ring when clicking/focusing a node
    float rippleRing = 0.0;
    if (uRippleTime >= 0.0 && uRippleTime < 1.6) {
      vec2 aspectDiff = (vUv - uRippleCenter) * vec2(1.61, 1.0);
      float dist = length(aspectDiff);
      float waveR = uRippleTime * 0.72;
      float ring1 = exp(-pow((dist - waveR) * 24.0, 2.0));
      float ring2 = exp(-pow((dist - max(0.0, waveR - 0.14)) * 32.0, 2.0)) * 0.55;
      float fade = (1.0 - smoothstep(0.15, 1.55, uRippleTime));
      rippleRing = (ring1 + ring2) * fade * (0.45 + 0.55 * max(subGrid, majGrid));
    }

    vec3 col = mix(uGold, uAccent, clamp(zones * 0.55 + rippleRing * 0.85, 0.0, 1.0));
    float alpha = (subGrid * 0.14 + majGrid * 0.26 + zones * 0.28 + rippleRing * 0.65) * radial;
    if (alpha < 0.008) discard;

    gl_FragColor = vec4(col, alpha);
  }
`;

const SHADOW_FRAG = /* glsl */ `
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float d = length(p);
    float a = (1.0 - smoothstep(0.18, 0.96, d)) * uOpacity;
    if (a < 0.004) discard;
    gl_FragColor = vec4(0.08, 0.09, 0.11, a);
  }
`;

const PACKET_VERT = /* glsl */ `
  attribute float aAlpha;
  attribute float aHot;
  varying float vAlpha;
  varying float vHot;
  void main() {
    vAlpha = aAlpha;
    vHot = aHot;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    float baseSize = mix(64.0, 96.0, aHot);
    gl_PointSize = clamp(baseSize / max(1.0, -mvPos.z), 4.2, 9.5);
  }
`;

const PACKET_FRAG = /* glsl */ `
  uniform vec3 uGold;
  uniform vec3 uAccent;
  uniform vec3 uCream;
  varying float vAlpha;
  varying float vHot;
  void main() {
    if (vAlpha < 0.02) discard;
    vec2 p = abs(gl_PointCoord - 0.5);
    float d = max(p.x, p.y);
    if (d > 0.44) discard;
    vec3 col = mix(uGold, uAccent, vHot);
    float border = smoothstep(0.32, 0.44, d);
    col = mix(col, uCream, border * 0.35);
    gl_FragColor = vec4(col, vAlpha);
  }
`;

interface NodeRig {
  group: Group;
  hitMesh: Mesh;
  wires: LineSegments[];
  accentWires: LineSegments[];
  footprint: LineSegments;
  shadowMesh: Mesh;
  shadowMat: ShaderMaterial;
  pillars: LineSegments;
  coreSpin?: Mesh;
  bw: number;
  bh: number;
  bd: number;
  flatPos: Vector3;
  explodedPos: Vector3;
  currentPos: Vector3;
  lift: number;
  targetLift: number;
  tracePulse: number;
  topOffset: number;
  isCore: boolean;
}

interface TraceWave {
  conduitIdx: number;
  reverse: boolean;
  startTime: number;
  duration: number;
  targetNode: number;
  pulsed: boolean;
}

interface Conduit {
  from: number;
  to: number;
  points: Vector3[];
  line: Line;
  ports: Points;
  label?: string;
  mid: Vector3;
}

const PACKETS_PER_CONDUIT = 3;

export class ArchDiagram3D {
  private container: HTMLElement;
  private labelLayer: HTMLDivElement;
  private renderer: WebGLRenderer;
  private scene: Scene;
  private camera: OrthographicCamera;
  private root: Group;
  private raycaster = new Raycaster();
  private ndc = new Vector2();

  private nodes: Arch3DNode[];
  private positions: Vector3[] = [];
  private rigs: NodeRig[] = [];
  private hitMeshes: Mesh[] = [];
  private conduits: Conduit[] = [];
  private nodeLabels: HTMLButtonElement[] = [];
  private flowLabels: HTMLSpanElement[] = [];

  private floorMat: ShaderMaterial;
  private strataDecks: Array<{ mesh: Mesh; frame: LineSegments; baseY: number }> = [];
  private packetPositions: Float32Array;
  private packetAlphas: Float32Array;
  private packetHots: Float32Array;
  private packetGeom: BufferGeometry;
  private packetMat: ShaderMaterial;
  private packetCount: number;

  private cAccent: Color;
  private cGold: Color;
  private cCream: Color;
  private cDim = new Color("#a8a296");

  private hoveredIdx = -1;
  private focusedIdx = -1;
  private exploded = false;
  private explodeMix = 0;
  private rippleStart = -10;
  private traceWaves: TraceWave[] = [];
  private dragging = false;
  private movedDist = 0;
  private lastX = 0;
  private lastY = 0;
  private readonly defaultYaw = Math.PI / 4;
  private readonly defaultPitch = Math.atan(1 / Math.SQRT2);
  private defaultRadius = 11.4;
  private yaw = Math.PI / 4;
  private pitch = Math.atan(1 / Math.SQRT2);
  private targetYaw = Math.PI / 4;
  private targetPitch = Math.atan(1 / Math.SQRT2);
  private radius = 11.4;
  private targetRadius = 11.4;
  private zoomOffset = 0;
  private lookTarget = new Vector3(0, 0.52, 0);
  private targetLook = new Vector3(0, 0.52, 0);
  private externalPaused = false;

  private raf = 0;
  private lastTime = 0;
  private elapsed = 0;
  private visible = true;
  private pageVisible = true;
  private disposed = false;
  private reducedMotion: MediaQueryList;
  private resizeObserver: ResizeObserver;
  private intersectionObserver: IntersectionObserver;

  private onHover?: Arch3DOptions["onHover"];
  private onSelect?: Arch3DOptions["onSelect"];
  private tmpProj = new Vector3();

  constructor(container: HTMLElement, options: Arch3DOptions) {
    this.container = container;
    this.nodes = options.nodes;
    this.onHover = options.onHover;
    this.onSelect = options.onSelect;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.pageVisible = document.visibilityState !== "hidden";

    const pal = options.palette || {};
    this.cAccent = new Color(pal.accent || "#dc382a");
    this.cGold = new Color(pal.gold || "#d4a84b");
    this.cCream = new Color(pal.cream || "#f0ece4");

    this.scene = new Scene();
    this.camera = new OrthographicCamera(-8, 8, 8, -8, 0.1, 80);
    this.renderer = new WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.domElement.className = "arch-3d__canvas";
    this.renderer.domElement.setAttribute("aria-hidden", "true");
    container.appendChild(this.renderer.domElement);

    this.labelLayer = document.createElement("div");
    this.labelLayer.className = "arch-3d__labels";
    container.appendChild(this.labelLayer);

    this.root = new Group();
    this.scene.add(this.root);

    // Architectural studio lighting for sculpted Washi paper-craft maquette shading
    const hemi = new HemisphereLight(0xfffdf8, 0xbab1a2, 1.35);
    this.scene.add(hemi);
    const keyLight = new DirectionalLight(0xfff8ee, 1.15);
    keyLight.position.set(6.5, 11.5, 7.5);
    this.scene.add(keyLight);
    const rimLight = new DirectionalLight(0xd4e4f7, 0.48);
    rimLight.position.set(-7.5, 5.0, -6.5);
    this.scene.add(rimLight);

    // 1. Custom GLSL blueprint floor grid with smooth radial fade
    const floorGeom = new PlaneGeometry(14.5, 9.0, 1, 1);
    floorGeom.rotateX(-Math.PI / 2);
    this.floorMat = new ShaderMaterial({
      vertexShader: FLOOR_VERT,
      fragmentShader: FLOOR_FRAG,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
      uniforms: {
        uGold: { value: this.cGold.clone() },
        uAccent: { value: this.cAccent.clone() },
        uRippleCenter: { value: new Vector2(0.5, 0.5) },
        uRippleTime: { value: -1.0 },
      },
    });
    const floor = new Mesh(floorGeom, this.floorMat);
    floor.position.y = -0.02;
    this.root.add(floor);

    // 1b. Translucent 3D architectural elevation decks (visible in Exploded 3D Layers mode)
    const deckLevels = [
      { y: 2.02, color: new Color("#3879bd") },
      { y: 0.92, color: this.cAccent.clone() },
      { y: 0.04, color: this.cGold.clone() },
    ];
    deckLevels.forEach((lvl) => {
      const dg = new PlaneGeometry(6.8, 4.4);
      dg.rotateX(-Math.PI / 2);
      const dm = new MeshStandardMaterial({
        color: lvl.color,
        roughness: 0.4,
        metalness: 0.05,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: DoubleSide,
      });
      const deckMesh = new Mesh(dg, dm);
      deckMesh.position.y = lvl.y;
      deckMesh.visible = false;

      const fg = new EdgesGeometry(new BoxGeometry(6.8, 0.01, 4.4));
      const fm = new LineBasicMaterial({
        color: lvl.color,
        transparent: true,
        opacity: 0,
      });
      const deckFrame = new LineSegments(fg, fm);
      deckFrame.position.y = lvl.y;
      deckFrame.visible = false;

      this.root.add(deckMesh, deckFrame);
      this.strataDecks.push({ mesh: deckMesh, frame: deckFrame, baseY: lvl.y });
    });

    // 2. Place modules by architectural role, not by a forced 3-column template.
    const roleOf = (node: Arch3DNode) => {
      const text = `${node.eyebrow || ""} ${node.title}`.toLowerCase();
      if (/raspberry|z-wave|iot edge|edge node/.test(text)) return "edge";
      if (/openai|machine learning|\bml\b|pipeline|scikit/.test(text)) return "service";
      if (node.isCore || node.col === 1) return "core";
      if (/postgres|mysql|storage|database|timescale|doctrine/.test(text) || node.col === 2) return "store";
      return "client";
    };
    const roleAnchor: Record<string, Vector3> = {
      client: new Vector3(-4.15, 0.42, -2.15),
      edge: new Vector3(-3.85, 0.32, 2.35),
      core: new Vector3(0, 0.82, 0),
      store: new Vector3(4.05, 0.4, -2.05),
      service: new Vector3(4.15, 0.36, 2.25),
    };
    const roleCount: Record<string, number> = {};
    const roleSeen: Record<string, number> = {};
    this.nodes.forEach((node) => {
      const role = roleOf(node);
      roleCount[role] = (roleCount[role] || 0) + 1;
    });
    this.positions = new Array(this.nodes.length);
    this.nodes.forEach((node, idx) => {
      const role = roleOf(node);
      const seen = roleSeen[role] || 0;
      roleSeen[role] = seen + 1;
      const anchor = roleAnchor[role].clone();
      const count = roleCount[role] || 1;
      if (count > 1) anchor.z += (seen / (count - 1) - 0.5) * 2.4;
      this.positions[idx] = anchor;
    });

    // 3. Build sculpted architectural Washi paper-craft 3D modules per layer
    const washiPaper = new MeshStandardMaterial({
      color: new Color("#fcf9f3"),
      roughness: 0.72,
      metalness: 0.03,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const washiStrata = new MeshStandardMaterial({
      color: new Color("#f3ede1"),
      roughness: 0.68,
      metalness: 0.04,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const glassAccent = new MeshStandardMaterial({
      color: this.cAccent.clone(),
      roughness: 0.25,
      metalness: 0.12,
      transparent: true,
      opacity: 0.34,
    });
    const glassClient = new MeshStandardMaterial({
      color: new Color("#3879bd"),
      roughness: 0.22,
      metalness: 0.1,
      transparent: true,
      opacity: 0.22,
    });

    this.nodes.forEach((node, idx) => {
      const isCore = !!node.isCore || node.col === 1;
      const isData = node.col === 2;
      const pos = this.positions[idx];

      const bw = isCore ? 1.95 : 1.62;
      const bd = isCore ? 1.42 : 1.08;
      const bh = isCore ? 1.04 : isData ? 0.72 : 0.46;

      // Soft contact drop-shadow on floor beneath each module
      const shadowGeom = new PlaneGeometry(bw * 1.65, bd * 1.65);
      shadowGeom.rotateX(-Math.PI / 2);
      const shadowMat = new ShaderMaterial({
        vertexShader: FLOOR_VERT,
        fragmentShader: SHADOW_FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: { uOpacity: { value: isCore ? 0.22 : 0.16 } },
      });
      const shadowMesh = new Mesh(shadowGeom, shadowMat);
      shadowMesh.position.set(pos.x, -0.01, pos.z);
      this.root.add(shadowMesh);

      // Ground footprint plinth anchored on floor (stays on floor when module lifts on hover!)
      const footGeom = new EdgesGeometry(new BoxGeometry(bw * 1.08, 0.04, bd * 1.08));
      const footMat = new LineBasicMaterial({
        color: isCore ? this.cAccent.clone() : this.cGold.clone(),
        transparent: true,
        opacity: isCore ? 0.48 : 0.28,
      });
      const footprint = new LineSegments(footGeom, footMat);
      footprint.position.set(pos.x, 0.01, pos.z);
      this.root.add(footprint);

      // 4 hairline corner anchor pillars connecting floor plinth to module
      const hw = bw * 0.46;
      const hd = bd * 0.46;
      const pillarPts = [
        new Vector3(pos.x - hw, 0.02, pos.z - hd), new Vector3(pos.x - hw, pos.y - bh * 0.45, pos.z - hd),
        new Vector3(pos.x + hw, 0.02, pos.z - hd), new Vector3(pos.x + hw, pos.y - bh * 0.45, pos.z - hd),
        new Vector3(pos.x - hw, 0.02, pos.z + hd), new Vector3(pos.x - hw, pos.y - bh * 0.45, pos.z + hd),
        new Vector3(pos.x + hw, 0.02, pos.z + hd), new Vector3(pos.x + hw, pos.y - bh * 0.45, pos.z + hd),
      ];
      const pillars = new LineSegments(
        new BufferGeometry().setFromPoints(pillarPts),
        new LineBasicMaterial({ color: this.cGold.clone(), transparent: true, opacity: 0.24 }),
      );
      this.root.add(pillars);

      // Movable module group (lifts smoothly on hover)
      const group = new Group();
      group.position.copy(pos);
      this.root.add(group);

      const wires: LineSegments[] = [];
      const accentWires: LineSegments[] = [];
      let coreSpin: Mesh | undefined;

      const hitGeom = new BoxGeometry(bw, bh, bd);
      const hitMesh = new Mesh(hitGeom, isData ? washiStrata : washiPaper);
      hitMesh.userData.index = idx;
      if (isData) {
        // Make outer hitMesh invisible for Data so the 3 sculpted strata slabs show cleanly
        hitMesh.material = new MeshStandardMaterial({ transparent: true, opacity: 0, depthWrite: false });
      }
      group.add(hitMesh);
      this.hitMeshes.push(hitMesh);

      if (isCore) {
        // Core: sculpted architectural tower + luminous inner accent core + floating accent band
        const outerWire = new LineSegments(
          new EdgesGeometry(hitGeom),
          new LineBasicMaterial({ color: this.cGold.clone(), transparent: true, opacity: 0.92 }),
        );
        group.add(outerWire);
        wires.push(outerWire);

        const coreGeom = new BoxGeometry(bw * 0.52, bh * 0.44, bd * 0.52);
        coreSpin = new Mesh(coreGeom, glassAccent);
        coreSpin.position.y = bh * 0.5 + 0.24;
        group.add(coreSpin);

        const innerWire = new LineSegments(
          new EdgesGeometry(coreGeom),
          new LineBasicMaterial({ color: this.cAccent.clone(), transparent: true, opacity: 0.95 }),
        );
        coreSpin.add(innerWire);
        accentWires.push(innerWire);

        const band = new LineSegments(
          new EdgesGeometry(new BoxGeometry(bw * 1.05, 0.03, bd * 1.05)),
          new LineBasicMaterial({ color: this.cAccent.clone(), transparent: true, opacity: 0.72 }),
        );
        group.add(band);
        accentWires.push(band);
      } else if (isData) {
        // Data/Infra: 3 distinct sculpted architectural storage strata slabs
        const plateH = bh * 0.24;
        const plateGeom = new BoxGeometry(bw, plateH, bd);
        const offsets = [-bh * 0.34, 0, bh * 0.34];
        offsets.forEach((oy, si) => {
          const slab = new Mesh(plateGeom, si === 2 ? washiPaper : washiStrata);
          slab.position.y = oy;
          group.add(slab);
          const wire = new LineSegments(
            new EdgesGeometry(plateGeom),
            new LineBasicMaterial({ color: this.cGold.clone(), transparent: true, opacity: si === 2 ? 0.88 : 0.62 }),
          );
          wire.position.y = oy;
          group.add(wire);
          wires.push(wire);
        });
      } else {
        // Client: sculpted plinth + translucent water-glass top viewport slab
        const mainWire = new LineSegments(
          new EdgesGeometry(hitGeom),
          new LineBasicMaterial({ color: this.cGold.clone(), transparent: true, opacity: 0.85 }),
        );
        const screenGeom = new BoxGeometry(bw * 0.84, 0.06, bd * 0.78);
        const screenMesh = new Mesh(screenGeom, glassClient);
        screenMesh.position.y = bh * 0.5 + 0.04;
        const bezel = new LineSegments(
          new EdgesGeometry(screenGeom),
          new LineBasicMaterial({ color: this.cCream.clone(), transparent: true, opacity: 0.58 }),
        );
        bezel.position.y = bh * 0.5 + 0.04;
        group.add(mainWire, screenMesh, bezel);
        wires.push(mainWire, bezel);
      }

      const explodedY = node.col === 0 ? 2.45 : node.col === 1 ? 1.32 : 0.28;
      const explodedX = (node.col - 1) * 2.25;
      const explodedPos = new Vector3(explodedX, explodedY, pos.z * 0.85);

      this.rigs.push({
        group,
        hitMesh,
        wires,
        accentWires,
        footprint,
        shadowMesh,
        shadowMat,
        pillars,
        coreSpin,
        bw,
        bh,
        bd,
        flatPos: pos.clone(),
        explodedPos,
        currentPos: pos.clone(),
        lift: 0,
        targetLift: 0,
        tracePulse: 0,
        topOffset: isCore ? bh * 0.5 + 0.62 : bh * 0.5 + 0.24,
        isCore,
      });

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `arch-3d__node-label${isCore ? " is-core" : ""}`;
      if (node.eyebrow) {
        const eye = document.createElement("span");
        eye.className = "arch-3d__node-eyebrow";
        eye.textContent = node.eyebrow;
        btn.appendChild(eye);
      }
      const titleSpan = document.createElement("span");
      titleSpan.className = "arch-3d__node-title";
      titleSpan.textContent = node.title;
      btn.appendChild(titleSpan);

      btn.addEventListener("pointerenter", () => this.setHovered(idx));
      btn.addEventListener("pointerleave", () => {
        if (this.hoveredIdx === idx) this.setHovered(-1);
      });
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.focusedIdx === idx) {
          this.onSelect?.(node);
          return;
        }
        this.focusNode(idx);
      });
      this.labelLayer.appendChild(btn);
      this.nodeLabels.push(btn);
    });

    // 4. Stepped 3D orthogonal conduits + glowing terminal port dots
    options.edges.forEach((edge) => {
      const a = this.positions[edge.from];
      const b = this.positions[edge.to];
      if (!a || !b) return;
      const dir = b.x > a.x ? 1 : -1;
      const aOff = this.rigs[edge.from].isCore ? 1.0 : 0.84;
      const bOff = this.rigs[edge.to].isCore ? 1.0 : 0.84;
      const midX = (a.x + b.x) * 0.5;
      const p0 = new Vector3(a.x + dir * aOff, a.y, a.z);
      const p1 = new Vector3(midX, a.y, a.z);
      const p2 = new Vector3(midX, b.y, b.z);
      const p3 = new Vector3(b.x - dir * bOff, b.y, b.z);
      const pts = [p0, p1, p2, p3];

      const mat = new LineBasicMaterial({
        color: this.cGold.clone(),
        transparent: true,
        opacity: 0.45,
      });
      const line = new Line(new BufferGeometry().setFromPoints(pts), mat);
      this.root.add(line);

      // Port dots at entry/exit of each conduit
      const portGeom = new BufferGeometry();
      portGeom.setAttribute("position", new BufferAttribute(new Float32Array([p0.x, p0.y, p0.z, p3.x, p3.y, p3.z]), 3));
      portGeom.setAttribute("aAlpha", new BufferAttribute(new Float32Array([0.85, 0.85]), 1));
      portGeom.setAttribute("aHot", new BufferAttribute(new Float32Array([0.4, 0.4]), 1));
      const ports = new Points(
        portGeom,
        new ShaderMaterial({
          vertexShader: PACKET_VERT,
          fragmentShader: PACKET_FRAG,
          transparent: true,
          depthWrite: false,
          blending: NormalBlending,
          uniforms: {
            uGold: { value: this.cGold.clone() },
            uAccent: { value: this.cAccent.clone() },
            uCream: { value: this.cCream.clone() },
          },
        }),
      );
      this.root.add(ports);

      const mid = new Vector3(midX, (a.y + b.y) * 0.5 + 0.16, (a.z + b.z) * 0.5);
      this.conduits.push({ from: edge.from, to: edge.to, points: pts, line, ports, label: edge.label, mid });

      const fl = document.createElement("span");
      fl.className = "arch-3d__flow-label";
      fl.textContent = edge.label || "";
      if (!edge.label) fl.hidden = true;
      this.labelLayer.appendChild(fl);
      this.flowLabels.push(fl);
    });

    // 5. Multi-packet animated ASCII square data streams
    this.packetCount = Math.max(1, this.conduits.length * PACKETS_PER_CONDUIT);
    this.packetPositions = new Float32Array(this.packetCount * 3);
    this.packetAlphas = new Float32Array(this.packetCount);
    this.packetHots = new Float32Array(this.packetCount);
    this.packetGeom = new BufferGeometry();
    this.packetGeom.setAttribute("position", new BufferAttribute(this.packetPositions, 3));
    this.packetGeom.setAttribute("aAlpha", new BufferAttribute(this.packetAlphas, 1));
    this.packetGeom.setAttribute("aHot", new BufferAttribute(this.packetHots, 1));
    this.packetMat = new ShaderMaterial({
      vertexShader: PACKET_VERT,
      fragmentShader: PACKET_FRAG,
      transparent: true,
      depthWrite: false,
      blending: NormalBlending,
      uniforms: {
        uGold: { value: this.cGold.clone() },
        uAccent: { value: this.cAccent.clone() },
        uCream: { value: this.cCream.clone() },
      },
    });
    this.root.add(new Points(this.packetGeom, this.packetMat));

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.intersectionObserver = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.schedule();
    });
    this.intersectionObserver.observe(container);

    const el = this.renderer.domElement;
    el.addEventListener("pointerdown", this.onPointerDown);
    window.addEventListener("pointermove", this.onPointerMove, { passive: true });
    window.addEventListener("pointerup", this.onPointerUp, { passive: true });
    window.addEventListener("pointercancel", this.onPointerUp, { passive: true });
    el.addEventListener("pointerleave", this.onPointerLeave);
    el.addEventListener("dblclick", this.onDblClick);
    document.addEventListener("visibilitychange", this.onVisibilityChange);

    this.applyHighlight();
    this.resize();
    this.renderFrame();
    this.schedule();
  }

  zoomBy(delta: number) {
    this.zoomOffset = clamp(this.zoomOffset + delta, -2.4, 3.2);
    this.resize();
  }

  resetView() {
    this.zoomOffset = 0;
    this.focusedIdx = -1;
    this.hoveredIdx = -1;
    this.targetYaw = this.defaultYaw;
    this.targetPitch = this.exploded ? 0.42 : this.defaultPitch;
    this.targetRadius = this.exploded ? this.defaultRadius * 1.12 : this.defaultRadius;
    this.targetLook.set(0, this.exploded ? 1.15 : 0.52, 0);
    this.applyHighlight();
    this.onHover?.(null);
    if (this.reducedMotion.matches || this.externalPaused) {
      this.yaw = this.targetYaw;
      this.pitch = this.targetPitch;
      this.radius = this.targetRadius;
      this.lookTarget.copy(this.targetLook);
      this.renderFrame();
    }
  }

  setPaused(paused: boolean) {
    this.externalPaused = !!paused;
    this.schedule();
  }

  focusNode(idx: number) {
    if (idx < 0 || idx >= this.rigs.length) return;
    this.focusedIdx = idx;
    this.hoveredIdx = idx;
    const rig = this.rigs[idx];
    const p = rig.currentPos;
    this.targetLook.set(clamp(p.x * 0.55, -2.2, 2.2), clamp(p.y + 0.08, 0.35, 2.3), clamp(p.z * 0.55, -1.5, 1.5));
    this.targetYaw = clamp(this.defaultYaw + (p.x < -0.5 ? -0.22 : p.x > 0.5 ? 0.24 : 0), -0.75, 1.55);
    this.targetPitch = clamp(this.exploded ? 0.46 : 0.56, 0.24, 1.15);
    this.targetRadius = clamp(this.defaultRadius * 0.84 + this.zoomOffset, 7.2, 20.0);
    this.traceFrom(idx);
    this.applyHighlight();
    this.onHover?.(this.nodes[idx]);
    if (this.reducedMotion.matches || this.externalPaused) {
      this.yaw = this.targetYaw;
      this.pitch = this.targetPitch;
      this.radius = this.targetRadius;
      this.lookTarget.copy(this.targetLook);
      this.renderFrame();
    }
  }

  traceFrom(startIdx: number) {
    if (startIdx < 0 || startIdx >= this.rigs.length) return;
    const rig = this.rigs[startIdx];
    rig.tracePulse = 1.0;
    this.triggerFloorRipple(rig.currentPos.x, rig.currentPos.z);

    // BFS wave propagation along conduits
    const visited = new Set<number>([startIdx]);
    const queue: Array<{ node: number; hop: number }> = [{ node: startIdx, hop: 0 }];
    const now = this.elapsed;
    this.traceWaves = [];

    while (queue.length > 0) {
      const cur = queue.shift()!;
      this.conduits.forEach((c, cIdx) => {
        let next = -1;
        let reverse = false;
        if (c.from === cur.node && !visited.has(c.to)) {
          next = c.to;
          reverse = false;
        } else if (c.to === cur.node && !visited.has(c.from)) {
          next = c.from;
          reverse = true;
        }
        if (next >= 0) {
          visited.add(next);
          this.traceWaves.push({
            conduitIdx: cIdx,
            reverse,
            startTime: now + cur.hop * 0.26,
            duration: 0.48,
            targetNode: next,
            pulsed: false,
          });
          queue.push({ node: next, hop: cur.hop + 1 });
        }
      });
    }
  }

  private triggerFloorRipple(worldX: number, worldZ: number) {
    const u = clamp(worldX / 14.5 + 0.5, 0.08, 0.92);
    const v = clamp(-worldZ / 9.0 + 0.5, 0.08, 0.92);
    this.floorMat.uniforms.uRippleCenter.value.set(u, v);
    this.rippleStart = this.elapsed;
    this.floorMat.uniforms.uRippleTime.value = 0.0;
  }

  private updateLayoutGeometry() {
    const t = this.explodeMix;
    this.strataDecks.forEach((d) => {
      const show = t > 0.02;
      d.mesh.visible = show;
      d.frame.visible = show;
      if (show) {
        (d.mesh.material as MeshStandardMaterial).opacity = t * 0.075;
        (d.frame.material as LineBasicMaterial).opacity = t * 0.34;
        const sc = 0.92 + t * 0.08;
        d.mesh.scale.set(sc, 1, sc);
        d.frame.scale.set(sc, 1, sc);
      }
    });
    this.rigs.forEach((rig) => {
      rig.currentPos.lerpVectors(rig.flatPos, rig.explodedPos, t);
      rig.group.position.x = rig.currentPos.x;
      rig.group.position.z = rig.currentPos.z;
      rig.footprint.position.set(rig.currentPos.x, 0.01, rig.currentPos.z);
      rig.shadowMesh.position.set(rig.currentPos.x, -0.01, rig.currentPos.z);

      const hw = rig.bw * 0.46;
      const hd = rig.bd * 0.46;
      const topY = Math.max(0.05, rig.currentPos.y - rig.bh * 0.45);
      const posAttr = rig.pillars.geometry.attributes.position as BufferAttribute;
      const px = rig.currentPos.x;
      const pz = rig.currentPos.z;
      const arr = posAttr.array as Float32Array;
      arr[0] = px - hw; arr[1] = 0.02; arr[2] = pz - hd;
      arr[3] = px - hw; arr[4] = topY; arr[5] = pz - hd;
      arr[6] = px + hw; arr[7] = 0.02; arr[8] = pz - hd;
      arr[9] = px + hw; arr[10] = topY; arr[11] = pz - hd;
      arr[12] = px - hw; arr[13] = 0.02; arr[14] = pz + hd;
      arr[15] = px - hw; arr[16] = topY; arr[17] = pz + hd;
      arr[18] = px + hw; arr[19] = 0.02; arr[20] = pz + hd;
      arr[21] = px + hw; arr[22] = topY; arr[23] = pz + hd;
      posAttr.needsUpdate = true;
    });

    this.conduits.forEach((c) => {
      const a = this.rigs[c.from].currentPos;
      const b = this.rigs[c.to].currentPos;
      const dir = b.x >= a.x ? 1 : -1;
      const aOff = (this.rigs[c.from].isCore ? 1.0 : 0.84) * (1 - t * 0.45);
      const bOff = (this.rigs[c.to].isCore ? 1.0 : 0.84) * (1 - t * 0.45);
      const midX = (a.x + b.x) * 0.5;
      c.points[0].set(a.x + dir * aOff, a.y, a.z);
      c.points[1].set(midX, a.y, a.z);
      c.points[2].set(midX, b.y, b.z);
      c.points[3].set(b.x - dir * bOff, b.y, b.z);

      const lAttr = c.line.geometry.attributes.position as BufferAttribute;
      for (let i = 0; i < 4; i++) {
        lAttr.setXYZ(i, c.points[i].x, c.points[i].y, c.points[i].z);
      }
      lAttr.needsUpdate = true;

      const pAttr = c.ports.geometry.attributes.position as BufferAttribute;
      pAttr.setXYZ(0, c.points[0].x, c.points[0].y, c.points[0].z);
      pAttr.setXYZ(1, c.points[3].x, c.points[3].y, c.points[3].z);
      pAttr.needsUpdate = true;

      c.mid.set(midX, (a.y + b.y) * 0.5 + 0.16, (a.z + b.z) * 0.5);
    });
  }

  setPalette(pal: Arch3DPalette) {
    if (pal.accent) {
      this.cAccent.set(pal.accent);
      this.floorMat.uniforms.uAccent.value.set(pal.accent);
      this.packetMat.uniforms.uAccent.value.set(pal.accent);
    }
    if (pal.gold) {
      this.cGold.set(pal.gold);
      this.floorMat.uniforms.uGold.value.set(pal.gold);
      this.packetMat.uniforms.uGold.value.set(pal.gold);
    }
    if (pal.cream) {
      this.cCream.set(pal.cream);
      this.packetMat.uniforms.uCream.value.set(pal.cream);
    }
    this.conduits.forEach((c) => {
      const m = c.ports.material as ShaderMaterial;
      m.uniforms.uGold.value.copy(this.cGold);
      m.uniforms.uAccent.value.copy(this.cAccent);
      m.uniforms.uCream.value.copy(this.cCream);
    });
    this.applyHighlight();
    if (this.reducedMotion.matches) this.renderFrame();
  }

  destroy() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.resizeObserver.disconnect();
    this.intersectionObserver.disconnect();
    const el = this.renderer.domElement;
    el.removeEventListener("pointerdown", this.onPointerDown);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerup", this.onPointerUp);
    window.removeEventListener("pointercancel", this.onPointerUp);
    el.removeEventListener("pointerleave", this.onPointerLeave);
    el.removeEventListener("dblclick", this.onDblClick);
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    this.scene.traverse((obj: any) => {
      if (obj.geometry && typeof obj.geometry.dispose === "function") {
        obj.geometry.dispose();
      }
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m: any) => m?.dispose?.());
        } else if (typeof obj.material.dispose === "function") {
          obj.material.dispose();
        }
      }
    });
    this.renderer.dispose();
    el.remove();
    this.labelLayer.remove();
  }

  private setHovered(idx: number) {
    if (this.hoveredIdx === idx) return;
    this.hoveredIdx = idx;
    this.applyHighlight();
    this.onHover?.(idx >= 0 ? this.nodes[idx] : null);
    if (this.reducedMotion.matches) this.renderFrame();
  }

  private applyHighlight() {
    const h = this.hoveredIdx >= 0 ? this.hoveredIdx : this.focusedIdx;
    const connected = new Set<number>();
    if (h >= 0) {
      connected.add(h);
      this.conduits.forEach((c) => {
        if (c.from === h) connected.add(c.to);
        if (c.to === h) connected.add(c.from);
      });
    }

    this.rigs.forEach((rig, idx) => {
      const lbl = this.nodeLabels[idx];
      const isSelf = idx === h;
      const isAdj = connected.has(idx);
      const dimmed = h >= 0 && !isAdj;
      rig.targetLift = isSelf ? 0.24 : isAdj ? 0.06 : 0;

      const footMat = rig.footprint.material as LineBasicMaterial;
      footMat.color.copy(isSelf ? this.cAccent : rig.isCore ? this.cAccent : this.cGold);
      footMat.opacity = isSelf ? 0.85 : dimmed ? 0.1 : rig.isCore ? 0.42 : 0.24;

      rig.wires.forEach((w) => {
        const m = w.material as LineBasicMaterial;
        if (isSelf) {
          m.color.copy(this.cAccent);
          m.opacity = 1;
        } else if (isAdj) {
          m.color.copy(this.cCream);
          m.opacity = 0.92;
        } else if (dimmed) {
          m.color.copy(this.cDim);
          m.opacity = 0.22;
        } else {
          m.color.copy(this.cGold);
          m.opacity = rig.isCore ? 0.85 : 0.72;
        }
      });

      rig.accentWires.forEach((w) => {
        const m = w.material as LineBasicMaterial;
        m.color.copy(isSelf ? this.cCream : this.cAccent);
        m.opacity = dimmed ? 0.18 : 0.92;
      });

      lbl.classList.toggle("is-hot", isSelf);
      lbl.classList.toggle("is-dim", dimmed);
    });

    this.conduits.forEach((c, idx) => {
      const mat = c.line.material as LineBasicMaterial;
      const isHot = h >= 0 && (c.from === h || c.to === h);
      const dimmed = h >= 0 && !isHot;
      mat.color.copy(isHot ? this.cAccent : dimmed ? this.cDim : this.cGold);
      mat.opacity = isHot ? 0.96 : dimmed ? 0.12 : 0.44;
      this.flowLabels[idx].classList.toggle("is-hot", isHot);
      this.flowLabels[idx].classList.toggle("is-dim", dimmed);
    });
  }

  private samplePolyline(pts: Vector3[], u: number, out: Vector3) {
    const segs = pts.length - 1;
    const scaled = clamp(u, 0, 0.9999) * segs;
    const i = Math.floor(scaled);
    const f = scaled - i;
    out.lerpVectors(pts[i], pts[i + 1], f);
  }

  private packetScratch = new Vector3();

  private updatePackets() {
    const h = this.hoveredIdx >= 0 ? this.hoveredIdx : this.focusedIdx;
    const tmp = this.packetScratch;
    let k = 0;

    // Check active trace waves per conduit
    const activeWaveByConduit = new Map<number, { progress: number; reverse: boolean }>();
    for (let i = this.traceWaves.length - 1; i >= 0; i--) {
      const w = this.traceWaves[i];
      const prog = (this.elapsed - w.startTime) / w.duration;
      if (prog >= 1.0) {
        if (!w.pulsed) {
          w.pulsed = true;
          const targetRig = this.rigs[w.targetNode];
          if (targetRig) targetRig.tracePulse = 1.0;
        }
        this.traceWaves.splice(i, 1);
      } else if (prog >= 0) {
        activeWaveByConduit.set(w.conduitIdx, { progress: prog, reverse: w.reverse });
      }
    }

    for (let i = 0; i < this.conduits.length; i++) {
      const c = this.conduits[i];
      const wave = activeWaveByConduit.get(i);
      const isHot = !!wave || (h >= 0 && (c.from === h || c.to === h));
      const dimmed = !wave && h >= 0 && !isHot;
      const speed = isHot ? 0.62 : 0.28;
      for (let p = 0; p < PACKETS_PER_CONDUIT; p++) {
        let u: number;
        if (wave && p === 0) {
          u = wave.reverse ? 1 - wave.progress : wave.progress;
        } else {
          u = (this.elapsed * speed + i * 0.19 + p / PACKETS_PER_CONDUIT) % 1;
        }
        this.samplePolyline(c.points, u, tmp);
        this.packetPositions[k * 3] = tmp.x;
        this.packetPositions[k * 3 + 1] = tmp.y + 0.03;
        this.packetPositions[k * 3 + 2] = tmp.z;
        const waveBoost = wave && p === 0 ? 1.0 : 0;
        this.packetAlphas[k] = waveBoost
          ? 1.0
          : dimmed
            ? 0.06
            : (isHot ? 1.0 : 0.72) * Math.sin(u * Math.PI);
        this.packetHots[k] = waveBoost ? 1.0 : isHot ? 1 : 0.35;
        k++;
      }
    }
    (this.packetGeom.attributes.position as BufferAttribute).needsUpdate = true;
    (this.packetGeom.attributes.aAlpha as BufferAttribute).needsUpdate = true;
    (this.packetGeom.attributes.aHot as BufferAttribute).needsUpdate = true;
  }

  private resize() {
    const rect = this.container.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const aspect = rect.width / Math.max(rect.height, 1);
    const fit = Math.max(1, 1.2 / Math.max(0.72, aspect));
    const frustum = 6.5 * fit * (1 + this.zoomOffset * 0.08);
    this.camera.left = -frustum * aspect;
    this.camera.right = frustum * aspect;
    this.camera.top = frustum;
    this.camera.bottom = -frustum;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(rect.width, rect.height, false);
    this.renderFrame();
  }

  private updateCamera() {
    const yaw = this.defaultYaw;
    const pitch = this.defaultPitch;
    const radius = 14;
    const x = this.lookTarget.x + Math.sin(yaw) * Math.cos(pitch) * radius;
    const y = this.lookTarget.y + Math.sin(pitch) * radius;
    const z = this.lookTarget.z + Math.cos(yaw) * Math.cos(pitch) * radius;
    this.camera.position.set(x, y, z);
    this.camera.lookAt(this.lookTarget);
    this.camera.updateProjectionMatrix();
  }

  private projectLabels() {
    const rect = this.container.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w < 1 || h < 1) return;

    const compact = w < 520;
    const bottomReserve = compact ? 12 : 36;
    const gap = 5;
    const edge = 6;
    const placed = this.rigs.map((rig, idx) => {
      const p = rig.group.position;
      this.tmpProj.set(p.x, p.y + rig.topOffset, p.z).project(this.camera);
      const label = this.nodeLabels[idx];
      return {
        label,
        x: (this.tmpProj.x * 0.5 + 0.5) * w,
        y: (-this.tmpProj.y * 0.5 + 0.5) * h,
        width: Math.max(label.offsetWidth, 1),
        height: Math.max(label.offsetHeight, 1),
      };
    });
    const clampPlaced = (item: (typeof placed)[number]) => {
      const half = item.width / 2;
      item.x = clamp(item.x, half + edge, Math.max(half + edge, w - half - edge));
      item.y = clamp(item.y, item.height + edge, Math.max(item.height + edge, h - bottomReserve));
    };
    placed.forEach(clampPlaced);
    for (let iter = 0; iter < 10; iter++) {
      let moved = false;
      for (let i = 0; i < placed.length; i++) {
        for (let j = i + 1; j < placed.length; j++) {
          const a = placed[i];
          const b = placed[j];
          const overlapX =
            Math.min(a.x + a.width / 2, b.x + b.width / 2) - Math.max(a.x - a.width / 2, b.x - b.width / 2);
          const overlapY = Math.min(a.y, b.y) - Math.max(a.y - a.height, b.y - b.height);
          if (overlapX <= -gap || overlapY <= -gap) continue;
          const pushX = overlapX + gap;
          const pushY = overlapY + gap;
          if (pushX < pushY) {
            const dir = a.x === b.x ? (i < j ? -1 : 1) : a.x < b.x ? -1 : 1;
            a.x += (dir * pushX) / 2;
            b.x -= (dir * pushX) / 2;
          } else {
            const dir = a.y === b.y ? (i < j ? -1 : 1) : a.y < b.y ? -1 : 1;
            a.y += (dir * pushY) / 2;
            b.y -= (dir * pushY) / 2;
          }
          clampPlaced(a);
          clampPlaced(b);
          moved = true;
        }
      }
      if (!moved) break;
    }
    placed.forEach((item) => {
      item.label.style.transform = `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    });

    const blockers = placed.map((item) => ({
      l: item.x - item.width / 2,
      r: item.x + item.width / 2,
      t: item.y - item.height,
      b: item.y,
    }));
    this.conduits.forEach((c, idx) => {
      const fl = this.flowLabels[idx];
      if (!c.label) return;
      this.tmpProj.copy(c.mid).project(this.camera);
      let sx = (this.tmpProj.x * 0.5 + 0.5) * w;
      let sy = (-this.tmpProj.y * 0.5 + 0.5) * h;
      const fw = Math.max(fl.offsetWidth, 1);
      const fh = Math.max(fl.offsetHeight, 1);
      const clampFlow = () => {
        sx = clamp(sx, fw / 2 + edge, Math.max(fw / 2 + edge, w - fw / 2 - edge));
        sy = clamp(sy, fh / 2 + edge, Math.max(fh / 2 + edge, h - fh / 2 - bottomReserve));
      };
      clampFlow();
      const originX = sx;
      const originY = sy;
      const overlapArea = (x: number, y: number) => {
        let area = 0;
        const l = x - fw / 2;
        const r = x + fw / 2;
        const t = y - fh / 2;
        const b = y + fh / 2;
        for (const box of blockers) {
          const ox = Math.min(r, box.r + gap) - Math.max(l, box.l - gap);
          const oy = Math.min(b, box.b + gap) - Math.max(t, box.t - gap);
          if (ox > 0 && oy > 0) area += ox * oy;
        }
        return area;
      };
      let bestX = sx;
      let bestY = sy;
      let bestArea = overlapArea(sx, sy);
      let bestDist = 0;
      if (bestArea > 0) {
        for (let step = 6; step <= 84; step += 6) {
          const probes = [
            [originX - step, originY],
            [originX + step, originY],
            [originX, originY - step],
            [originX, originY + step],
            [originX - step, originY - step],
            [originX + step, originY - step],
            [originX - step, originY + step],
            [originX + step, originY + step],
          ];
          for (const [px, py] of probes) {
            sx = px;
            sy = py;
            clampFlow();
            const area = overlapArea(sx, sy);
            const dist = Math.hypot(sx - originX, sy - originY);
            if (area < bestArea - 0.5 || (Math.abs(area - bestArea) <= 0.5 && dist < bestDist)) {
              bestArea = area;
              bestX = sx;
              bestY = sy;
              bestDist = dist;
            }
            if (bestArea === 0) break;
          }
          if (bestArea === 0) break;
        }
      }
      sx = bestX;
      sy = bestY;
      blockers.push({ l: sx - fw / 2, r: sx + fw / 2, t: sy - fh / 2, b: sy + fh / 2 });
      fl.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
    });
  }

  private renderFrame() {
    this.updateCamera();
    this.updatePackets();
    this.renderer.render(this.scene, this.camera);
    this.projectLabels();
  }

  private schedule() {
    cancelAnimationFrame(this.raf);
    if (this.disposed || !this.visible || !this.pageVisible || this.reducedMotion.matches || this.externalPaused) return;
    this.lastTime = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    const dt = Math.min(0.08, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.elapsed += dt;

    const ease = Math.min(1, dt * 6.5);
    this.yaw += (this.targetYaw - this.yaw) * ease;
    this.pitch += (this.targetPitch - this.pitch) * ease;
    this.radius += (this.targetRadius - this.radius) * ease;
    this.lookTarget.lerp(this.targetLook, ease);

    // Smooth exploded layers transition
    const targetExplode = this.exploded ? 1 : 0;
    if (Math.abs(this.explodeMix - targetExplode) > 0.0008) {
      this.explodeMix += (targetExplode - this.explodeMix) * Math.min(1, dt * 7.0);
      if (Math.abs(this.explodeMix - targetExplode) <= 0.001) this.explodeMix = targetExplode;
      this.updateLayoutGeometry();
    }

    // Floor ripple shader clock
    const rAge = this.elapsed - this.rippleStart;
    this.floorMat.uniforms.uRippleTime.value = rAge >= 0 && rAge < 1.65 ? rAge : -1.0;

    // Smooth hover lift + trace pulse + subtle living levitation on the Core tower
    const liftEase = Math.min(1, dt * 9.5);
    this.rigs.forEach((rig) => {
      rig.lift += (rig.targetLift - rig.lift) * liftEase;
      if (rig.tracePulse > 0.001) {
        rig.tracePulse = Math.max(0, rig.tracePulse - dt * 1.9);
      }
      const coreFloat = rig.isCore ? Math.sin(this.elapsed * 1.4) * 0.045 : 0;
      const pulseLift = Math.sin(rig.tracePulse * Math.PI) * 0.22;
      const yPos = rig.currentPos.y + rig.lift + pulseLift + coreFloat;
      rig.group.position.y = yPos;
      const heightRatio = clamp(yPos / 2.6, 0.12, 1.0);
      rig.shadowMat.uniforms.uOpacity.value = (rig.isCore ? 0.22 : 0.16) * (1.0 - heightRatio * 0.45);
      const sScale = 1.0 - rig.lift * 0.28;
      rig.shadowMesh.scale.set(sScale, 1, sScale);
      if (rig.coreSpin) {
        rig.coreSpin.rotation.y = this.elapsed * 0.45;
      }
    });

    this.renderFrame();
    this.raf = requestAnimationFrame(this.tick);
  };

  private onVisibilityChange = () => {
    this.pageVisible = document.visibilityState !== "hidden";
    this.schedule();
  };

  private onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    this.dragging = true;
    this.movedDist = 0;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.container.classList.add("is-dragging");
  };

  private onPointerUp = (e: PointerEvent) => {
    if (!this.dragging) return;
    this.dragging = false;
    this.container.classList.remove("is-dragging");
    if (this.movedDist < 8) {
      if (e.pointerType === "touch") {
        const rect = this.renderer.domElement.getBoundingClientRect();
        this.ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.raycaster.setFromCamera(this.ndc, this.camera);
        const hits = this.raycaster.intersectObjects(this.hitMeshes, false);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.index;
          if (typeof idx === "number") {
            if (this.focusedIdx === idx) this.onSelect?.(this.nodes[idx]);
            else this.focusNode(idx);
          }
        } else {
          this.resetView();
        }
        return;
      }
      if (this.hoveredIdx >= 0) {
        if (this.focusedIdx === this.hoveredIdx) {
          this.onSelect?.(this.nodes[this.hoveredIdx]);
        } else {
          this.focusNode(this.hoveredIdx);
        }
      } else if (this.focusedIdx >= 0) {
        this.resetView();
      }
    }
  };

  private onDblClick = () => {
    this.resetView();
  };

  private onPointerLeave = () => {
    if (!this.dragging) this.setHovered(-1);
  };

  private onPointerMove = (e: PointerEvent) => {
    if (this.dragging) {
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      this.movedDist += Math.hypot(dx, dy);
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      if (this.reducedMotion.matches) {
        this.yaw = this.targetYaw;
        this.pitch = this.targetPitch;
        this.renderFrame();
      }
      return;
    }

    if (e.pointerType === "touch") return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
      return;
    }
    this.ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    this.ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.ndc, this.camera);
    const hits = this.raycaster.intersectObjects(this.hitMeshes, false);
    if (hits.length > 0) {
      const idx = hits[0].object.userData.index;
      if (typeof idx === "number") this.setHovered(idx);
    } else if (this.hoveredIdx >= 0) {
      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (!el?.closest(".arch-3d__node-label")) this.setHovered(-1);
    }
  };
}
