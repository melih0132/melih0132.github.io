import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  LinearFilter,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
} from "three";

export interface OceanDepthPalette {
  accent?: string;
  gold?: string;
  cream?: string;
}

export type OceanDepthView = "angled" | "low" | "top";

export interface OceanDepth3DOptions {
  palette?: OceanDepthPalette;
  onViewChange?: (view: OceanDepthView) => void;
}

const MAX_RIPPLES = 6;

const SURFACE_VERT = /* glsl */ `
  uniform float uTime;
  uniform vec4 uRipples[${MAX_RIPPLES}]; // xy = uv center, z = age (<0 inactive), w = strength
  varying vec2 vUv;
  varying float vElev;
  varying float vSlope;

  float sampleHeight(vec2 p, vec2 uv) {
    float h = 0.0;
    h += sin(p.x * 2.1 + uTime * 1.05) * cos(p.y * 1.9 + uTime * 0.82) * 0.048;
    h += sin((p.x * 1.4 - p.y * 1.7) * 2.2 - uTime * 1.35) * 0.024;
    h += cos(p.x * 4.5 + p.y * 3.8 + uTime * 1.75) * 0.009;

    for (int i = 0; i < ${MAX_RIPPLES}; i++) {
      vec4 rp = uRipples[i];
      if (rp.z >= 0.0 && rp.z < 2.6) {
        vec2 diff = (uv - rp.xy) * vec2(1.55, 1.0);
        float d = length(diff);
        float front = rp.z * 0.52;
        float wave = sin((d - front) * 34.0);
        float ringEnv = exp(-abs(d - front) * 9.5);
        float fade = (1.0 - smoothstep(0.35, 2.55, rp.z)) * rp.w;
        h += wave * ringEnv * fade * 0.095;
      }
    }
    return h;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float h = sampleHeight(pos.xy, uv);
    float eps = 0.04;
    float hx = sampleHeight(pos.xy + vec2(eps, 0.0), uv + vec2(0.012, 0.0));
    float hy = sampleHeight(pos.xy + vec2(0.0, eps), uv + vec2(0.0, 0.012));

    pos.z += h;
    vElev = h;
    vSlope = length(vec2(hx - h, hy - h)) / eps;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const SURFACE_FRAG = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec3 uGold;
  uniform vec3 uAccent;
  uniform vec3 uCream;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;
  varying float vElev;
  varying float vSlope;

  void main() {
    // Subtle refraction UV bend proportional to wave elevation
    vec2 refrUv = clamp(vUv + vec2(vElev * 0.035, -vElev * 0.025), 0.002, 0.998);
    vec4 tex = texture2D(uTex, refrUv);

    // Architectural blueprint surface grid
    vec2 gridUv = vUv * vec2(28.0, 16.0);
    vec2 gd = abs(fract(gridUv - 0.5) - 0.5) / max(vec2(0.0001), fwidth(gridUv));
    float grid = 1.0 - smoothstep(0.0, 1.2, min(gd.x, gd.y));

    // Organic caustic shimmer along wave crests & slopes
    float caustic = sin(vUv.x * 26.0 + uTime * 1.1 + vElev * 16.0) *
                    cos(vUv.y * 18.0 - uTime * 0.9 - vElev * 14.0);
    caustic = smoothstep(0.55, 0.98, caustic) * 0.11;

    float crest = smoothstep(0.015, 0.095, vElev);
    float spec = smoothstep(0.18, 0.85, vSlope);

    vec3 tint = mix(uGold, uAccent, clamp(crest * 0.6, 0.0, 1.0));
    vec3 highlight = mix(tint, uCream, spec * 0.45);

    vec3 col = tex.rgb
      + tint * (grid * 0.055 + caustic)
      + highlight * (crest * 0.14 + spec * 0.12);

    // Depth edge fade into the dark basin
    vec2 p = (vUv - 0.5) * 2.0;
    float vig = 1.0 - smoothstep(0.75, 1.42, length(p));
    col *= mix(0.58, 1.0, vig);

    // Make dark water slightly translucent so submerged bathymetry bed & particles peek through
    float lum = dot(tex.rgb, vec3(0.299, 0.587, 0.114));
    float alpha = mix(0.84, 0.99, smoothstep(0.03, 0.22, lum)) * uOpacity;

    gl_FragColor = vec4(col, alpha);
  }
`;

