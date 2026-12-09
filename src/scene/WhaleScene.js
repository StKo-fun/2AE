import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { generateParticleData } from './whaleGenerator.js';
import {
  particleVertexShader,
  particleFragmentShader,
  shockwaveVertexShader,
  shockwaveFragmentShader,
} from './particleShaders.js';

// Easing helpers
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInExpo = (t) => (t === 0 ? 0 : Math.pow(2, 10 * t - 10));
const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

export class WhaleScene {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{ onPhaseChange?: (phase: string) => void, onIntroComplete?: () => void }} callbacks
   */
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.callbacks = callbacks;

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    this.clock = new THREE.Clock();
    this.elapsed = 0;
    this.timelineTime = 0;
    this.sphereSpinAccum = 0;
    this.currentPhase = 'scatter';
    this.introCompleted = false;

    // Interactive camera controls (parallax + drag orbit)
    this.pointer = { x: 0, y: 0 };
    this.targetPointer = { x: 0, y: 0 };
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    this.orbitOffset = { yaw: 0, pitch: 0 };
    this.targetOrbitOffset = { yaw: 0, pitch: 0 };
    this.autoOrbitYaw = 0;
    this.scrollProgress = 0;

    this._initRenderer();
    this._initScene();
    this._initParticles();
    this._initBackgroundStars();
    this._initShockwave();
    this._initPostProcessing();
    this._bindEvents();

    this.rafId = null;
    this._animate = this._animate.bind(this);
    this.start();
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setClearColor(0x030712, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x030712, 0.011);

    this.camera = new THREE.PerspectiveCamera(48, this.width / this.height, 0.1, 200);
    this.camera.position.set(0, 0.5, 28);
    this.camera.lookAt(0, 0, 0);
  }

  _initParticles() {
    const data = generateParticleData(22000);
    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute('position', new THREE.BufferAttribute(data.scatterPos, 3));
    geometry.setAttribute('aSpherePos', new THREE.BufferAttribute(data.spherePos, 3));
    geometry.setAttribute('aExplodeDir', new THREE.BufferAttribute(data.explodeDir, 3));
    geometry.setAttribute('aWhalePos', new THREE.BufferAttribute(data.whalePos, 3));
    geometry.setAttribute('aRandom', new THREE.BufferAttribute(data.randomData, 4));

    this.uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: this.pixelRatio },
      uGather: { value: 0 },
      uSphereSpin: { value: 0 },
      uCollapse: { value: 0 },
      uExplode: { value: 0 },
      uWhaleMorph: { value: 0 },
      uSwim: { value: 0 },
      uFlash: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    this.whalePoints = new THREE.Points(geometry, material);
    // Slight heroic tilt so the whale glides diagonally upward with grace
    this.whalePoints.rotation.set(0.06, -0.18, 0.08);
    this.scene.add(this.whalePoints);
  }

  _initBackgroundStars() {
    const starCount = 900;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 45 + Math.random() * 65;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.cos(phi);
      positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: 0xdbeafe,
      size: 0.22,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this.bgStars = new THREE.Points(geo, mat);
    this.scene.add(this.bgStars);
  }

  _initShockwave() {
    const geo = new THREE.PlaneGeometry(34, 34);
    this.shockwaveUniforms = {
      uProgress: { value: 1.0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.shockwaveUniforms,
      vertexShader: shockwaveVertexShader,
      fragmentShader: shockwaveFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    this.shockwaveMesh = new THREE.Mesh(geo, mat);
    this.shockwaveMesh.visible = false;
    this.scene.add(this.shockwaveMesh);
  }

  _initPostProcessing() {
    this.composer = new EffectComposer(this.renderer);
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(this.width, this.height),
      0.72,  // strength
      0.55,  // radius
      0.18   // threshold
    );
    this.composer.addPass(this.bloomPass);
  }

  _bindEvents() {
    this._onResize = () => {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

      this.camera.aspect = this.width / this.height;
      this.camera.updateProjectionMatrix();

      this.renderer.setSize(this.width, this.height);
      this.renderer.setPixelRatio(this.pixelRatio);
      this.composer.setSize(this.width, this.height);
      this.uniforms.uPixelRatio.value = this.pixelRatio;
    };

    this._onPointerMove = (e) => {
      this.targetPointer.x = (e.clientX / this.width) * 2 - 1;
      this.targetPointer.y = -((e.clientY / this.height) * 2 - 1);

      if (this.isDragging) {
        const dx = e.clientX - this.dragStart.x;
        const dy = e.clientY - this.dragStart.y;
        this.dragStart.x = e.clientX;
        this.dragStart.y = e.clientY;
        this.targetOrbitOffset.yaw -= dx * 0.0055;
        this.targetOrbitOffset.pitch = Math.max(
          -0.65,
          Math.min(0.65, this.targetOrbitOffset.pitch + dy * 0.0045)
        );
      }
    };

    this._onPointerDown = (e) => {
      // Only start dragging when interacting with the canvas area (not buttons/cards)
      if (e.target.closest('button, a, input, .interactive-ui')) return;
      this.isDragging = true;
      this.dragStart.x = e.clientX;
      this.dragStart.y = e.clientY;
    };

    this._onPointerUp = () => {
      this.isDragging = false;
    };

    this._onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      this.scrollProgress = clamp01(window.scrollY / maxScroll);
    };

    window.addEventListener('resize', this._onResize);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointerup', this._onPointerUp);
    window.addEventListener('scroll', this._onScroll, { passive: true });
  }

  /**
   * Replay the entire opening choreography from t = 0
   */
  replay() {
    this.timelineTime = 0;
    this.sphereSpinAccum = 0;
    this.introCompleted = false;
    this.targetOrbitOffset.yaw = 0;
    this.targetOrbitOffset.pitch = 0;
    this._setPhase('scatter');
  }

  /**
   * Jump straight to the swimming whale state
   */
  skipToWhale() {
    this.timelineTime = 6.5;
    this._setPhase('whale');
    if (!this.introCompleted) {
      this.introCompleted = true;
      this.callbacks.onIntroComplete?.();
    }
  }

  _setPhase(phase) {
    if (this.currentPhase !== phase) {
      this.currentPhase = phase;
      this.callbacks.onPhaseChange?.(phase);
    }
  }

  _updateTimeline(dt) {
    this.timelineTime += dt;
    const t = this.timelineTime;

    // Fast, punchy keyframe timestamps (seconds) — finishes in ~2.75s
    const T_GATHER_START = 0.05;
    const T_GATHER_END = 1.15;
    const T_COLLAPSE_START = 1.25;
    const T_COLLAPSE_END = 1.55;
    const T_EXPLODE_START = 1.55;
    const T_EXPLODE_PEAK = 1.75;
    const T_WHALE_FORMED = 2.75;

    // 1. Gather into rotating sphere
    const gatherRaw = clamp01((t - T_GATHER_START) / (T_GATHER_END - T_GATHER_START));
    const gather = easeInOutCubic(gatherRaw);
    this.uniforms.uGather.value = gather;

    // Sphere angular velocity ramps up quickly as sphere tightens and implodes
    let spinSpeed = 1.1 + gather * 3.2;
    if (t >= T_COLLAPSE_START && t < T_EXPLODE_START) {
      const cRaw = clamp01((t - T_COLLAPSE_START) / (T_COLLAPSE_END - T_COLLAPSE_START));
      spinSpeed += cRaw * 9.5;
    } else if (t >= T_EXPLODE_START) {
      spinSpeed *= Math.max(0, 1 - (t - T_EXPLODE_START) * 3.2);
    }
    this.sphereSpinAccum += dt * spinSpeed;
    this.uniforms.uSphereSpin.value = this.sphereSpinAccum;

    // 2. Rapid Implosion (Collapse)
    const collapseRaw = clamp01((t - T_COLLAPSE_START) / (T_COLLAPSE_END - T_COLLAPSE_START));
    const collapse = easeInExpo(collapseRaw);
    this.uniforms.uCollapse.value = collapse;

    // 3. Explosion & Shockwave
    let explode = 0;
    if (t >= T_EXPLODE_START && t < T_WHALE_FORMED + 0.25) {
      if (t < T_EXPLODE_PEAK) {
        const up = clamp01((t - T_EXPLODE_START) / (T_EXPLODE_PEAK - T_EXPLODE_START));
        explode = easeOutQuart(up);
      } else {
        const down = clamp01((t - T_EXPLODE_PEAK) / (T_WHALE_FORMED - T_EXPLODE_PEAK));
        explode = Math.pow(1 - down, 2.1);
      }
    }
    this.uniforms.uExplode.value = explode;

    // Shockwave ring mesh
    if (t >= T_EXPLODE_START && t < T_EXPLODE_START + 0.75) {
      this.shockwaveMesh.visible = true;
      const swProg = clamp01((t - T_EXPLODE_START) / 0.75);
      this.shockwaveUniforms.uProgress.value = easeOutCubic(swProg);
      this.shockwaveMesh.lookAt(this.camera.position);
    } else {
      this.shockwaveMesh.visible = false;
    }

    // 4. Whale Morph
    const morphRaw = clamp01((t - (T_EXPLODE_START + 0.1)) / (T_WHALE_FORMED - (T_EXPLODE_START + 0.1)));
    const whaleMorph = easeInOutCubic(morphRaw);
    this.uniforms.uWhaleMorph.value = whaleMorph;

    // 5. Swimming undulation
    const swimRaw = clamp01((t - (T_WHALE_FORMED - 0.35)) / 0.75);
    this.uniforms.uSwim.value = easeOutCubic(swimRaw);

    // 6. Luminous Flash & Bloom boost at singularity / explosion peak
    let flash = 0;
    if (t >= T_COLLAPSE_START && t < T_EXPLODE_START + 0.5) {
      if (t < T_EXPLODE_START) {
        flash = Math.pow(collapseRaw, 2.6) * 1.1;
      } else {
        const decay = clamp01((t - T_EXPLODE_START) / 0.5);
        flash = (1.0 - easeOutCubic(decay)) * 1.35;
      }
    }
    this.uniforms.uFlash.value = flash;
    this.bloomPass.strength = 0.68 + flash * 1.15;

    // Phase notifications
    if (t < T_GATHER_START) {
      this._setPhase('scatter');
    } else if (t < T_COLLAPSE_START) {
      this._setPhase('sphere');
    } else if (t < T_EXPLODE_START) {
      this._setPhase('collapse');
    } else if (t < T_WHALE_FORMED) {
      this._setPhase('explode');
    } else {
      this._setPhase('whale');
      if (!this.introCompleted) {
        this.introCompleted = true;
        this.callbacks.onIntroComplete?.();
      }
    }

    // --- Cinematic Camera Choreography ---
    this.pointer.x += (this.targetPointer.x - this.pointer.x) * 0.04;
    this.pointer.y += (this.targetPointer.y - this.pointer.y) * 0.04;
    this.orbitOffset.yaw += (this.targetOrbitOffset.yaw - this.orbitOffset.yaw) * 0.06;
    this.orbitOffset.pitch += (this.targetOrbitOffset.pitch - this.orbitOffset.pitch) * 0.06;

    // Smoothly auto-rotate around the whale whenever the user is not dragging
    if (!this.isDragging && whaleMorph > 0.01) {
      this.autoOrbitYaw += dt * 0.24 * whaleMorph;
    }

    // Base camera radius & angle smoothly transition from frontal sphere view to heroic 3/4 whale angle
    const whaleViewBlend = whaleMorph;
    const baseRadius =
      29.5 - gather * 4.5 - collapse * 3.0 + explode * 4.0 + whaleViewBlend * 4.5 + this.scrollProgress * 4.0;

    // Heroic 3/4 angle + continuous gentle rotation showing the whale from every side
    const baseYaw = whaleViewBlend * 0.45 + this.autoOrbitYaw + this.orbitOffset.yaw + this.pointer.x * 0.14;
    const basePitch =
      0.04 + whaleViewBlend * 0.14 + this.orbitOffset.pitch - this.pointer.y * 0.08 - this.scrollProgress * 0.22;

    const camX = Math.sin(baseYaw) * Math.cos(basePitch) * baseRadius;
    const camY = Math.sin(basePitch) * baseRadius + this.scrollProgress * 2.2;
    const camZ = Math.cos(baseYaw) * Math.cos(basePitch) * baseRadius;

    this.camera.position.set(camX, camY, camZ);
    // Offset lookAt slightly downward once whale forms so the whale glides gracefully above the hero copy
    const lookY = -whaleViewBlend * 1.6 - this.scrollProgress * 1.5;
    this.camera.lookAt(0, lookY, 0);
  }

  _animate() {
    this.rafId = requestAnimationFrame(this._animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.elapsed += dt;
    this.uniforms.uTime.value = this.elapsed;

    this._updateTimeline(dt);

    // Subtle background star rotation
    if (this.bgStars) {
      this.bgStars.rotation.y += dt * 0.015;
      this.bgStars.rotation.x += dt * 0.006;
    }

    this.composer.render();
  }

  start() {
    if (!this.rafId) {
      this.clock.start();
      this._animate();
    }
  }

  dispose() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointerup', this._onPointerUp);
    window.removeEventListener('scroll', this._onScroll);
    this.renderer.dispose();
  }
}
