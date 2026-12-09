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

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInExpo = (t) => (t === 0 ? 0 : Math.pow(2, 10 * t - 10));

export class WhaleScene {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {{
   *   onPhaseChange?: (phase: string) => void,
   *   onProgress?: (progress: number) => void,
   *   onIntroComplete?: () => void
   * }} callbacks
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

    // Camera parallax, damped drag inertia, and seamless auto-orbit
    this.pointer = { x: 0, y: 0 };
    this.targetPointer = { x: 0, y: 0 };
    this.isDragging = false;
    this.dragStart = { x: 0, y: 0 };
    this.orbitOffset = { yaw: 0, pitch: 0 };
    this.targetOrbitOffset = { yaw: 0, pitch: 0 };
    this.dragVelocity = { yaw: 0, pitch: 0 };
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
    this.renderer.setClearColor(0x02050e, 1);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.02;
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x02050e, 0.0095);

    this.camera = new THREE.PerspectiveCamera(46, this.width / this.height, 0.1, 220);
    this.camera.position.set(0, 0.5, 29);
    this.camera.lookAt(0, 0, 0);
  }

  _initParticles() {
    const data = generateParticleData(28000);
    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute('position', new THREE.BufferAttribute(data.scatterPos, 3));
    geometry.setAttribute('aSpherePos', new THREE.BufferAttribute(data.spherePos, 3));
    geometry.setAttribute('aExplodeDir', new THREE.BufferAttribute(data.explodeDir, 3));
    geometry.setAttribute('aWhalePos', new THREE.BufferAttribute(data.whalePos, 3));
    geometry.setAttribute('aNormal', new THREE.BufferAttribute(data.whaleNormal, 3));
    geometry.setAttribute('aRandom', new THREE.BufferAttribute(data.randomData, 4));

    this.uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: this.pixelRatio },
      uGather: { value: 0 },
      uSphereSpin: { value: 0 },
      uSwell: { value: 0 },
      uCollapse: { value: 0 },
      uPostExplode: { value: 0 },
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
    // Graceful upward-gliding heroic tilt
    this.whalePoints.rotation.set(0.05, -0.18, 0.07);
    this.scene.add(this.whalePoints);
  }

  _initBackgroundStars() {
    this.starLayers = [];
    const layerConfigs = [
      { count: 950, minR: 48, maxR: 120, color: 0x93c5fd, size: 0.18, opacity: 0.28 },
      { count: 320, minR: 52, maxR: 115, color: 0xf8fafc, size: 0.30, opacity: 0.42 },
    ];

    for (const cfg of layerConfigs) {
      const positions = new Float32Array(cfg.count * 3);
      for (let i = 0; i < cfg.count; i++) {
        const r = cfg.minR + Math.random() * (cfg.maxR - cfg.minR);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi);
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const mat = new THREE.PointsMaterial({
        color: cfg.color,
        size: cfg.size,
        transparent: true,
        opacity: cfg.opacity,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const pts = new THREE.Points(geo, mat);
      this.scene.add(pts);
      this.starLayers.push(pts);
    }
  }

  _initShockwave() {
    const geo = new THREE.PlaneGeometry(38, 38);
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

    // Calibrated subtle luminous bloom so stars & whale stay razor-sharp
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(this.width, this.height),
      0.54, // strength
      0.62, // radius
      0.26  // threshold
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

        const dYaw = -dx * 0.0052;
        const dPitch = dy * 0.0042;
        this.targetOrbitOffset.yaw += dYaw;
        this.targetOrbitOffset.pitch = Math.max(
          -0.65,
          Math.min(0.65, this.targetOrbitOffset.pitch + dPitch)
        );
        // Store instantaneous velocity for silky post-release inertia
        this.dragVelocity.yaw = dYaw * 24.0;
        this.dragVelocity.pitch = dPitch * 24.0;
      }
    };

    this._onPointerDown = (e) => {
      if (e.target.closest('button, a, input, .interactive-ui')) return;
      this.isDragging = true;
      this.dragStart.x = e.clientX;
      this.dragStart.y = e.clientY;
      this.dragVelocity.yaw = 0;
      this.dragVelocity.pitch = 0;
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

  skipToWhale() {
    this.timelineTime = 3.5;
    this.uniforms.uGather.value = 1.0;
    this.uniforms.uSwell.value = 0.0;
    this.uniforms.uCollapse.value = 1.0;
    this.uniforms.uPostExplode.value = 1.0;
    this.uniforms.uWhaleMorph.value = 1.0;
    this.uniforms.uSwim.value = 1.0;
    this.uniforms.uFlash.value = 0.0;
    this.shockwaveMesh.visible = false;
    this._setPhase('whale');
    this.callbacks.onProgress?.(1);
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

    // Fast, dramatic ~2.85s opening choreography
    const T_GATHER_START = 0.04;
    const T_GATHER_END = 1.12;
    const T_COLLAPSE_START = 1.2;
    const T_COLLAPSE_END = 1.5;
    const T_EXPLODE_START = 1.5;
    const T_WHALE_FORMED = 2.85;

    // 1. Gather into Keplerian Fibonacci sphere
    const gatherRaw = clamp01((t - T_GATHER_START) / (T_GATHER_END - T_GATHER_START));
    const gather = easeInOutCubic(gatherRaw);
    this.uniforms.uGather.value = gather;

    let spinSpeed = 1.0 + gather * 3.1;
    if (t >= T_COLLAPSE_START && t < T_EXPLODE_START) {
      const cRaw = clamp01((t - T_COLLAPSE_START) / (T_COLLAPSE_END - T_COLLAPSE_START));
      spinSpeed += cRaw * 9.8;
    } else if (t >= T_EXPLODE_START) {
      spinSpeed *= Math.max(0, 1 - (t - T_EXPLODE_START) * 3.5);
    }
    this.sphereSpinAccum += dt * spinSpeed;
    this.uniforms.uSphereSpin.value = this.sphereSpinAccum;

    // 2. Anticipation Swell (right before collapse) + Rapid Singularity Implosion
    let swell = 0;
    if (t >= T_GATHER_END - 0.12 && t < T_COLLAPSE_START + 0.06) {
      const sRaw = clamp01((t - (T_GATHER_END - 0.12)) / 0.18);
      swell = Math.sin(sRaw * Math.PI);
    }
    this.uniforms.uSwell.value = swell;

    const collapseRaw = clamp01((t - T_COLLAPSE_START) / (T_COLLAPSE_END - T_COLLAPSE_START));
    const collapse = easeInExpo(collapseRaw);
    this.uniforms.uCollapse.value = collapse;

    // 3. Shockwave & Cubic Bezier Explosion Gate
    const postExplode = t >= T_EXPLODE_START ? 1.0 : 0.0;
    this.uniforms.uPostExplode.value = postExplode;

    if (t >= T_EXPLODE_START && t < T_EXPLODE_START + 0.72) {
      this.shockwaveMesh.visible = true;
      const swProg = clamp01((t - T_EXPLODE_START) / 0.72);
      this.shockwaveUniforms.uProgress.value = easeOutCubic(swProg);
      this.shockwaveMesh.lookAt(this.camera.position);
    } else {
      this.shockwaveMesh.visible = false;
    }

    // 4. Cubic Bezier Burst -> Whale Morph
    const morphRaw = clamp01((t - T_EXPLODE_START) / (T_WHALE_FORMED - T_EXPLODE_START));
    const whaleMorph = easeInOutCubic(morphRaw);
    this.uniforms.uWhaleMorph.value = whaleMorph;

    // 5. Swimming locomotion
    const swimRaw = clamp01((t - (T_WHALE_FORMED - 0.45)) / 0.85);
    this.uniforms.uSwim.value = easeOutCubic(swimRaw);

    // 6. Luminous singularity flash & calibrated bloom boost
    let flash = 0;
    if (t >= T_COLLAPSE_START && t < T_EXPLODE_START + 0.48) {
      if (t < T_EXPLODE_START) {
        flash = Math.pow(collapseRaw, 2.5) * 1.15;
      } else {
        const decay = clamp01((t - T_EXPLODE_START) / 0.48);
        flash = (1.0 - easeOutCubic(decay)) * 1.3;
      }
    }
    this.uniforms.uFlash.value = flash;
    this.bloomPass.strength = 0.54 + flash * 0.92;

    // Phase & progress callbacks
    if (!this.introCompleted) {
      this.callbacks.onProgress?.(clamp01(t / T_WHALE_FORMED));
    }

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
        this.callbacks.onProgress?.(1);
        this.callbacks.onIntroComplete?.();
      }
    }

    // --- Camera Choreography with Damped Drag Inertia & Seamless Auto-Orbit ---
    this.pointer.x += (this.targetPointer.x - this.pointer.x) * 0.045;
    this.pointer.y += (this.targetPointer.y - this.pointer.y) * 0.045;

    if (!this.isDragging) {
      this.targetOrbitOffset.yaw += this.dragVelocity.yaw * dt;
      this.targetOrbitOffset.pitch = Math.max(
        -0.65,
        Math.min(0.65, this.targetOrbitOffset.pitch + this.dragVelocity.pitch * dt)
      );
      const damp = Math.exp(-dt * 4.5);
      this.dragVelocity.yaw *= damp;
      this.dragVelocity.pitch *= damp;

      // Blend auto-orbit smoothly back in as drag inertia settles
      if (whaleMorph > 0.01) {
        const inertiaMagnitude = Math.min(1, Math.hypot(this.dragVelocity.yaw, this.dragVelocity.pitch));
        this.autoOrbitYaw += dt * 0.2 * whaleMorph * (1.0 - inertiaMagnitude * 0.65);
      }
    }

    this.orbitOffset.yaw += (this.targetOrbitOffset.yaw - this.orbitOffset.yaw) * 0.08;
    this.orbitOffset.pitch += (this.targetOrbitOffset.pitch - this.orbitOffset.pitch) * 0.08;

    const whaleViewBlend = whaleMorph;
    const baseRadius =
      29.5 -
      gather * 4.5 -
      collapse * 2.8 +
      postExplode * (1.0 - whaleViewBlend) * 2.5 +
      whaleViewBlend * 4.2 +
      this.scrollProgress * 4.5;

    const baseYaw = whaleViewBlend * 0.45 + this.autoOrbitYaw + this.orbitOffset.yaw + this.pointer.x * 0.14;
    const basePitch =
      0.04 + whaleViewBlend * 0.14 + this.orbitOffset.pitch - this.pointer.y * 0.08 - this.scrollProgress * 0.22;

    const camX = Math.sin(baseYaw) * Math.cos(basePitch) * baseRadius;
    const camY = Math.sin(basePitch) * baseRadius + this.scrollProgress * 2.2;
    const camZ = Math.cos(baseYaw) * Math.cos(basePitch) * baseRadius;

    this.camera.position.set(camX, camY, camZ);
    const lookY = -whaleViewBlend * 1.55 - this.scrollProgress * 1.5;
    this.camera.lookAt(0, lookY, 0);
  }

  _animate() {
    this.rafId = requestAnimationFrame(this._animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.elapsed += dt;
    this.uniforms.uTime.value = this.elapsed;

    this._updateTimeline(dt);

    if (this.starLayers) {
      this.starLayers[0].rotation.y += dt * 0.012;
      this.starLayers[1].rotation.y += dt * 0.018;
      this.starLayers[1].rotation.x += dt * 0.005;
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
