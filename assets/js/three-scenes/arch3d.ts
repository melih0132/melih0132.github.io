import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshStandardMaterial,
  NormalBlending,
  OctahedronGeometry,
  OrthographicCamera,
  PlaneGeometry,
  Points,
  Raycaster,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

export type Arch3DNodeKind =
  | "clients-multi"
  | "mobile-app"
  | "collab-room"
  | "web-client"
  | "admin-shield"
  | "iot-edge"
  | "consensus-hub"
  | "server-core"
  | "database-hybrid"
  | "database"
  | "ai-ml"
  | "analytics-bi"
  | "external-gateway"
  | "cicd-devops"
  | "testing-qa"
  | "maps-geo"
  | "cloud-azure";

export interface Arch3DNode {
  id?: string;
  title: string;
  eyebrow?: string;
  layer?: string;
  desc?: string;
  techs?: string[];
  items?: string[];
  col: number; // 0 = client/input, 1 = core, 2 = data/infra
  tier?: number; // 0 = top presentation .. N = bottom infra/devops (drives Exploded Layers)
  pos?: [number, number, number]; // optional bespoke 3D coordinates for unique project topologies
  kind?: Arch3DNodeKind;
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

export interface Arch3DSequenceStep {
  from: number;
  to: number;
  label?: string;
  detail?: string;
  duration?: number; // seconds per hop (default 1.35)
}

export interface Arch3DSequenceCallbacks {
  onStep?: (stepIndex: number, step: Arch3DSequenceStep) => void;
  onComplete?: () => void;
}

export interface Arch3DOptions {
  nodes: Arch3DNode[];
  edges: Arch3DEdge[];
  palette?: Arch3DPalette;
  onHover?: (node: Arch3DNode | null) => void;
  onSelect?: (node: Arch3DNode) => void;
  onFocusChange?: (idx: number, node: Arch3DNode | null) => void;
}

type NodeKind = Arch3DNodeKind;

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function classifyNode(node: Arch3DNode): NodeKind {
  if (node.kind) return node.kind;
  const hay = `${node.eyebrow || ""} ${node.title} ${node.layer || ""} ${(node.techs || []).join(" ")} ${(node.items || []).join(" ")}`.toLowerCase();

  if (/ci\/cd|docker|compose|github actions|devops|deploy|d[eé]ploi/.test(hay)) return "cicd-devops";
  if (/netlify|azure cloud|cdn|hosting|h[eé]bergement/.test(hay)) return "cloud-azure";
  if (/leaflet|maps|g[eé]oloc|geo/.test(hay)) return "maps-geo";
  if (/pytest|phpunit|mstest|vitest|swagger|openapi|qa|test|qualit/.test(hay) && !node.isCore) return "testing-qa";
  if (/raspberry|z-wave|iot|edge node|capteur|multisensor/.test(hay)) return "iot-edge";
  if (/power[\s-]?bi|analytics|analytique|business kpi|\bbi\b/.test(hay)) return "analytics-bi";
  if (/openai|machine learning|\bml\b|scikit|moteur ia|ai engine|ai service|service ia|inference|neural/.test(hay)) return "ai-ml";
  if (/timescale|time[\s-]?series|s[eé]ries temporelles|hybrid storage|stockage hybride/.test(hay)) return "database-hybrid";
  if (/postgres|mysql|database|base de donn|persistence|persistance|doctrine|entity[\s-]?framework|\bsql\b/.test(hay) && node.col === 2) return "database";
  if (/consensus|socket\.?io|real[\s-]?time|temps r[eé]el/.test(hay) && (node.isCore || node.col === 1)) return "consensus-hub";
  if (node.isCore || node.col === 1) return "server-core";
  if (/stripe|firebase|webhook|external|externe/.test(hay)) return "external-gateway";
  if (/back[\s-]?office|admin|otp|2fa/.test(hay)) return "admin-shield";
  if (/android|kotlin|jetpack|mobile/.test(hay) && !/next|react|web/.test(hay)) return "mobile-app";
  if (/android|kotlin|jetpack|mobile/.test(hay)) return "clients-multi";
  if (/collab|room|salon|4 member|4 membre|sync/.test(hay)) return "collab-room";
  if (node.col === 2) return "database";
  return "web-client";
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
    float radial = 1.0 - smoothstep(0.45, 0.98, length(p * vec2(0.84, 1.08)));
    if (radial < 0.01) discard;

    // Fine blueprint cell grid + major architectural divisions
    vec2 subUv = vUv * vec2(38.0, 24.0);
    vec2 subD = abs(fract(subUv - 0.5) - 0.5) / max(vec2(0.0001), fwidth(subUv));
    float subGrid = 1.0 - smoothstep(0.0, 1.15, min(subD.x, subD.y));

    vec2 majUv = vUv * vec2(9.5, 6.0);
    vec2 majD = abs(fract(majUv - 0.5) - 0.5) / max(vec2(0.0001), fwidth(majUv));
    float majGrid = 1.0 - smoothstep(0.0, 1.3, min(majD.x, majD.y));

    // Subtle column zone dividers separating Client | Core | Data
    float zoneL = 1.0 - smoothstep(0.0, 0.0042, abs(p.x + 0.30));
    float zoneR = 1.0 - smoothstep(0.0, 0.0042, abs(p.x - 0.30));
    float zones = max(zoneL, zoneR);

    // Expanding koi-pond ripple ring when clicking/focusing a node
    float rippleRing = 0.0;
    if (uRippleTime >= 0.0 && uRippleTime < 1.65) {
      vec2 aspectDiff = (vUv - uRippleCenter) * vec2(1.62, 1.0);
      float dist = length(aspectDiff);
      float waveR = uRippleTime * 0.72;
      float ring1 = exp(-pow((dist - waveR) * 24.0, 2.0));
      float ring2 = exp(-pow((dist - max(0.0, waveR - 0.14)) * 32.0, 2.0)) * 0.55;
      float fade = (1.0 - smoothstep(0.15, 1.55, uRippleTime));
      rippleRing = (ring1 + ring2) * fade * (0.45 + 0.55 * max(subGrid, majGrid));
    }

    vec3 col = mix(uGold, uAccent, clamp(zones * 0.55 + rippleRing * 0.85, 0.0, 1.0));
    float alpha = (subGrid * 0.13 + majGrid * 0.25 + zones * 0.26 + rippleRing * 0.68) * radial;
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
    float a = (1.0 - smoothstep(0.16, 0.96, d)) * uOpacity;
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
    float baseSize = mix(72.0, 112.0, aHot);
    gl_PointSize = clamp(baseSize / max(1.0, -mvPos.z), 4.6, 10.5);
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
    float border = smoothstep(0.30, 0.44, d);
    col = mix(col, uCream, border * 0.4);
    gl_FragColor = vec4(col, vAlpha);
  }
`;

interface SculptureMats {
  paper: MeshStandardMaterial;
  strata: MeshStandardMaterial;
  darkInk: MeshStandardMaterial;
  accentGlass: MeshStandardMaterial;
  cobaltGlass: MeshStandardMaterial;
  emeraldGlass: MeshStandardMaterial;
  goldMetal: MeshStandardMaterial;
}

interface NodeRig {
  group: Group;
  hitMesh: Mesh;
  wires: LineSegments[];
  accentWires: LineSegments[];
  footprint: LineSegments;
  shadowMesh: Mesh;
  shadowMat: ShaderMaterial;
  pillars: LineSegments;
  animate?: (elapsed: number, isHot: boolean) => void;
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
  kind: NodeKind;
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
  private cCobalt = new Color("#3879bd");
  private cDim = new Color("#a8a296");

  private hoveredIdx = -1;
  private focusedIdx = -1;
  private faultIdx = -1;
  private nodeGlow = new Map<number, number>();
  private exploded = false;
  private explodeMix = 0;
  private rippleStart = -10;
  private traceWaves: TraceWave[] = [];
  private activeSeq: {
    steps: Arch3DSequenceStep[];
    stepIdx: number;
    stepStart: number;
    from: number;
    to: number;
    conduitIdx: number;
    callbacks?: Arch3DSequenceCallbacks;
  } | null = null;
  private dragging = false;
  private movedDist = 0;
  private lastX = 0;
  private lastY = 0;
  private readonly defaultYaw = Math.PI / 4;
  private readonly defaultPitch = Math.atan(1 / Math.SQRT2);
  private defaultRadius = 14;
  private yaw = Math.PI / 4;
  private pitch = Math.atan(1 / Math.SQRT2);
  private targetYaw = Math.PI / 4;
  private targetPitch = Math.atan(1 / Math.SQRT2);
  private radius = 14;
  private targetRadius = 14;
  private zoomOffset = 0;
  private lookTarget = new Vector3(0, 0.56, 0);
  private targetLook = new Vector3(0, 0.56, 0);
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
  private onFocusChange?: Arch3DOptions["onFocusChange"];
  private tmpProj = new Vector3();

  constructor(container: HTMLElement, options: Arch3DOptions) {
    this.container = container;
    this.nodes = options.nodes;
    this.onHover = options.onHover;
    this.onSelect = options.onSelect;
    this.onFocusChange = options.onFocusChange;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.pageVisible = document.visibilityState !== "hidden";

    const pal = options.palette || {};
    this.cAccent = new Color(pal.accent || "#b82931");
    this.cGold = new Color(pal.gold || "#8a5a12");
    this.cCream = new Color(pal.cream || "#14161a");

    this.scene = new Scene();
    this.camera = new OrthographicCamera(-8, 8, 8, -8, 0.1, 90);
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
    const hemi = new HemisphereLight(0xfffdf8, 0xbab1a2, 1.4);
    this.scene.add(hemi);
    const keyLight = new DirectionalLight(0xfff8ee, 1.2);
    keyLight.position.set(7.0, 12.0, 7.5);
    this.scene.add(keyLight);
    const rimLight = new DirectionalLight(0xd4e4f7, 0.55);
    rimLight.position.set(-7.5, 5.5, -6.5);
    this.scene.add(rimLight);

    // 1. Custom GLSL blueprint floor grid with smooth radial fade
    const floorGeom = new PlaneGeometry(16.8, 11.4, 1, 1);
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

    // 1b. Dynamic multi-tier translucent 3D architectural elevation decks (3, 4, or 5 strata per project!)
    const maxTier = Math.max(
      2,
      ...this.nodes.map((n) => (typeof n.tier === "number" ? n.tier : clamp(n.isCore ? 1 : n.col, 0, 2))),
    );
    const tierCount = maxTier + 1;
    const deckColors = [
      this.cCobalt.clone(),
      this.cAccent.clone(),
      this.cGold.clone(),
      new Color("#2e7d5b"),
      new Color("#6b5ca5"),
    ];
    const deckYs: number[] = [];
    for (let tIdx = 0; tIdx < tierCount; tIdx++) {
      // Tier 0 at top, Tier maxTier at ground
      const y = tierCount <= 1 ? 0.04 : 0.04 + ((tierCount - 1 - tIdx) / (tierCount - 1)) * (tierCount >= 4 ? 2.65 : 2.08);
      deckYs.push(y);
      const col = deckColors[tIdx % deckColors.length];
      const dg = new PlaneGeometry(8.6, 5.8);
      dg.rotateX(-Math.PI / 2);
      const dm = new MeshStandardMaterial({
        color: col,
        roughness: 0.4,
        metalness: 0.05,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: DoubleSide,
      });
      const deckMesh = new Mesh(dg, dm);
      deckMesh.position.y = y;
      deckMesh.visible = false;

      const fg = new EdgesGeometry(new BoxGeometry(8.6, 0.01, 5.8));
      const fm = new LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0,
      });
      const deckFrame = new LineSegments(fg, fm);
      deckFrame.position.y = y;
      deckFrame.visible = false;

      this.root.add(deckMesh, deckFrame);
      this.strataDecks.push({ mesh: deckMesh, frame: deckFrame, baseY: y });
    }

    // 2. Spatial placement: honors bespoke per-project 3D coordinates when provided,
    // or falls back to balanced column placement.
    const colBuckets: number[][] = [[], [], []];
    this.nodes.forEach((node, idx) => {
      const c = clamp(node.isCore ? 1 : node.col, 0, 2);
      colBuckets[c].push(idx);
    });
    this.positions = new Array(this.nodes.length);
    const colX = [-4.05, 0, 4.05];
    colBuckets.forEach((indices, colIdx) => {
      const count = indices.length;
      indices.forEach((nodeIdx, posInCol) => {
        const node = this.nodes[nodeIdx];
        if (node.pos) {
          this.positions[nodeIdx] = new Vector3(node.pos[0], node.pos[1], node.pos[2]);
        } else {
          const z = count <= 1 ? 0 : (posInCol / (count - 1) - 0.5) * 4.1;
          const y = colIdx === 1 ? 0.48 : 0.34;
          this.positions[nodeIdx] = new Vector3(colX[colIdx], y, z);
        }
      });
    });

    // 3. Shared architectural materials (Washi paper-craft + technical blueprint)
    const mats: SculptureMats = {
      paper: new MeshStandardMaterial({
        color: new Color("#fcf9f3"),
        roughness: 0.7,
        metalness: 0.03,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
      strata: new MeshStandardMaterial({
        color: new Color("#f1eadc"),
        roughness: 0.66,
        metalness: 0.05,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
      darkInk: new MeshStandardMaterial({
        color: new Color("#2b2e35"),
        roughness: 0.52,
        metalness: 0.18,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      }),
      accentGlass: new MeshStandardMaterial({
        color: this.cAccent.clone(),
        roughness: 0.24,
        metalness: 0.14,
        transparent: true,
        opacity: 0.38,
      }),
      cobaltGlass: new MeshStandardMaterial({
        color: this.cCobalt.clone(),
        roughness: 0.22,
        metalness: 0.12,
        transparent: true,
        opacity: 0.3,
      }),
      emeraldGlass: new MeshStandardMaterial({
        color: new Color("#2e7d5b"),
        roughness: 0.34,
        metalness: 0.08,
        transparent: true,
        opacity: 0.36,
      }),
      goldMetal: new MeshStandardMaterial({
        color: new Color("#c59a45"),
        roughness: 0.36,
        metalness: 0.42,
      }),
    };

    const hitMatInvisible = new MeshStandardMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    // 4. Build domain-relevant semantic 3D architectural sculptures
    this.nodes.forEach((node, idx) => {
      const isCore = !!node.isCore || node.col === 1;
      const kind = classifyNode(node);
      const pos = this.positions[idx];

      const bw = isCore ? 1.98 : 1.72;
      const bd = isCore ? 1.56 : 1.32;
      const bh = isCore ? 1.35 : 0.96;

      // Soft contact drop-shadow on floor beneath each module
      const shadowGeom = new PlaneGeometry(bw * 1.72, bd * 1.72);
      shadowGeom.rotateX(-Math.PI / 2);
      const shadowMat = new ShaderMaterial({
        vertexShader: FLOOR_VERT,
        fragmentShader: SHADOW_FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: { uOpacity: { value: isCore ? 0.24 : 0.17 } },
      });
      const shadowMesh = new Mesh(shadowGeom, shadowMat);
      shadowMesh.position.set(pos.x, -0.01, pos.z);
      this.root.add(shadowMesh);

      // Ground footprint plinth anchored on floor (stays grounded when module lifts on hover!)
      const footGeom = new EdgesGeometry(new BoxGeometry(bw * 1.08, 0.035, bd * 1.08));
      const footMat = new LineBasicMaterial({
        color: isCore ? this.cAccent.clone() : this.cGold.clone(),
        transparent: true,
        opacity: isCore ? 0.5 : 0.3,
      });
      const footprint = new LineSegments(footGeom, footMat);
      footprint.position.set(pos.x, 0.01, pos.z);
      this.root.add(footprint);

      // 4 hairline corner anchor pillars connecting floor plinth to module base
      const hw = bw * 0.46;
      const hd = bd * 0.46;
      const baseDrop = pos.y - 0.14;
      const pillarPts = [
        new Vector3(pos.x - hw, 0.02, pos.z - hd), new Vector3(pos.x - hw, baseDrop, pos.z - hd),
        new Vector3(pos.x + hw, 0.02, pos.z - hd), new Vector3(pos.x + hw, baseDrop, pos.z - hd),
        new Vector3(pos.x - hw, 0.02, pos.z + hd), new Vector3(pos.x - hw, baseDrop, pos.z + hd),
        new Vector3(pos.x + hw, 0.02, pos.z + hd), new Vector3(pos.x + hw, baseDrop, pos.z + hd),
      ];
      const pillars = new LineSegments(
        new BufferGeometry().setFromPoints(pillarPts),
        new LineBasicMaterial({ color: this.cGold.clone(), transparent: true, opacity: 0.22 }),
      );
      this.root.add(pillars);

      // Movable module group (lifts smoothly on hover / trace)
      const group = new Group();
      group.position.copy(pos);
      this.root.add(group);

      // Invisible bounding hit-box for reliable raycasting across detailed sculptures
      const hitGeom = new BoxGeometry(bw * 1.06, bh * 1.25, bd * 1.06);
      const hitMesh = new Mesh(hitGeom, hitMatInvisible);
      hitMesh.position.y = bh * 0.32;
      hitMesh.userData.index = idx;
      group.add(hitMesh);
      this.hitMeshes.push(hitMesh);

      const built = this.buildSculpture(kind, bw, bh, bd, mats);
      group.add(built.meshGroup);

      const tier = typeof node.tier === "number" ? clamp(node.tier, 0, maxTier) : clamp(node.isCore ? 1 : node.col, 0, maxTier);
      const explodedY = deckYs[tier] + 0.18;
      const explodedX = pos.x * 0.68;
      const explodedPos = new Vector3(explodedX, explodedY, pos.z * 0.68);

      this.rigs.push({
        group,
        hitMesh,
        wires: built.wires,
        accentWires: built.accentWires,
        footprint,
        shadowMesh,
        shadowMat,
        pillars,
        animate: built.animate,
        bw,
        bh,
        bd,
        flatPos: pos.clone(),
        explodedPos,
        currentPos: pos.clone(),
        lift: 0,
        targetLift: 0,
        tracePulse: 0,
        topOffset: built.topOffset + 0.24,
        isCore,
        kind,
      });

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `arch-3d__node-label${isCore ? " is-core" : ""}`;
      btn.dataset.kind = kind;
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

    // 5. Stepped 3D orthogonal conduits + glowing terminal port dots (handles X-axis & Z-axis flows)
    options.edges.forEach((edge) => {
      const a = this.positions[edge.from];
      const b = this.positions[edge.to];
      if (!a || !b) return;
      const pts = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];
      this.computeConduitPoints(edge.from, edge.to, a, b, 0, pts);

      const mat = new LineBasicMaterial({
        color: this.cGold.clone(),
        transparent: true,
        opacity: 0.5,
      });
      const line = new Line(new BufferGeometry().setFromPoints(pts), mat);
      this.root.add(line);

      // Port dots at entry/exit of each conduit
      const portGeom = new BufferGeometry();
      portGeom.setAttribute("position", new BufferAttribute(new Float32Array([pts[0].x, pts[0].y, pts[0].z, pts[3].x, pts[3].y, pts[3].z]), 3));
      portGeom.setAttribute("aAlpha", new BufferAttribute(new Float32Array([0.9, 0.9]), 1));
      portGeom.setAttribute("aHot", new BufferAttribute(new Float32Array([0.45, 0.45]), 1));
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

      const mid = new Vector3(
        (pts[1].x + pts[2].x) * 0.5,
        (pts[1].y + pts[2].y) * 0.5 + 0.16,
        (pts[1].z + pts[2].z) * 0.5,
      );
      this.conduits.push({ from: edge.from, to: edge.to, points: pts, line, ports, label: edge.label, mid });

      const fl = document.createElement("span");
      fl.className = "arch-3d__flow-label";
      fl.textContent = edge.label || "";
      if (!edge.label) fl.hidden = true;
      this.labelLayer.appendChild(fl);
      this.flowLabels.push(fl);
    });

    // 6. Multi-packet animated ASCII square data streams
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

  /**
   * Builds a recognizable, domain-specific Washi paper-craft 3D architectural illustration
   * for each node kind instead of generic boxes.
   */
  private buildSculpture(
    kind: NodeKind,
    bw: number,
    bh: number,
    bd: number,
    mats: SculptureMats,
  ): {
    meshGroup: Group;
    wires: LineSegments[];
    accentWires: LineSegments[];
    topOffset: number;
    animate?: (elapsed: number, isHot: boolean) => void;
  } {
    const g = new Group();
    const wires: LineSegments[] = [];
    const accentWires: LineSegments[] = [];

    const addPart = (
      geom: BufferGeometry,
      mat: MeshStandardMaterial,
      pos: [number, number, number],
      opts?: { wire?: "gold" | "accent" | "none"; rot?: [number, number, number]; opacity?: number; target?: Group },
    ) => {
      const target = opts?.target || g;
      const mesh = new Mesh(geom, mat);
      mesh.position.set(pos[0], pos[1], pos[2]);
      if (opts?.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
      target.add(mesh);

      const wMode = opts?.wire ?? "gold";
      if (wMode !== "none") {
        const w = new LineSegments(
          new EdgesGeometry(geom),
          new LineBasicMaterial({
            color: wMode === "accent" ? this.cAccent.clone() : this.cGold.clone(),
            transparent: true,
            opacity: opts?.opacity ?? (wMode === "accent" ? 0.92 : 0.78),
          }),
        );
        w.position.copy(mesh.position);
        w.rotation.copy(mesh.rotation);
        target.add(w);
        if (wMode === "accent") accentWires.push(w);
        else wires.push(w);
      }
      return mesh;
    };

    // Shared thin architectural plinth base (anchors every sculpture cleanly)
    const baseH = 0.12;
    addPart(new BoxGeometry(bw, baseH, bd), mats.strata, [0, -0.06, 0], { wire: "gold", opacity: 0.72 });

    // --- 1. CLIENTS MULTI (Desktop Web Dashboard + Android Smartphone) ---
    if (kind === "clients-multi") {
      // Desktop monitor stand + angled wide screen
      addPart(new BoxGeometry(0.38, 0.05, 0.34), mats.paper, [-0.26, 0.03, -0.06]);
      addPart(new BoxGeometry(0.1, 0.24, 0.08), mats.strata, [-0.26, 0.16, -0.1]);

      const monitor = new Group();
      monitor.position.set(-0.26, 0.62, -0.04);
      monitor.rotation.x = -0.1;
      g.add(monitor);
      addPart(new BoxGeometry(1.06, 0.68, 0.07), mats.paper, [0, 0, 0], { target: monitor });
      addPart(new BoxGeometry(0.96, 0.56, 0.025), mats.cobaltGlass, [0, -0.01, 0.04], { wire: "accent", opacity: 0.72, target: monitor });
      // Miniature dashboard UI cards etched on the glass viewport
      addPart(new BoxGeometry(0.24, 0.42, 0.02), mats.paper, [-0.31, -0.03, 0.055], { wire: "gold", opacity: 0.55, target: monitor });
      addPart(new BoxGeometry(0.54, 0.18, 0.02), mats.paper, [0.14, 0.09, 0.055], { wire: "gold", opacity: 0.55, target: monitor });
      addPart(new BoxGeometry(0.25, 0.18, 0.02), mats.accentGlass, [0.0, -0.14, 0.055], { wire: "accent", opacity: 0.65, target: monitor });
      addPart(new BoxGeometry(0.25, 0.18, 0.02), mats.paper, [0.29, -0.14, 0.055], { wire: "gold", opacity: 0.55, target: monitor });

      // Standing Android smartphone beside monitor
      const phone = new Group();
      phone.position.set(0.56, 0.38, 0.22);
      phone.rotation.y = -0.28;
      phone.rotation.x = -0.12;
      g.add(phone);
      addPart(new BoxGeometry(0.36, 0.66, 0.06), mats.paper, [0, 0, 0], { target: phone });
      addPart(new BoxGeometry(0.3, 0.54, 0.02), mats.cobaltGlass, [0, 0.01, 0.035], { wire: "accent", opacity: 0.78, target: phone });
      // Toggle pill on mobile UI
      const toggleDot = addPart(new BoxGeometry(0.16, 0.06, 0.02), mats.accentGlass, [0, 0.12, 0.048], { wire: "none", target: phone });

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.24,
        animate: (elapsed) => {
          phone.position.y = 0.38 + Math.sin(elapsed * 2.1) * 0.022;
          toggleDot.position.x = Math.sin(elapsed * 1.8) * 0.03;
        },
      };
    }

    // --- 2. COLLABORATIVE ROOM (Browser Viewport + 4 Synced Participant Avatars) ---
    if (kind === "collab-room") {
      // Main collaborative room screen
      const screen = new Group();
      screen.position.set(0, 0.56, -0.18);
      screen.rotation.x = -0.08;
      g.add(screen);
      addPart(new BoxGeometry(1.36, 0.78, 0.08), mats.paper, [0, 0, 0], { target: screen });
      addPart(new BoxGeometry(1.26, 0.58, 0.025), mats.cobaltGlass, [0, -0.05, 0.045], { wire: "gold", opacity: 0.65, target: screen });
      // Chat / consensus prompt bars on screen
      addPart(new BoxGeometry(0.76, 0.1, 0.02), mats.paper, [-0.16, 0.1, 0.06], { wire: "none", target: screen });
      addPart(new BoxGeometry(0.62, 0.1, 0.02), mats.accentGlass, [0.18, -0.06, 0.06], { wire: "accent", opacity: 0.8, target: screen });
      addPart(new BoxGeometry(0.84, 0.08, 0.02), mats.paper, [-0.08, -0.22, 0.06], { wire: "none", target: screen });

      // 4 miniature participant tokens arranged in a collaborative arc in front of the screen
      const avatars: Group[] = [];
      for (let i = 0; i < 4; i++) {
        const t = (i / 3 - 0.5) * 1.15;
        const av = new Group();
        av.position.set(t, 0.22, 0.36 + (1 - Math.abs(i - 1.5) * 0.22) * 0.14);
        g.add(av);
        addPart(new CylinderGeometry(0.085, 0.105, 0.14, 12), mats.paper, [0, 0, 0], { wire: "gold", opacity: 0.7, target: av });
        addPart(new SphereGeometry(0.068, 12, 10), i === 1 ? mats.accentGlass : mats.cobaltGlass, [0, 0.14, 0], { wire: "none", target: av });
        avatars.push(av);
      }

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.24,
        animate: (elapsed) => {
          avatars.forEach((av, i) => {
            av.position.y = 0.22 + Math.sin(elapsed * 2.4 + i * 1.1) * 0.032;
          });
        },
      };
    }

    // --- 3. WEB CLIENT / SPA (Browser Window with Chrome Dots & Layout Grid) ---
    if (kind === "web-client") {
      // Base stand
      addPart(new BoxGeometry(0.48, 0.05, 0.38), mats.paper, [0, 0.03, 0]);
      addPart(new BoxGeometry(0.14, 0.2, 0.1), mats.strata, [0, 0.14, -0.06]);

      const win = new Group();
      win.position.set(0, 0.58, 0.02);
      win.rotation.x = -0.1;
      g.add(win);
      addPart(new BoxGeometry(1.38, 0.82, 0.08), mats.paper, [0, 0, 0], { target: win });
      // Top browser chrome strip
      addPart(new BoxGeometry(1.3, 0.1, 0.025), mats.strata, [0, 0.32, 0.045], { wire: "gold", opacity: 0.65, target: win });
      for (let d = 0; d < 3; d++) {
        addPart(new SphereGeometry(0.022, 8, 8), d === 0 ? mats.accentGlass : mats.goldMetal, [-0.54 + d * 0.08, 0.32, 0.065], { wire: "none", target: win });
      }
      // Viewport glass + UI columns
      addPart(new BoxGeometry(1.26, 0.58, 0.025), mats.cobaltGlass, [0, -0.06, 0.045], { wire: "accent", opacity: 0.68, target: win });
      addPart(new BoxGeometry(0.32, 0.44, 0.02), mats.paper, [-0.41, -0.07, 0.062], { wire: "gold", opacity: 0.5, target: win });
      addPart(new BoxGeometry(0.76, 0.2, 0.02), mats.paper, [0.18, 0.05, 0.062], { wire: "gold", opacity: 0.5, target: win });
      const pulseBar = addPart(new BoxGeometry(0.76, 0.14, 0.02), mats.accentGlass, [0.18, -0.18, 0.062], { wire: "accent", opacity: 0.72, target: win });

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.24,
        animate: (elapsed) => {
          pulseBar.scale.x = 0.88 + Math.sin(elapsed * 2.0) * 0.1;
        },
      };
    }

    // --- 4. ADMIN SHIELD (Back-Office Console + Security Shield + Rotating 2FA Ring) ---
    if (kind === "admin-shield") {
      // Back-office stepped terminal console
      addPart(new BoxGeometry(1.18, 0.34, 0.84), mats.paper, [0, 0.18, -0.08]);
      addPart(new BoxGeometry(1.06, 0.06, 0.68), mats.strata, [0, 0.38, -0.06]);

      // Upright hexagonal security shield emblem
      const shield = new Group();
      shield.position.set(0, 0.76, 0.12);
      g.add(shield);
      addPart(new CylinderGeometry(0.36, 0.24, 0.1, 6), mats.paper, [0, 0, 0], { rot: [Math.PI / 2, 0, 0], wire: "accent", opacity: 0.92, target: shield });
      addPart(new CylinderGeometry(0.22, 0.15, 0.12, 6), mats.accentGlass, [0, 0, 0.01], { rot: [Math.PI / 2, 0, 0], wire: "gold", opacity: 0.72, target: shield });

      // Rotating 2FA / OTP verification halo
      const haloGeom = new TorusGeometry(0.48, 0.022, 8, 28);
      const halo = new Mesh(haloGeom, mats.goldMetal);
      halo.position.set(0, 0.76, 0.12);
      g.add(halo);

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.38,
        animate: (elapsed) => {
          halo.rotation.z = elapsed * 0.85;
          halo.rotation.x = Math.sin(elapsed * 1.1) * 0.28;
          shield.position.y = 0.76 + Math.sin(elapsed * 1.9) * 0.03;
        },
      };
    }

    // --- 5. IOT EDGE NODE (Raspberry Pi PCB + GPIO Pins + USB/Eth Ports + Z-Wave Radio Rings) ---
    if (kind === "iot-edge") {
      // PCB circuit board
      addPart(new BoxGeometry(1.48, 0.08, 1.02), mats.emeraldGlass, [0, 0.06, 0], { wire: "gold", opacity: 0.88 });
      // Central SoC CPU + metallic heatsink fins
      addPart(new BoxGeometry(0.34, 0.14, 0.34), mats.darkInk, [-0.06, 0.17, 0.02], { wire: "gold", opacity: 0.75 });
      for (let f = -1; f <= 1; f++) {
        addPart(new BoxGeometry(0.32, 0.06, 0.04), mats.goldMetal, [-0.06, 0.27, 0.02 + f * 0.1], { wire: "none" });
      }
      // Dual-row GPIO header pins along back edge
      for (let p = 0; p < 8; p++) {
        const px = -0.52 + p * 0.12;
        addPart(new CylinderGeometry(0.014, 0.014, 0.15, 6), mats.goldMetal, [px, 0.16, -0.38], { wire: "none" });
        addPart(new CylinderGeometry(0.014, 0.014, 0.15, 6), mats.goldMetal, [px, 0.16, -0.3], { wire: "none" });
      }
      // USB & Ethernet port blocks on right/front edge
      addPart(new BoxGeometry(0.24, 0.2, 0.22), mats.paper, [0.58, 0.19, -0.22]);
      addPart(new BoxGeometry(0.22, 0.18, 0.18), mats.paper, [0.58, 0.18, 0.08]);
      addPart(new BoxGeometry(0.22, 0.18, 0.18), mats.paper, [0.58, 0.18, 0.32]);

      // Z-Wave antenna mast + expanding concentric radio signal rings
      addPart(new CylinderGeometry(0.028, 0.04, 0.72, 10), mats.darkInk, [-0.52, 0.44, 0.26], { wire: "none" });
      addPart(new SphereGeometry(0.06, 10, 10), mats.accentGlass, [-0.52, 0.82, 0.26], { wire: "accent", opacity: 0.95 });

      const rings: Array<{ mesh: Mesh; mat: MeshStandardMaterial; phase: number }> = [];
      for (let r = 0; r < 3; r++) {
        const rMat = new MeshStandardMaterial({
          color: this.cAccent.clone(),
          roughness: 0.3,
          transparent: true,
          opacity: 0.7,
        });
        const ring = new Mesh(new TorusGeometry(0.26, 0.014, 8, 24), rMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(-0.52, 0.82, 0.26);
        g.add(ring);
        rings.push({ mesh: ring, mat: rMat, phase: r / 3 });
      }

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.28,
        animate: (elapsed) => {
          rings.forEach(({ mesh, mat, phase }) => {
            const u = (elapsed * 0.55 + phase) % 1;
            const sc = 0.35 + u * 2.1;
            mesh.scale.set(sc, sc, 1);
            mesh.position.y = 0.78 + u * 0.26;
            mat.opacity = Math.sin(u * Math.PI) * 0.78;
          });
        },
      };
    }

    // --- 6. CONSENSUS HUB (Real-Time Socket.io + 4 Vote Gates + Rotating Consensus Crystal) ---
    if (kind === "consensus-hub") {
      // Octagonal tiered hub base
      addPart(new CylinderGeometry(0.76, 0.86, 0.26, 8), mats.paper, [0, 0.14, 0], { wire: "gold", opacity: 0.85 });
      addPart(new CylinderGeometry(0.56, 0.64, 0.24, 8), mats.strata, [0, 0.39, 0], { wire: "gold", opacity: 0.78 });

      // 4 directional vote/sync gates positioned around the hub
      const gateAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
      const gates: Mesh[] = [];
      gateAngles.forEach((ang) => {
        const gx = Math.cos(ang) * 0.74;
        const gz = Math.sin(ang) * 0.74;
        const gate = addPart(new BoxGeometry(0.16, 0.32, 0.16), mats.cobaltGlass, [gx, 0.36, gz], { wire: "accent", opacity: 0.8 });
        gates.push(gate);
      });

      // Levitating rotating octahedral consensus crystal
      const crystalGeom = new OctahedronGeometry(0.32, 0);
      const crystal = new Mesh(crystalGeom, mats.accentGlass);
      crystal.position.y = 0.96;
      g.add(crystal);
      const crystalWire = new LineSegments(
        new EdgesGeometry(crystalGeom),
        new LineBasicMaterial({ color: this.cAccent.clone(), transparent: true, opacity: 0.96 }),
      );
      crystal.add(crystalWire);
      accentWires.push(crystalWire);

      // Dual counter-rotating WebSocket orbital sync rings
      const ringA = new Mesh(new TorusGeometry(0.58, 0.018, 8, 32), mats.goldMetal);
      ringA.position.y = 0.96;
      ringA.rotation.x = Math.PI / 2.6;
      g.add(ringA);

      const ringB = new Mesh(new TorusGeometry(0.46, 0.015, 8, 28), mats.accentGlass);
      ringB.position.y = 0.96;
      ringB.rotation.x = -Math.PI / 2.8;
      g.add(ringB);

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.56,
        animate: (elapsed) => {
          crystal.rotation.y = elapsed * 0.75;
          crystal.position.y = 0.96 + Math.sin(elapsed * 2.0) * 0.05;
          ringA.rotation.z = elapsed * 0.6;
          ringB.rotation.z = -elapsed * 0.9;
          gates.forEach((gate, i) => {
            gate.position.y = 0.36 + Math.sin(elapsed * 2.4 + i * 1.57) * 0.03;
          });
        },
      };
    }

    // --- 7. SERVER CORE (Multi-Blade Server Rack Tower + Orbital Routing Core) ---
    if (kind === "server-core") {
      // 3 stacked server rack blades with separation gaps
      const bladeYs = [0.16, 0.44, 0.72];
      const leds: Mesh[] = [];
      bladeYs.forEach((by, bi) => {
        addPart(new BoxGeometry(1.42, 0.21, 1.06), bi === 2 ? mats.paper : mats.strata, [0, by, 0], { wire: "gold", opacity: 0.85 });
        // Front status LED bar on each blade
        const led = addPart(new BoxGeometry(0.32, 0.045, 0.03), mats.accentGlass, [-0.42, by, 0.545], { wire: "none" });
        leds.push(led);
        // Front ventilation slots
        for (let s = 0; s < 3; s++) {
          addPart(new BoxGeometry(0.14, 0.03, 0.025), mats.darkInk, [0.1 + s * 0.2, by, 0.54], { wire: "none" });
        }
      });

      // Vertical architectural corner bus rails
      const rx = 0.74;
      const rz = 0.56;
      [
        [-rx, -rz],
        [rx, -rz],
        [-rx, rz],
        [rx, rz],
      ].forEach(([x, z]) => {
        addPart(new BoxGeometry(0.05, 0.88, 0.05), mats.goldMetal, [x, 0.46, z], { wire: "none" });
      });

      // Levitating core processor prism + orbital routing ring
      const prismGeom = new OctahedronGeometry(0.26, 0);
      const prism = new Mesh(prismGeom, mats.accentGlass);
      prism.position.y = 1.18;
      g.add(prism);
      const prismWire = new LineSegments(
        new EdgesGeometry(prismGeom),
        new LineBasicMaterial({ color: this.cAccent.clone(), transparent: true, opacity: 0.95 }),
      );
      prism.add(prismWire);
      accentWires.push(prismWire);

      const orbit = new Mesh(new TorusGeometry(0.46, 0.016, 8, 32), mats.goldMetal);
      orbit.position.y = 1.18;
      orbit.rotation.x = Math.PI / 2.2;
      g.add(orbit);

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.64,
        animate: (elapsed) => {
          prism.rotation.y = elapsed * 0.65;
          prism.position.y = 1.18 + Math.sin(elapsed * 1.8) * 0.045;
          orbit.rotation.z = elapsed * 0.55;
          leds.forEach((led, i) => {
            led.scale.x = 0.7 + Math.abs(Math.sin(elapsed * 2.2 + i * 0.9)) * 0.5;
          });
        },
      };
    }

    // --- 8. DATABASE & HYBRID TIMESCALEDB (Stacked Cylindrical Drum + Optional Time-Series Histogram) ---
    if (kind === "database" || kind === "database-hybrid") {
      const isHybrid = kind === "database-hybrid";
      const cx = isHybrid ? -0.26 : 0;
      const r = isHybrid ? 0.48 : 0.56;

      // 3 stacked beveled cylindrical storage platters
      const tierYs = [0.16, 0.42, 0.68];
      tierYs.forEach((ty, ti) => {
        addPart(new CylinderGeometry(r, r, 0.2, 24), ti === 2 ? mats.paper : mats.strata, [cx, ty, 0], { wire: "gold", opacity: ti === 2 ? 0.88 : 0.68 });
      });
      // Luminous accent data ring crowning the drum
      const topRing = new Mesh(new TorusGeometry(r * 0.76, 0.02, 8, 28), mats.accentGlass);
      topRing.rotation.x = Math.PI / 2;
      topRing.position.set(cx, 0.82, 0);
      g.add(topRing);

      const bars: Mesh[] = [];
      if (isHybrid) {
        // Miniature 3D time-series histogram beside the PostgreSQL cylinder
        const heights = [0.22, 0.44, 0.34, 0.62];
        heights.forEach((h, bi) => {
          const bar = addPart(
            new BoxGeometry(0.14, h, 0.16),
            bi === 3 ? mats.accentGlass : mats.cobaltGlass,
            [0.48, h * 0.5 + 0.02, -0.32 + bi * 0.22],
            { wire: bi === 3 ? "accent" : "gold", opacity: 0.78 },
          );
          bars.push(bar);
        });
      }

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.18,
        animate: (elapsed) => {
          topRing.position.y = 0.82 + Math.sin(elapsed * 2.0) * 0.025;
          bars.forEach((b, i) => {
            b.scale.y = 0.88 + Math.sin(elapsed * 2.1 + i * 0.85) * 0.14;
          });
        },
      };
    }

    // --- 9. AI / ML ENGINE (3D Neural Lattice + Rotating Faceted Inference Core) ---
    if (kind === "ai-ml") {
      // Lower 3x3 tensor grid platform
      addPart(new BoxGeometry(1.18, 0.1, 0.92), mats.paper, [0, 0.08, 0], { wire: "gold", opacity: 0.8 });

      // 6 peripheral neural nodes arranged in a spatial ring connected by synaptic filaments
      const corePos = new Vector3(0, 0.74, 0);
      const synapsePts: Vector3[] = [];
      const satellites: Mesh[] = [];
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const sx = Math.cos(ang) * 0.52;
        const sz = Math.sin(ang) * 0.42;
        const sy = 0.34 + (i % 2) * 0.18;
        const sat = addPart(new OctahedronGeometry(0.085, 0), i % 2 === 0 ? mats.cobaltGlass : mats.paper, [sx, sy, sz], { wire: "gold", opacity: 0.82 });
        satellites.push(sat);
        synapsePts.push(new Vector3(sx, sy, sz), corePos.clone());
      }
      const synapses = new LineSegments(
        new BufferGeometry().setFromPoints(synapsePts),
        new LineBasicMaterial({ color: this.cAccent.clone(), transparent: true, opacity: 0.65 }),
      );
      g.add(synapses);
      accentWires.push(synapses);

      // Faceted icosahedral AI inference core + orbiting token ring
      const coreGeom = new IcosahedronGeometry(0.28, 0);
      const core = new Mesh(coreGeom, mats.accentGlass);
      core.position.copy(corePos);
      g.add(core);
      const coreWire = new LineSegments(
        new EdgesGeometry(coreGeom),
        new LineBasicMaterial({ color: this.cAccent.clone(), transparent: true, opacity: 0.96 }),
      );
      core.add(coreWire);
      accentWires.push(coreWire);

      const tokenRing = new Mesh(new TorusGeometry(0.46, 0.015, 8, 28), mats.goldMetal);
      tokenRing.position.copy(corePos);
      tokenRing.rotation.x = Math.PI / 2.4;
      g.add(tokenRing);

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.36,
        animate: (elapsed) => {
          core.rotation.y = elapsed * 0.7;
          core.rotation.x = elapsed * 0.35;
          tokenRing.rotation.z = -elapsed * 0.8;
          satellites.forEach((sat, i) => {
            sat.rotation.y = elapsed * 0.9 + i;
          });
        },
      };
    }

    // --- 10. ANALYTICS & BI (3D Isometric Bar-Chart Columns + Floating Trendline + Gauge) ---
    if (kind === "analytics-bi") {
      // Back grid backdrop slab
      addPart(new BoxGeometry(1.36, 0.78, 0.06), mats.paper, [0, 0.42, -0.44], { wire: "gold", opacity: 0.68 });

      // 4 stepped 3D KPI bar columns
      const barHeights = [0.28, 0.48, 0.38, 0.72];
      const barMeshes: Mesh[] = [];
      const trendPts: Vector3[] = [];
      barHeights.forEach((h, i) => {
        const bx = -0.45 + i * 0.3;
        const bar = addPart(
          new BoxGeometry(0.2, h, 0.24),
          i === 3 ? mats.accentGlass : i % 2 === 0 ? mats.cobaltGlass : mats.paper,
          [bx, h * 0.5 + 0.02, 0.08],
          { wire: i === 3 ? "accent" : "gold", opacity: 0.85 },
        );
        barMeshes.push(bar);
        trendPts.push(new Vector3(bx, h + 0.18, 0.08));
      });

      // Floating KPI trendline polyline above bars
      const trendLine = new Line(
        new BufferGeometry().setFromPoints(trendPts),
        new LineBasicMaterial({ color: this.cAccent.clone(), transparent: true, opacity: 0.95 }),
      );
      g.add(trendLine);

      // Trendline peak dot
      const peakDot = addPart(new SphereGeometry(0.055, 10, 10), mats.accentGlass, [0.45, 0.9, 0.08], { wire: "none" });

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.24,
        animate: (elapsed) => {
          barMeshes.forEach((bar, i) => {
            bar.scale.y = 0.92 + Math.sin(elapsed * 1.9 + i * 0.75) * 0.09;
          });
          peakDot.position.y = 0.9 + Math.sin(elapsed * 2.4) * 0.035;
        },
      };
    }

    // --- 1b. MOBILE APP (Dedicated Kotlin / Jetpack Compose Smartphone Monolith) ---
    if (kind === "mobile-app") {
      const phone = new Group();
      phone.position.set(0, 0.52, 0);
      phone.rotation.y = -0.22;
      phone.rotation.x = -0.1;
      g.add(phone);
      addPart(new BoxGeometry(0.54, 0.96, 0.08), mats.paper, [0, 0, 0], { target: phone });
      addPart(new BoxGeometry(0.46, 0.8, 0.025), mats.cobaltGlass, [0, 0.01, 0.045], { wire: "accent", opacity: 0.78, target: phone });
      // Material 3 floating cards & slider inside the mobile screen
      addPart(new BoxGeometry(0.36, 0.18, 0.02), mats.paper, [0, 0.22, 0.065], { wire: "gold", opacity: 0.55, target: phone });
      addPart(new BoxGeometry(0.36, 0.16, 0.02), mats.paper, [0, -0.02, 0.065], { wire: "gold", opacity: 0.55, target: phone });
      const toggle = addPart(new BoxGeometry(0.18, 0.08, 0.025), mats.accentGlass, [0, -0.24, 0.068], { wire: "accent", opacity: 0.85, target: phone });

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.24,
        animate: (elapsed) => {
          phone.position.y = 0.52 + Math.sin(elapsed * 2.0) * 0.03;
          toggle.position.x = Math.sin(elapsed * 1.9) * 0.05;
        },
      };
    }

    // --- 11b. CI/CD & DEVOPS (Docker Shipping Containers + Automated Pipeline Ring) ---
    if (kind === "cicd-devops") {
      // 3 stacked Docker container modules
      addPart(new BoxGeometry(0.44, 0.26, 0.34), mats.cobaltGlass, [-0.26, 0.15, -0.12], { wire: "gold", opacity: 0.82 });
      addPart(new BoxGeometry(0.44, 0.26, 0.34), mats.paper, [0.24, 0.15, -0.12], { wire: "gold", opacity: 0.82 });
      addPart(new BoxGeometry(0.46, 0.26, 0.34), mats.accentGlass, [0, 0.44, -0.12], { wire: "accent", opacity: 0.9 });

      // Automated CI/CD pipeline orbital ring + 3 stage nodes (Build -> Test -> Deploy)
      const pipeRing = new Mesh(new TorusGeometry(0.48, 0.02, 8, 28), mats.goldMetal);
      pipeRing.rotation.x = Math.PI / 2;
      pipeRing.position.set(0, 0.72, 0.08);
      g.add(pipeRing);

      const stagePivot = new Group();
      stagePivot.position.set(0, 0.72, 0.08);
      g.add(stagePivot);
      for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2;
        addPart(
          new BoxGeometry(0.11, 0.11, 0.11),
          s === 0 ? mats.accentGlass : s === 1 ? mats.emeraldGlass : mats.cobaltGlass,
          [Math.cos(ang) * 0.48, 0, Math.sin(ang) * 0.48],
          { wire: "gold", opacity: 0.85, target: stagePivot },
        );
      }

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.18,
        animate: (elapsed) => {
          stagePivot.rotation.y = elapsed * 0.9;
        },
      };
    }

    // --- 11c. TESTING & QA / OPENAPI (Verification Bench + Spec Scroll + Check Prism) ---
    if (kind === "testing-qa") {
      // OpenAPI / Swagger specification slab
      addPart(new BoxGeometry(0.92, 0.64, 0.07), mats.paper, [-0.14, 0.36, -0.16], { rot: [-0.12, 0.14, 0], wire: "gold", opacity: 0.85 });
      for (let row = 0; row < 3; row++) {
        addPart(new BoxGeometry(0.62, 0.06, 0.02), row === 0 ? mats.emeraldGlass : mats.strata, [-0.14, 0.5 - row * 0.14, -0.11], { rot: [-0.12, 0.14, 0], wire: "none" });
      }
      // Floating test-suite pass prism
      const checkPrism = addPart(new OctahedronGeometry(0.2, 0), mats.emeraldGlass, [0.46, 0.48, 0.18], { wire: "accent", opacity: 0.92 });
      const checkRing = new Mesh(new TorusGeometry(0.32, 0.014, 8, 24), mats.goldMetal);
      checkRing.position.set(0.46, 0.48, 0.18);
      checkRing.rotation.x = Math.PI / 2.2;
      g.add(checkRing);

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.12,
        animate: (elapsed) => {
          checkPrism.rotation.y = elapsed * 0.8;
          checkPrism.position.y = 0.48 + Math.sin(elapsed * 2.2) * 0.035;
          checkRing.rotation.z = -elapsed * 0.65;
        },
      };
    }

    // --- 11d. MAPS & GEOLOCATION (Leaflet Topographic Map + Floating Location Pin + Route) ---
    if (kind === "maps-geo") {
      // Topographic map slab
      addPart(new BoxGeometry(1.32, 0.1, 0.96), mats.paper, [0, 0.08, 0], { wire: "gold", opacity: 0.85 });
      addPart(new BoxGeometry(1.18, 0.025, 0.82), mats.cobaltGlass, [0, 0.14, 0], { wire: "gold", opacity: 0.48 });

      // Route polyline across the map
      const routePts = [
        new Vector3(-0.46, 0.18, 0.24),
        new Vector3(-0.12, 0.18, -0.06),
        new Vector3(0.22, 0.18, 0.08),
        new Vector3(0.46, 0.18, -0.22),
      ];
      const routeLine = new Line(
        new BufferGeometry().setFromPoints(routePts),
        new LineBasicMaterial({ color: this.cAccent.clone(), transparent: true, opacity: 0.95 }),
      );
      g.add(routeLine);

      // Floating 3D geolocation pin
      const pin = new Group();
      pin.position.set(0.18, 0.62, -0.04);
      g.add(pin);
      addPart(new ConeGeometry(0.14, 0.34, 12), mats.accentGlass, [0, -0.14, 0], { rot: [Math.PI, 0, 0], wire: "accent", opacity: 0.92, target: pin });
      addPart(new SphereGeometry(0.14, 12, 10), mats.accentGlass, [0, 0.08, 0], { wire: "gold", opacity: 0.72, target: pin });

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.18,
        animate: (elapsed) => {
          pin.position.y = 0.62 + Math.sin(elapsed * 2.4) * 0.055;
          pin.rotation.y = elapsed * 0.6;
        },
      };
    }

    // --- 11e. CLOUD / NETLIFY / AZURE CDN (Layered Cloud Platform + Uplink Spires) ---
    if (kind === "cloud-azure") {
      // Layered cloud terrace
      addPart(new CylinderGeometry(0.56, 0.64, 0.18, 6), mats.paper, [0, 0.12, 0], { wire: "gold", opacity: 0.85 });
      addPart(new CylinderGeometry(0.36, 0.42, 0.16, 6), mats.cobaltGlass, [0, 0.3, 0], { wire: "accent", opacity: 0.82 });
      // 3 CDN / Edge uplink spires
      const spires: Mesh[] = [];
      for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + 0.4;
        const sp = addPart(new CylinderGeometry(0.035, 0.05, 0.38, 8), mats.accentGlass, [Math.cos(ang) * 0.32, 0.46, Math.sin(ang) * 0.32], { wire: "none" });
        spires.push(sp);
      }
      const cdnHalo = new Mesh(new TorusGeometry(0.54, 0.015, 8, 28), mats.goldMetal);
      cdnHalo.rotation.x = Math.PI / 2;
      cdnHalo.position.y = 0.62;
      g.add(cdnHalo);

      return {
        meshGroup: g,
        wires,
        accentWires,
        topOffset: 1.14,
        animate: (elapsed) => {
          cdnHalo.position.y = 0.62 + Math.sin(elapsed * 2.0) * 0.035;
          cdnHalo.rotation.z = elapsed * 0.55;
          spires.forEach((sp, i) => {
            sp.scale.y = 0.85 + Math.sin(elapsed * 2.5 + i * 1.4) * 0.18;
          });
        },
      };
    }

    // --- 12. EXTERNAL GATEWAY (Stripe Payment Card Slab + Firebase Broadcast Beacon) ---
    // Angled Stripe payment card monolith
    const card = new Group();
    card.position.set(-0.28, 0.42, 0.06);
    card.rotation.y = 0.22;
    card.rotation.x = -0.14;
    g.add(card);
    addPart(new BoxGeometry(0.86, 0.54, 0.06), mats.paper, [0, 0, 0], { target: card });
    addPart(new BoxGeometry(0.86, 0.1, 0.066), mats.darkInk, [0, 0.12, 0], { wire: "none", target: card });
    addPart(new BoxGeometry(0.18, 0.14, 0.02), mats.goldMetal, [-0.24, -0.06, 0.04], { wire: "none", target: card });

    // Firebase webhook / notification beacon spire
    addPart(new CylinderGeometry(0.14, 0.22, 0.22, 8), mats.strata, [0.46, 0.12, -0.08], { wire: "gold", opacity: 0.75 });
    const spire = addPart(new ConeGeometry(0.14, 0.42, 6), mats.accentGlass, [0.46, 0.46, -0.08], { wire: "accent", opacity: 0.92 });
    const pulseRing = new Mesh(new TorusGeometry(0.24, 0.015, 8, 24), mats.accentGlass);
    pulseRing.rotation.x = Math.PI / 2;
    pulseRing.position.set(0.46, 0.52, -0.08);
    g.add(pulseRing);

    return {
      meshGroup: g,
      wires,
      accentWires,
      topOffset: 1.18,
      animate: (elapsed) => {
        card.position.y = 0.42 + Math.sin(elapsed * 1.8) * 0.025;
        spire.rotation.y = elapsed * 0.7;
        const u = (elapsed * 0.65) % 1;
        const sc = 0.6 + u * 1.1;
        pulseRing.scale.set(sc, sc, 1);
        pulseRing.position.y = 0.48 + u * 0.22;
      },
    };
  }

  zoomBy(delta: number) {
    this.zoomOffset = clamp(this.zoomOffset + delta, -2.6, 3.2);
    this.resize();
  }

  isExploded(): boolean {
    return this.exploded;
  }

  setExploded(val: boolean) {
    if (this.exploded === val) return;
    this.exploded = val;
    this.targetPitch = val ? 0.44 : this.defaultPitch;
    this.targetLook.set(0, val ? 1.15 : 0.56, 0);
    if (this.reducedMotion.matches || this.externalPaused) {
      this.explodeMix = val ? 1 : 0;
      this.pitch = this.targetPitch;
      this.lookTarget.copy(this.targetLook);
      this.updateLayoutGeometry();
      this.renderFrame();
    }
  }

  toggleExplode(): boolean {
    this.setExploded(!this.exploded);
    return this.exploded;
  }

  getFocusedIndex(): number {
    return this.focusedIdx;
  }

  getFaultNode(): number {
    return this.faultIdx;
  }

  setFaultNode(idx: number) {
    this.stopSequence(true);
    this.faultIdx = idx >= 0 && idx < this.rigs.length ? idx : -1;
    if (this.faultIdx >= 0) {
      const rig = this.rigs[this.faultIdx];
      rig.tracePulse = 1.0;
      this.triggerFloorRipple(rig.currentPos.x, rig.currentPos.z);
    }
    this.applyHighlight();
    if (this.reducedMotion.matches || this.externalPaused) this.renderFrame();
  }

  setNodeGlow(idx: number, level: number) {
    if (idx < 0 || idx >= this.rigs.length) return;
    this.nodeGlow.set(idx, clamp(level, 0, 1));
    const rig = this.rigs[idx];
    rig.tracePulse = 0.55;
    this.applyHighlight();
  }

  /**
   * Plays a rejected request that reaches the gatekeeper and bounces back (401/403/quorum lock).
   */
  playRejection(fromIdx: number, toIdx: number, onComplete?: () => void) {
    this.playSequence(
      [
        { from: fromIdx, to: toIdx, duration: 0.72 },
        { from: toIdx, to: fromIdx, duration: 0.72 },
      ],
      { onComplete },
    );
  }

  resetView() {
    this.stopSequence(true);
    this.faultIdx = -1;
    this.zoomOffset = 0;
    this.focusedIdx = -1;
    this.hoveredIdx = -1;
    this.targetYaw = this.defaultYaw;
    this.targetPitch = this.exploded ? 0.44 : this.defaultPitch;
    this.targetRadius = this.defaultRadius;
    this.targetLook.set(0, this.exploded ? 1.15 : 0.56, 0);
    this.resize();
    this.applyHighlight();
    this.onHover?.(null);
    this.onFocusChange?.(-1, null);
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
    this.stopSequence(true);
    this.focusedIdx = idx;
    this.hoveredIdx = idx;
    const rig = this.rigs[idx];
    const p = rig.currentPos;
    this.targetLook.set(clamp(p.x * 0.48, -2.2, 2.2), clamp(p.y + 0.24, 0.45, 2.35), clamp(p.z * 0.48, -1.5, 1.5));
    this.targetYaw = clamp(this.defaultYaw + (p.x < -0.5 ? -0.18 : p.x > 0.5 ? 0.2 : 0), -0.65, 1.45);
    this.targetPitch = clamp(this.exploded ? 0.46 : 0.58, 0.26, 1.12);
    this.traceFrom(idx);
    this.applyHighlight();
    this.onHover?.(this.nodes[idx]);
    this.onFocusChange?.(idx, this.nodes[idx]);
    if (this.reducedMotion.matches || this.externalPaused) {
      this.yaw = this.targetYaw;
      this.pitch = this.targetPitch;
      this.radius = this.targetRadius;
      this.lookTarget.copy(this.targetLook);
      this.renderFrame();
    }
  }

  /**
   * Choreographed step-by-step causal sequence playback (e.g. "Turn on light":
   * Next.js -> FastAPI -> Raspberry Pi 4 -> FastAPI -> PostgreSQL -> Android).
   */
  playSequence(steps: Arch3DSequenceStep[], callbacks?: Arch3DSequenceCallbacks) {
    if (!steps.length) return;
    this.stopSequence(true);
    this.focusedIdx = -1;
    this.hoveredIdx = -1;
    this.activeSeq = {
      steps,
      stepIdx: -1,
      stepStart: this.elapsed,
      from: steps[0].from,
      to: steps[0].to,
      conduitIdx: -1,
      callbacks,
    };
    this.advanceSequenceStep(0);
  }

  stopSequence(silent = false) {
    if (!this.activeSeq) return;
    const cb = this.activeSeq.callbacks;
    this.activeSeq = null;
    this.traceWaves = [];
    this.applyHighlight();
    if (!silent) cb?.onComplete?.();
  }

  private advanceSequenceStep(nextIdx: number) {
    if (!this.activeSeq) return;
    if (nextIdx >= this.activeSeq.steps.length) {
      const cb = this.activeSeq.callbacks;
      this.activeSeq = null;
      this.applyHighlight();
      cb?.onComplete?.();
      return;
    }
    const step = this.activeSeq.steps[nextIdx];
    this.activeSeq.stepIdx = nextIdx;
    this.activeSeq.stepStart = this.elapsed;
    this.activeSeq.from = step.from;
    this.activeSeq.to = step.to;

    // Locate matching conduit (forward or reverse!)
    let cIdx = -1;
    let reverse = false;
    for (let i = 0; i < this.conduits.length; i++) {
      const c = this.conduits[i];
      if (c.from === step.from && c.to === step.to) {
        cIdx = i;
        reverse = false;
        break;
      }
      if (c.from === step.to && c.to === step.from) {
        cIdx = i;
        reverse = true;
        break;
      }
    }
    this.activeSeq.conduitIdx = cIdx;

    const fromRig = this.rigs[step.from];
    const toRig = this.rigs[step.to];
    if (fromRig) {
      fromRig.tracePulse = 1.0;
      this.triggerFloorRipple(fromRig.currentPos.x, fromRig.currentPos.z);
    }
    if (fromRig && toRig) {
      const mx = (fromRig.currentPos.x + toRig.currentPos.x) * 0.5;
      const my = (fromRig.currentPos.y + toRig.currentPos.y) * 0.5 + 0.25;
      const mz = (fromRig.currentPos.z + toRig.currentPos.z) * 0.5;
      this.targetLook.set(clamp(mx * 0.42, -2.0, 2.0), clamp(my, 0.45, 2.2), clamp(mz * 0.42, -1.6, 1.6));
    }

    const dur = step.duration ?? 1.45;
    this.traceWaves = [];
    if (cIdx >= 0) {
      this.traceWaves.push({
        conduitIdx: cIdx,
        reverse,
        startTime: this.elapsed + 0.08,
        duration: Math.max(0.55, dur * 0.62),
        targetNode: step.to,
        pulsed: false,
      });
    } else if (toRig) {
      toRig.tracePulse = 1.0;
    }

    this.applyHighlight();
    this.activeSeq.callbacks?.onStep?.(nextIdx, step);
    if (this.reducedMotion.matches || this.externalPaused) {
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

  private computeConduitPoints(fromIdx: number, toIdx: number, a: Vector3, b: Vector3, t: number, out: Vector3[]) {
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const ay = a.y + 0.1;
    const by = b.y + 0.1;
    const shrink = 1 - t * 0.38;

    if (Math.abs(dx) >= Math.abs(dz)) {
      const dir = dx >= 0 ? 1 : -1;
      const aOff = this.rigs[fromIdx].bw * 0.56 * shrink;
      const bOff = this.rigs[toIdx].bw * 0.56 * shrink;
      const midX = (a.x + b.x) * 0.5;
      out[0].set(a.x + dir * aOff, ay, a.z);
      out[1].set(midX, ay, a.z);
      out[2].set(midX, by, b.z);
      out[3].set(b.x - dir * bOff, by, b.z);
    } else {
      const dir = dz >= 0 ? 1 : -1;
      const aOff = this.rigs[fromIdx].bd * 0.58 * shrink;
      const bOff = this.rigs[toIdx].bd * 0.58 * shrink;
      const midZ = (a.z + b.z) * 0.5;
      out[0].set(a.x, ay, a.z + dir * aOff);
      out[1].set(a.x, ay, midZ);
      out[2].set(b.x, by, midZ);
      out[3].set(b.x, by, b.z - dir * bOff);
    }
  }

  private triggerFloorRipple(worldX: number, worldZ: number) {
    const u = clamp(worldX / 16.8 + 0.5, 0.08, 0.92);
    const v = clamp(-worldZ / 11.4 + 0.5, 0.08, 0.92);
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
        (d.mesh.material as MeshStandardMaterial).opacity = t * 0.08;
        (d.frame.material as LineBasicMaterial).opacity = t * 0.38;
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
      const topY = Math.max(0.05, rig.currentPos.y - 0.14);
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
      this.computeConduitPoints(c.from, c.to, a, b, t, c.points);

      const lAttr = c.line.geometry.attributes.position as BufferAttribute;
      for (let i = 0; i < 4; i++) {
        lAttr.setXYZ(i, c.points[i].x, c.points[i].y, c.points[i].z);
      }
      lAttr.needsUpdate = true;

      const pAttr = c.ports.geometry.attributes.position as BufferAttribute;
      pAttr.setXYZ(0, c.points[0].x, c.points[0].y, c.points[0].z);
      pAttr.setXYZ(1, c.points[3].x, c.points[3].y, c.points[3].z);
      pAttr.needsUpdate = true;

      c.mid.set(
        (c.points[1].x + c.points[2].x) * 0.5,
        (c.points[1].y + c.points[2].y) * 0.5 + 0.16,
        (c.points[1].z + c.points[2].z) * 0.5,
      );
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
    if (this.activeSeq) return;
    if (this.hoveredIdx === idx) return;
    this.hoveredIdx = idx;
    this.applyHighlight();
    if (idx >= 0) {
      this.onHover?.(this.nodes[idx]);
    } else if (this.focusedIdx >= 0) {
      this.onHover?.(this.nodes[this.focusedIdx]);
    } else {
      this.onHover?.(null);
    }
    if (this.reducedMotion.matches) this.renderFrame();
  }

  private applyHighlight() {
    const seq = this.activeSeq;
    const h = seq ? -1 : this.hoveredIdx >= 0 ? this.hoveredIdx : this.focusedIdx;
    const connected = new Set<number>();
    if (seq) {
      connected.add(seq.from);
      connected.add(seq.to);
    } else if (h >= 0) {
      connected.add(h);
      this.conduits.forEach((c) => {
        if (c.from === h) connected.add(c.to);
        if (c.to === h) connected.add(c.from);
      });
    }

    const hasFocus = !!seq || h >= 0;
    this.rigs.forEach((rig, idx) => {
      const lbl = this.nodeLabels[idx];
      const isFault = idx === this.faultIdx;
      const isSelf = isFault || (seq ? idx === seq.from || idx === seq.to : idx === h);
      const isAdj = connected.has(idx);
      const dimmed = !isFault && hasFocus && !isAdj;
      const glow = this.nodeGlow.get(idx);
      rig.targetLift = isFault ? -0.06 : isSelf ? 0.24 : isAdj ? 0.07 : glow !== undefined ? glow * 0.14 : 0;

      const footMat = rig.footprint.material as LineBasicMaterial;
      footMat.color.copy(isFault || isSelf ? this.cAccent : rig.isCore ? this.cAccent : this.cGold);
      footMat.opacity = isFault ? 0.96 : isSelf ? 0.88 : dimmed ? 0.12 : rig.isCore ? 0.45 : 0.26;

      rig.wires.forEach((w) => {
        const m = w.material as LineBasicMaterial;
        if (isFault) {
          m.color.copy(this.cAccent);
          m.opacity = 0.95;
        } else if (isSelf) {
          m.color.copy(this.cAccent);
          m.opacity = 1;
        } else if (isAdj) {
          m.color.copy(this.cCream);
          m.opacity = 0.92;
        } else if (dimmed) {
          m.color.copy(this.cDim);
          m.opacity = 0.24;
        } else {
          m.color.copy(this.cGold);
          m.opacity = glow !== undefined ? 0.42 + glow * 0.56 : rig.isCore ? 0.86 : 0.74;
        }
      });

      rig.accentWires.forEach((w) => {
        const m = w.material as LineBasicMaterial;
        m.color.copy(this.cAccent);
        m.opacity = isFault ? 0.98 : dimmed ? 0.2 : glow !== undefined ? 0.22 + glow * 0.78 : 0.94;
      });

      lbl.classList.toggle("is-hot", isSelf && !isFault);
      lbl.classList.toggle("is-fault", isFault);
      lbl.classList.toggle("is-dim", dimmed);
    });

    this.conduits.forEach((c, idx) => {
      const mat = c.line.material as LineBasicMaterial;
      const touchesFault = this.faultIdx >= 0 && (c.from === this.faultIdx || c.to === this.faultIdx);
      const isHot = !touchesFault && (seq ? idx === seq.conduitIdx : h >= 0 && (c.from === h || c.to === h));
      const dimmed = touchesFault || (hasFocus && !isHot);
      mat.color.copy(touchesFault ? this.cAccent : isHot ? this.cAccent : dimmed ? this.cDim : this.cGold);
      mat.opacity = touchesFault ? 0.24 : isHot ? 0.96 : dimmed ? 0.14 : 0.48;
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
      const touchesFault = this.faultIdx >= 0 && (c.from === this.faultIdx || c.to === this.faultIdx);
      const wave = activeWaveByConduit.get(i);
      const isHot = !touchesFault && (!!wave || (h >= 0 && (c.from === h || c.to === h)));
      const dimmed = touchesFault || (!wave && h >= 0 && !isHot);
      const speed = touchesFault ? 0.0 : isHot ? 0.62 : 0.28;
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
            : (isHot ? 1.0 : 0.75) * Math.sin(u * Math.PI);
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
    const fit = Math.max(1, 1.18 / Math.max(0.72, aspect));
    const frustum = (this.nodes.length >= 6 ? 6.45 : 5.75) * fit * (1 + this.zoomOffset * 0.09);
    this.camera.left = -frustum * aspect;
    this.camera.right = frustum * aspect;
    this.camera.top = frustum;
    this.camera.bottom = -frustum;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(rect.width, rect.height, false);
    this.renderFrame();
  }

  private updateCamera() {
    const yaw = this.yaw;
    const pitch = this.pitch;
    const radius = this.radius;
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
    const bottomReserve = compact ? 14 : 38;
    const gap = compact ? 5 : 6;
    const edge = compact ? 6 : 8;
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
    const maxIters = compact ? 28 : 12;
    for (let iter = 0; iter < maxIters; iter++) {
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
          // On narrow mobile viewports, prefer vertical separation so labels don't jam against side edges.
          const preferHorizontal = compact ? pushX * 1.45 < pushY : pushX < pushY;
          if (preferHorizontal) {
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

    // Advance choreographed scenario sequence timer
    if (this.activeSeq) {
      const curStep = this.activeSeq.steps[this.activeSeq.stepIdx];
      const dur = curStep?.duration ?? 1.45;
      if (this.elapsed - this.activeSeq.stepStart >= dur) {
        this.advanceSequenceStep(this.activeSeq.stepIdx + 1);
      }
    }

    // Floor ripple shader clock
    const rAge = this.elapsed - this.rippleStart;
    this.floorMat.uniforms.uRippleTime.value = rAge >= 0 && rAge < 1.65 ? rAge : -1.0;

    // Smooth hover lift + trace pulse + domain-specific sculpture animations
    const liftEase = Math.min(1, dt * 9.5);
    const hotIdx = this.hoveredIdx >= 0 ? this.hoveredIdx : this.focusedIdx;
    this.rigs.forEach((rig, idx) => {
      rig.lift += (rig.targetLift - rig.lift) * liftEase;
      if (rig.tracePulse > 0.001) {
        rig.tracePulse = Math.max(0, rig.tracePulse - dt * 1.9);
      }
      const coreFloat = rig.isCore ? Math.sin(this.elapsed * 1.35) * 0.035 : 0;
      const pulseLift = Math.sin(rig.tracePulse * Math.PI) * 0.22;
      const yPos = rig.currentPos.y + rig.lift + pulseLift + coreFloat;
      rig.group.position.y = yPos;
      const heightRatio = clamp(yPos / 2.6, 0.12, 1.0);
      rig.shadowMat.uniforms.uOpacity.value = (rig.isCore ? 0.24 : 0.17) * (1.0 - heightRatio * 0.45);
      const sScale = 1.0 - rig.lift * 0.26;
      rig.shadowMesh.scale.set(sScale, 1, sScale);
      rig.animate?.(this.elapsed, idx === hotIdx);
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

      // Smooth constrained isometric orbit while dragging
      this.targetYaw = clamp(this.targetYaw - dx * 0.0068, this.defaultYaw - 1.25, this.defaultYaw + 1.25);
      this.targetPitch = clamp(this.targetPitch + dy * 0.0052, 0.24, 1.12);

      if (this.reducedMotion.matches || this.externalPaused) {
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