const BED_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const BED_FRAG = /* glsl */ `
  uniform vec3 uGold;
  uniform vec3 uAccent;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float radial = 1.0 - smoothstep(0.45, 1.15, length(p * vec2(0.85, 1.05)));
    if (radial < 0.01) discard;

    // Fine bathymetry grid
    vec2 gUv = vUv * vec2(22.0, 13.0);
    vec2 gD = abs(fract(gUv - 0.5) - 0.5) / max(vec2(0.0001), fwidth(gUv));
    float grid = 1.0 - smoothstep(0.0, 1.25, min(gD.x, gD.y));

    // Topographic depth contour rings
    float d = length(p * vec2(1.25, 0.9)) + sin(p.x * 2.6 + uTime * 0.18) * 0.08 + cos(p.y * 2.4 - uTime * 0.15) * 0.08;
    float contour = 1.0 - smoothstep(0.0, 0.032, abs(fract(d * 3.5) - 0.5));

    vec3 col = mix(uGold, uAccent, contour * 0.45);
    float alpha = (grid * 0.11 + contour * 0.15) * radial;
    if (alpha < 0.006) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;

const PARTICLE_VERT = /* glsl */ `
  attribute float aScale;
  attribute float aPhase;
  uniform float uTime;
  varying float vAlpha;
  varying float vWarm;

  void main() {
    vec3 p = position;
    p.x += sin(uTime * 0.35 + aPhase) * 0.14;
    p.y += cos(uTime * 0.28 + aPhase * 1.3) * 0.10;
    p.z += sin(uTime * 0.55 + aPhase * 0.7) * 0.05;

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = clamp((aScale * 18.0) / max(0.8, -mvPos.z), 2.0, 6.5);
    vAlpha = 0.28 + 0.42 * (0.5 + 0.5 * sin(uTime * 1.1 + aPhase));
    vWarm = step(0.65, fract(aPhase * 0.37));
  }
`;

const PARTICLE_FRAG = /* glsl */ `
  uniform vec3 uGold;
  uniform vec3 uAccent;
  uniform vec3 uCream;
  varying float vAlpha;
  varying float vWarm;

  void main() {
    vec2 p = abs(gl_PointCoord - 0.5);
    float d = max(p.x, p.y);
    if (d > 0.42) discard;
    vec3 col = mix(uGold, mix(uAccent, uCream, 0.35), vWarm);
    gl_FragColor = vec4(col, vAlpha * (1.0 - smoothstep(0.22, 0.42, d)));
  }
