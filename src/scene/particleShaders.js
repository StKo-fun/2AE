export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uGather;
  uniform float uSphereSpin;
  uniform float uCollapse;
  uniform float uExplode;
  uniform float uWhaleMorph;
  uniform float uSwim;
  uniform float uFlash;

  attribute vec3 aSpherePos;
  attribute vec3 aExplodeDir;
  attribute vec3 aWhalePos;
  attribute vec4 aRandom; // x: size, y: phase, z: brightness, w: partType

  varying float vAlpha;
  varying float vBrightness;
  varying float vPartType;
  varying float vFlash;

  mat2 rot2D(float a) {
    float s = sin(a);
    float c = cos(a);
    return mat2(c, -s, s, c);
  }

  void main() {
    float sizeFactor = aRandom.x;
    float phase = aRandom.y;
    float brightness = aRandom.z;
    float partType = aRandom.w;

    // --- PHASE 1: Scatter -> Rotating Sphere ---
    // Subtle idle float while scattered
    vec3 scattered = position;
    scattered.x += sin(uTime * 0.55 + phase) * 0.55;
    scattered.y += cos(uTime * 0.48 + phase * 1.3) * 0.55;
    scattered.z += sin(uTime * 0.42 + phase * 0.7) * 0.55;

    // Slight per-particle stagger for organic spiral convergence
    float localGather = clamp((uGather * 1.22) - (phase / 6.28318) * 0.22, 0.0, 1.0);
    // Smooth cubic ease
    float gEase = localGather * localGather * (3.0 - 2.0 * localGather);

    vec3 sphereTarget = aSpherePos;
    // Rotate sphere continuously; accelerate during collapse
    float spinAngle = uSphereSpin + (1.0 - gEase) * 2.6 + uCollapse * 3.8;
    vec3 posPhase1 = mix(scattered, sphereTarget, gEase);

    // Apply 3D orbital swirl rotation during gather & sphere phases
    float swirlWeight = (1.0 - uWhaleMorph);
    if (swirlWeight > 0.001) {
      vec3 spun = posPhase1;
      spun.xz = rot2D(spinAngle * swirlWeight) * spun.xz;
      spun.xy = rot2D(spinAngle * 0.28 * swirlWeight) * spun.xy;
      posPhase1 = spun;
    }

    // --- PHASE 2: Rapid Implosion / Collapse ---
    // Collapse sphere rapidly into a tight luminous singularity
    float collapseScale = mix(1.0, 0.025, uCollapse);
    // Add slight inward vortex jitter near singularity
    vec3 collapsedPos = posPhase1 * collapseScale;

    // --- PHASE 3: Explosion -> Whale Formation ---
    // Per-particle stagger on whale reformation so the silhouette sweeps into existence
    float morphStagger = (phase / 6.28318) * 0.16;
    float localMorph = clamp((uWhaleMorph * 1.16) - morphStagger, 0.0, 1.0);
    // Smooth ease-out-cubic
    float mEase = 1.0 - pow(1.0 - localMorph, 3.0);

    // Compute animated swimming whale target position
    vec3 whale = aWhalePos;
    if (uSwim > 0.001) {
      if (partType < 0.85) {
        // Whale body & fins: graceful vertical tail undulation (head stable, tail sweeps)
        float bodyT = clamp((7.5 - whale.x) / 18.5, 0.0, 1.0);
        float wavePhase = uTime * 1.55 - bodyT * 3.1;
        float undulation = sin(wavePhase) * pow(bodyT, 1.55) * 1.45;
        whale.y += undulation * uSwim;
        // Subtle pitch / glide breathing
        whale.y += sin(uTime * 0.85) * 0.35 * uSwim;
        // Gentle pectoral wingtip flutter
        float finTip = smoothstep(2.0, 6.8, abs(whale.z)) * smoothstep(-3.0, 4.0, whale.x);
        whale.y += sin(uTime * 1.55 - 0.8) * finTip * 0.55 * uSwim;
        // Subtle horizontal sway
        whale.z += cos(uTime * 0.72 - bodyT * 1.4) * 0.22 * bodyT * uSwim;
      } else {
        // Ambient stardust drifts gently backward like bioluminescent ocean current
        whale.x = mod(whale.x - uTime * 0.9 + 17.0, 31.0) - 17.0;
        whale.y += sin(uTime * 0.9 + phase) * 0.45 * uSwim;
        whale.z += cos(uTime * 0.75 + phase * 1.2) * 0.45 * uSwim;
      }
    }

    // Combine collapse position -> whale morph + explosive radial burst
    vec3 basePos = mix(collapsedPos, whale, mEase);
    // Explosion burst pushes particles outward right after implosion, then decays as whale forms
    vec3 burstOffset = aExplodeDir * uExplode;
    // Add subtle swirling turbulence to the explosion cloud
    burstOffset.xz = rot2D(uExplode * 0.65) * burstOffset.xz;

    vec3 finalPos = basePos + burstOffset;

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Perspective point size
    float twinkle = 0.84 + 0.16 * sin(uTime * 2.4 + phase * 3.0);
    float baseSize = mix(24.0, 34.0, brightness) * sizeFactor * twinkle;
    // Slight boost during explosion & flash
    baseSize *= (1.0 + uFlash * 0.65 + uExplode * 0.35);
    // Keep ambient stardust smaller and more delicate once whale forms
    if (partType > 0.85) {
      baseSize *= mix(1.0, 0.68, mEase);
    }

    float dist = max(-mvPosition.z, 1.0);
    gl_PointSize = clamp((baseSize * uPixelRatio) / dist, 1.2, 42.0);

    // Distance fade so particles very close/far stay soft
    float depthAlpha = smoothstep(75.0, 12.0, dist);
    vAlpha = depthAlpha * (partType > 0.85 ? mix(0.85, 0.48, mEase) : 0.95);
    vBrightness = brightness * twinkle;
    vPartType = partType;
    vFlash = uFlash;
  }
`;

export const particleFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vBrightness;
  varying float vPartType;
  varying float vFlash;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Intense pure-white core + soft luminous halo
    float core = exp(-d * d * 28.0);
    float halo = exp(-d * d * 7.5);
    float intensity = core * 1.15 + halo * 0.52;

    // Pure luminous white with a subtle cool ice-blue outer aura
    vec3 pureWhite = vec3(1.0, 1.0, 1.0);
    vec3 iceTint = vPartType > 0.4
      ? vec3(0.76, 0.92, 1.0)
      : vec3(0.85, 0.93, 1.0);

    vec3 color = mix(iceTint, pureWhite, clamp(core * 1.25 + vFlash * 0.6, 0.0, 1.0));
    color *= (0.85 + vBrightness * 0.55 + vFlash * 0.9);

    float alpha = intensity * vAlpha * (0.65 + vBrightness * 0.35);
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;

/**
 * Expanding shockwave ring shader triggered at the exact moment of explosion
 */
export const shockwaveVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const shockwaveFragmentShader = /* glsl */ `
  uniform float uProgress; // 0 -> 1
  varying vec2 vUv;

  void main() {
    vec2 p = vUv - vec2(0.5);
    float r = length(p) * 2.0;

    // Expanding luminous ring
    float ringRadius = uProgress * 0.92;
    float ringWidth = mix(0.08, 0.22, uProgress);
    float ring = exp(-pow((r - ringRadius) / ringWidth, 2.0) * 6.0);

    // Central flash fading quickly
    float centerBurst = exp(-r * r * 14.0) * (1.0 - smoothstep(0.0, 0.38, uProgress));

    float fade = (1.0 - smoothstep(0.25, 1.0, uProgress));
    float alpha = (ring * 0.78 + centerBurst * 1.2) * fade;
    if (alpha < 0.004) discard;

    vec3 col = mix(vec3(0.72, 0.9, 1.0), vec3(1.0, 1.0, 1.0), clamp(ring + centerBurst, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;