`;

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

const VIEW_PRESETS: Record<OceanDepthView, { tiltX: number; camY: number; camZ: number }> = {
  angled: { tiltX: -0.34, camY: -0.56, camZ: 2.38 },
  low: { tiltX: -0.58, camY: -0.92, camZ: 2.15 },
  top: { tiltX: -0.10, camY: -0.14, camZ: 2.48 },
};

export class OceanDepth3D {
  private sourceCanvas: HTMLCanvasElement;
  private renderer: WebGLRenderer;
  private scene: Scene;
  private camera: PerspectiveCamera;
  private texture: CanvasTexture;
  private surfaceMat: ShaderMaterial;
  private surfaceMesh: Mesh;
  private bedMat: ShaderMaterial;
  private bedMesh: Mesh;
  private frameLines: LineSegments;
  private particleMat: ShaderMaterial;
  private particles: Points;

  private cAccent: Color;
  private cGold: Color;
  private cCream: Color;

  private ripples: Array<{ u: number; v: number; start: number; strength: number }> = [];
  private rippleUniforms: Vector4[] = [];
  private rippleCursor = 0;

  private view: OceanDepthView = "angled";
  private onViewChange?: (view: OceanDepthView) => void;
  private pointerX = 0;
  private pointerY = 0;
  private camX = 0;
  private camY = -0.56;
  private camZ = 2.38;
  private tiltX = -0.34;
  private isPointerDown = false;
  private lastWakeTime = 0;

  private raf = 0;
  private lastTime = 0;
  private elapsed = 0;
  private pageVisible = true;
  private externalPaused = false;
  private disposed = false;
  private reducedMotion: MediaQueryList;

  constructor(sourceCanvas: HTMLCanvasElement, options: OceanDepth3DOptions = {}) {
    this.sourceCanvas = sourceCanvas;
    this.onViewChange = options.onViewChange;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.pageVisible = document.visibilityState !== "hidden";

    const pal = options.palette || {};
    this.cAccent = new Color(pal.accent || "#c93a42");
    this.cGold = new Color(pal.gold || "#d4a05a");
    this.cCream = new Color(pal.cream || "#e8dcc8");

    for (let i = 0; i < MAX_RIPPLES; i++) {
      this.ripples.push({ u: 0.5, v: 0.5, start: -10, strength: 0 });
      this.rippleUniforms.push(new Vector4(0.5, 0.5, -1, 0));
    }

    this.scene = new Scene();
    this.camera = new PerspectiveCamera(42, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 25);
    this.camera.position.set(0, this.camY, this.camZ);
    this.camera.lookAt(0, 0.02, 0);

    this.renderer = new WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "low-power",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    this.renderer.setClearColor(0x000000, 1);
    const dom = this.renderer.domElement;
    dom.className = "ocean-depth-3d";
    dom.setAttribute("aria-hidden", "true");
    sourceCanvas.insertAdjacentElement("afterend", dom);

    // 1. Submerged bathymetry bed (z = -0.55)
    this.bedMat = new ShaderMaterial({
      vertexShader: BED_VERT,
      fragmentShader: BED_FRAG,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uGold: { value: this.cGold.clone() },
        uAccent: { value: this.cAccent.clone() },
        uTime: { value: 0 },
      },
    });
    this.bedMesh = new Mesh(new PlaneGeometry(3.8, 2.3, 1, 1), this.bedMat);
    this.bedMesh.position.z = -0.55;
    this.bedMesh.rotation.x = this.tiltX;
    this.scene.add(this.bedMesh);

    // 2. Subtle architectural corner depth pillars connecting bed -> surface
    const hw = 1.65;
    const hh = 0.98;
    const pillarPts = [
      new Vector3(-hw, -hh, -0.55), new Vector3(-hw, -hh, 0.02),
      new Vector3(hw, -hh, -0.55), new Vector3(hw, -hh, 0.02),
      new Vector3(-hw, hh, -0.55), new Vector3(-hw, hh, 0.02),
      new Vector3(hw, hh, -0.55), new Vector3(hw, hh, 0.02),
    ];
    this.frameLines = new LineSegments(
      new BufferGeometry().setFromPoints(pillarPts),
      new LineBasicMaterial({ color: this.cGold.clone(), transparent: true, opacity: 0.16 }),
    );
    this.frameLines.rotation.x = this.tiltX;
    this.scene.add(this.frameLines);

    // 3. Floating 3D depth particles (petals / plankton) between bed & above surface
    const pCount = 72;
    const pPos = new Float32Array(pCount * 3);
    const pScale = new Float32Array(pCount);
    const pPhase = new Float32Array(pCount);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 3.6;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 2.2;
      pPos[i * 3 + 2] = -0.45 + Math.random() * 0.65;
      pScale[i] = 0.55 + Math.random() * 1.1;
      pPhase[i] = Math.random() * Math.PI * 2;
    }
    const pGeom = new BufferGeometry();
    pGeom.setAttribute("position", new BufferAttribute(pPos, 3));
    pGeom.setAttribute("aScale", new BufferAttribute(pScale, 1));
    pGeom.setAttribute("aPhase", new BufferAttribute(pPhase, 1));
    this.particleMat = new ShaderMaterial({
      vertexShader: PARTICLE_VERT,
      fragmentShader: PARTICLE_FRAG,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uGold: { value: this.cGold.clone() },
        uAccent: { value: this.cAccent.clone() },
        uCream: { value: this.cCream.clone() },
      },
    });
    this.particles = new Points(pGeom, this.particleMat);
    this.particles.rotation.x = this.tiltX;
    this.scene.add(this.particles);

    // 4. Live ASCII koi pond undulating water surface
    this.texture = new CanvasTexture(sourceCanvas);
    this.texture.minFilter = LinearFilter;
    this.texture.magFilter = LinearFilter;
    this.texture.generateMipmaps = false;

    this.surfaceMat = new ShaderMaterial({
      vertexShader: SURFACE_VERT,
      fragmentShader: SURFACE_FRAG,
      transparent: true,
      uniforms: {
        uTex: { value: this.texture },
        uTime: { value: 0 },
        uRipples: { value: this.rippleUniforms },
        uGold: { value: this.cGold.clone() },
        uAccent: { value: this.cAccent.clone() },
        uCream: { value: this.cCream.clone() },
        uOpacity: { value: 1.0 },
      },
    });

    const geom = new PlaneGeometry(3.4, 2.0, 68, 44);
    this.surfaceMesh = new Mesh(geom, this.surfaceMat);
    this.surfaceMesh.rotation.x = this.tiltX;
    this.scene.add(this.surfaceMesh);

    window.addEventListener("resize", this.onResize, { passive: true });
    window.addEventListener("pointermove", this.onPointerMove, { passive: true });
    window.addEventListener("pointerdown", this.onPointerDown, { passive: true });
    window.addEventListener("pointerup", this.onPointerUp, { passive: true });
    window.addEventListener("pointercancel", this.onPointerUp, { passive: true });
    document.addEventListener("visibilitychange", this.onVisibilityChange);

    // Trigger a welcome ripple in the center
    this.triggerRipple(window.innerWidth * 0.5, window.innerHeight * 0.5, 1.0);

    this.onResize();
    this.renderFrame();
    requestAnimationFrame(() => dom.classList.add("is-active"));
    this.schedule();
  }

  getView(): OceanDepthView {
    return this.view;
  }

  setView(next: OceanDepthView) {
    if (!VIEW_PRESETS[next]) return;
    this.view = next;
    this.onViewChange?.(next);
    if (this.reducedMotion.matches || this.externalPaused) {
      const p = VIEW_PRESETS[next];
      this.tiltX = p.tiltX;
      this.camY = p.camY;
      this.camZ = p.camZ;
      this.applyTilt();
      this.renderFrame();
    }
  }

  cycleView(): OceanDepthView {
    const order: OceanDepthView[] = ["angled", "low", "top"];
    const next = order[(order.indexOf(this.view) + 1) % order.length];
    this.setView(next);
    return next;
  }

  setPalette(pal: OceanDepthPalette) {
    if (pal.accent) {
      this.cAccent.set(pal.accent);
      this.surfaceMat.uniforms.uAccent.value.copy(this.cAccent);
      this.bedMat.uniforms.uAccent.value.copy(this.cAccent);
      this.particleMat.uniforms.uAccent.value.copy(this.cAccent);
    }
    if (pal.gold) {
      this.cGold.set(pal.gold);
      this.surfaceMat.uniforms.uGold.value.copy(this.cGold);
      this.bedMat.uniforms.uGold.value.copy(this.cGold);
      this.particleMat.uniforms.uGold.value.copy(this.cGold);
      (this.frameLines.material as LineBasicMaterial).color.copy(this.cGold);
    }
    if (pal.cream) {
      this.cCream.set(pal.cream);
      this.surfaceMat.uniforms.uCream.value.copy(this.cCream);
      this.particleMat.uniforms.uCream.value.copy(this.cCream);
    }
    if (this.reducedMotion.matches || this.externalPaused) this.renderFrame();
  }

  setPaused(paused: boolean) {
    this.externalPaused = !!paused;
    this.schedule();
  }

  triggerRipple(clientX: number, clientY: number, strength = 1.0) {
    const u = clamp(clientX / Math.max(1, window.innerWidth), 0.05, 0.95);
    const v = clamp(1 - clientY / Math.max(1, window.innerHeight), 0.05, 0.95);
    const slot = this.ripples[this.rippleCursor];
    slot.u = u;
    slot.v = v;
    slot.start = this.elapsed;
    slot.strength = clamp(strength, 0.3, 1.35);
    this.rippleCursor = (this.rippleCursor + 1) % MAX_RIPPLES;
  }

  triggerFeedBurst() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 3; i++) {
      const rx = w * (0.3 + Math.random() * 0.4);
      const ry = h * (0.3 + Math.random() * 0.4);
      this.triggerRipple(rx, ry, 0.95);
    }
  }

  destroy() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("pointermove", this.onPointerMove);
    window.removeEventListener("pointerdown", this.onPointerDown);
    window.removeEventListener("pointerup", this.onPointerUp);
    window.removeEventListener("pointercancel", this.onPointerUp);
    document.removeEventListener("visibilitychange", this.onVisibilityChange);
    this.surfaceMesh.geometry.dispose();
    this.surfaceMat.dispose();
    this.bedMesh.geometry.dispose();
    this.bedMat.dispose();
    this.frameLines.geometry.dispose();
    (this.frameLines.material as LineBasicMaterial).dispose();
    this.particles.geometry.dispose();
    this.particleMat.dispose();
    this.texture.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  private applyTilt() {
    this.surfaceMesh.rotation.x = this.tiltX;
    this.bedMesh.rotation.x = this.tiltX;
    this.frameLines.rotation.x = this.tiltX;
    this.particles.rotation.x = this.tiltX;
  }

  private onResize = () => {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);

    const planeW = Math.max(3.3, aspect * 2.45);
    const planeH = Math.max(2.2, planeW / Math.max(0.55, aspect));
    const sx = planeW / 3.4;
    const sy = planeH / 2.0;
    this.surfaceMesh.scale.set(sx, sy, 1);
    this.bedMesh.scale.set(sx, sy, 1);
    this.frameLines.scale.set(sx, sy, 1);
    this.renderFrame();
  };

  private renderFrame() {
    this.texture.needsUpdate = true;
    this.camera.position.set(this.camX, this.camY, this.camZ);
    this.camera.lookAt(0, 0.04, -0.05);
    this.renderer.render(this.scene, this.camera);
  }

  private schedule() {
    cancelAnimationFrame(this.raf);
    if (this.disposed || !this.pageVisible || this.reducedMotion.matches || this.externalPaused) return;
    this.lastTime = performance.now();
    this.raf = requestAnimationFrame(this.tick);
  }

  private tick = (now: number) => {
    const dt = Math.min(0.08, (now - this.lastTime) / 1000);
    this.lastTime = now;
    this.elapsed += dt;

    this.surfaceMat.uniforms.uTime.value = this.elapsed;
    this.bedMat.uniforms.uTime.value = this.elapsed;
    this.particleMat.uniforms.uTime.value = this.elapsed;

    // Update all ripple slots
    for (let i = 0; i < MAX_RIPPLES; i++) {
      const r = this.ripples[i];
      const age = this.elapsed - r.start;
      this.rippleUniforms[i].set(r.u, r.v, age >= 0 && age < 2.65 ? age : -1, r.strength);
    }

    const preset = VIEW_PRESETS[this.view];
    const gentleSwayX = Math.sin(this.elapsed * 0.25) * 0.08;
    const gentleSwayY = Math.cos(this.elapsed * 0.19) * 0.04;
    const targetX = this.pointerX * 0.34 + gentleSwayX;
    const targetY = preset.camY - this.pointerY * 0.18 + gentleSwayY;
    const targetZ = preset.camZ;
    const ease = Math.min(1, dt * 4.2);

    this.camX += (targetX - this.camX) * ease;
    this.camY += (targetY - this.camY) * ease;
    this.camZ += (targetZ - this.camZ) * ease;
    this.tiltX += (preset.tiltX - this.tiltX) * ease;
    this.applyTilt();

    this.renderFrame();
    this.raf = requestAnimationFrame(this.tick);
  };

  private onVisibilityChange = () => {
    this.pageVisible = document.visibilityState !== "hidden";
    this.schedule();
  };

  private onPointerMove = (e: PointerEvent) => {
    if (this.isPointerDown && this.elapsed - this.lastWakeTime > 0.14) {
      this.lastWakeTime = this.elapsed;
      this.triggerRipple(e.clientX, e.clientY, 0.55);
    }
    if (e.pointerType === "touch") return;
    this.pointerX = clamp((e.clientX / Math.max(1, window.innerWidth)) * 2 - 1, -1, 1);
    this.pointerY = clamp((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1, -1, 1);
  };

  private onPointerDown = (e: PointerEvent) => {
    this.isPointerDown = true;
    this.lastWakeTime = this.elapsed;
    this.triggerRipple(e.clientX, e.clientY, 1.05);
  };

  private onPointerUp = () => {
    this.isPointerDown = false;
  };
}
