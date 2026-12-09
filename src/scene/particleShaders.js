export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uGather;
  uniform float uSphereSpin;
  uniform float uSwell;
  uniform float uCollapse;
  uniform float uPostExplode;
  uniform float uWhaleMorph;
  uniform float uSwim;
  uniform float uFlash;

  attribute vec3 aSpherePos;
  attribute vec3 aExplodeDir;
  attribute vec3 aWhalePos;
  attribute vec3 aNormal;
  attribute vec4 aRandom; // x: size, y: phase, z: brightness, w: partType

  varying float vAlpha;
  varying float vBrightness;
  varying float vPartType;
  varying float vFlash;
  varying float vFresnel;
  varying float vMorph;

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

    // --- PHASE 1: Scatter -> Keplerian Vortex Sphere ---
    vec3 scattered = position;
    scattered.x += sin(uTime * 0.55 + phase) * 0.55;
    scattered.y += cos(uTime * 0.48 + phase * 1.3) * 0.55;
    scattered.z += sin(uTime * 0.42 + phase * 0.7) * 0.55;

    float localGather = clamp((uGather * 1.24) - (phase / 6.28318) * 0.24, 0.0, 1.0);
    float gEase = localGather * localGather * (3.0 - 2.0 * localGather);

    vec3 sphereTarget = aSpherePos;
    float rSphere = length(sphereTarget);
    // Keplerian differential swirl: inner particles whip faster than outer halo
    float keplerBoost = (1.0 - gEase) * (2.2 + 2.4 / (0.35 + rSphere * 0.18));
    float spinAngle = uSphereSpin + keplerBoost + uCollapse * 4.2;

    vec3 posPhase1 = mix(scattered, sphereTarget, gEase);
    float swirlWeight = 1.0 - uPostExplode;
    if (swirlWeight > 0.001) {
      vec3 spun = posPhase1;
      spun.xz = rot2D(spinAngle * swirlWeight) * spun.xz;
      spun.xy = rot2D(spinAngle * 0.26 * swirlWeight) * spun.xy;
      posPhase1 = spun;
    }

    // --- PHASE 2: Anticipation Swell + Rapid Singularity Implosion ---
    float collapseScale = mix(1.0 + uSwell * 0.055, 0.015, uCollapse);
    vec3 collapsedPos = posPhase1 * collapseScale;

    // --- PHASE 3: 3D Cubic Bezier Burst Convergence -> Whale ---
    // Head-to-tail stagger so the whale weaves from rostrum to tail fluke
    float headToTail = clamp((9.6 - aWhalePos.x) / 22.0, 0.0, 1.0);
    float morphStagger = headToTail * 0.14 + (phase / 6.28318) * 0.10;
    float localMorph = clamp((uWhaleMorph * 1.24) - morphStagger, 0.0, 1.0);
    float mEase = 1.0 - pow(1.0 - localMorph, 3.0);

    // Animated swimming whale target position & normal
    vec3 whale = aWhalePos;
    vec3 localNormal = aNormal;
    if (uSwim > 0.001) {
      if (partType < 0.85) {
        float bodyT = clamp((9.5 - whale.x) / 21.0, 0.0, 1.0);
        float wavePhase = uTime * 1.45 - bodyT * 3.25;
        float undulation = sin(wavePhase) * pow(bodyT, 1.65) * 1.35;
        whale.y += undulation * uSwim;
        // Gentle breathing heave
        whale.y += sin(uTime * 0.78) * 0.32 * uSwim;
        // Graceful pectoral wingtip banking
        float finTip = smoothstep(2.0, 6.8, abs(whale.z)) * smoothstep(-3.0, 4.0, whale.x);
        whale.y += sin(uTime * 1.45 - 0.75) * finTip * 0.45 * uSwim;
        // Subtle lateral tail sway
        whale.z += cos(uTime * 0.68 - bodyT * 1.3) * 0.20 * bodyT * uSwim;

        // Subtle normal tilt from wave slope
        localNormal.y += cos(wavePhase) * 0.18 * bodyT * uSwim;
        localNormal = normalize(localNormal);
      } else {
        // Wake & abyssal stardust drift smoothly backward
        whale.x = mod(whale.x - uTime * 1.05 + 20.0, 37.0) - 20.0;
        whale.y += sin(uTime * 0.85 + phase) * 0.42 * uSwim;
        whale.z += cos(uTime * 0.72 + phase * 1.2) * 0.42 * uSwim;
      }
    }

    vec3 finalPos = collapsedPos;
    if (uPostExplode > 0.5) {
      // Cubic Bezier trajectory: B(0) = P0 = collapsedPos (C0 continuous!)
      // Initial velocity bursts outward along P1, arcs tangentially through P2 into P3 = whale
      vec3 P0 = collapsedPos;
      vec3 P1 = aExplodeDir * 0.92;
      float eLen = length(aExplodeDir);
      vec3 tangentCurl = normalize(cross(aExplodeDir, vec3(0.15, 1.0, 0.25)) + vec3(0.001, 0.002, 0.001));
      vec3 P2 = whale + tangentCurl * (eLen * 0.34) + aExplodeDir * 0.18;
      vec3 P3 = whale;

      float u = 1.0 - mEase;
      float u2 = u * u;
      float t2 = mEase * mEase;
      finalPos = (u2 * u) * P0 + (3.0 * u2 * mEase) * P1 + (3.0 * u * t2) * P2 + (t2 * mEase) * P3;
    }

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Fresnel rim calculation in view space
    vec3 viewNormal = normalize(normalMatrix * localNormal);
    vec3 viewDir = normalize(-mvPosition.xyz);
    vFresnel = pow(1.0 - clamp(abs(dot(viewNormal, viewDir)), 0.0, 1.0), 1.55);

    // Perspective point size
    float twinkle = 0.85 + 0.15 * sin(uTime * 2.2 + phase * 3.1);
    float baseSize = mix(22.0, 32.0, brightness) * sizeFactor * twinkle;
    baseSize *= (1.0 + uFlash * 0.58 + uSwell * 0.2);
    if (partType > 0.85) {
      baseSize *= mix(1.0, 0.64, mEase);
    }

    float dist = max(-mvPosition.z, 1.0);
    gl_PointSize = clamp((baseSize * uPixelRatio) / dist, 1.15, 38.0);

    float depthAlpha = smoothstep(80.0, 12.0, dist);
    vAlpha = depthAlpha * (partType > 0.85 ? mix(0.8, 0.44, mEase) : 0.96);
    vBrightness = brightness * twinkle;
    vPartType = partType;
    vFlash = uFlash;
    vMorph = mEase * uPostExplode;
  }
`;

export const particleFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vBrightness;
  varying float vPartType;
  varying float vFlash;
  varying float vFresnel;
  varying float vMorph;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp diamond-white core + silky bioluminescent halo
    float core = exp(-d * d * 32.0);
    float halo = exp(-d * d * 7.8);
    float intensity = core * 1.18 + halo * 0.48;

    // Fresnel silhouette modulation on body surface so interior never blows out flat
    float isBodySkin = 1.0 - step(0.35, vPartType);
    float fresnelWeight = mix(1.0, 0.48 + 0.85 * vFresnel, vMorph * isBodySkin);

    vec3 pureWhite = vec3(1.0, 1.0, 1.0);
    vec3 celestialTint = vPartType > 0.35
      ? vec3(0.56, 0.82, 1.0)
      : vec3(0.76, 0.90, 1.0);

    vec3 color = mix(celestialTint, pureWhite, clamp(core * 1.25 + vFlash * 0.6, 0.0, 1.0));
    color *= (0.78 + vBrightness * 0.52 + vFlash * 0.85) * fresnelWeight;

    float alpha = intensity * vAlpha * (0.58 + vBrightness * 0.34) * mix(1.0, 0.72 + 0.52 * vFresnel, vMorph * isBodySkin);
    gl_FragColor = vec4(color, clamp(alpha, 0.0, 1.0));
  }
`;

/**
 * Razor double-ring shockwave + anamorphic starburst flare triggered at explosion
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

    // Primary razor shockwave ring
    float ringRadius = uProgress * 0.94;
    float ringWidth = mix(0.025, 0.07, uProgress);
    float ring1 = exp(-pow((r - ringRadius) / ringWidth, 2.0) * 5.5);

    // Secondary trailing harmonic ring
    float ringRadius2 = max(0.0, uProgress * 0.94 - 0.11);
    float ring2 = exp(-pow((r - ringRadius2) / (ringWidth * 1.35), 2.0) * 5.0) * 0.42;

    // Horizontal anamorphic lens-flare streak + central flash
    float anamorphicStreak = exp(-abs(p.y) * 38.0) * exp(-abs(p.x) * 3.6) * (1.0 - smoothstep(0.0, 0.55, uProgress));
    float centerBurst = exp(-r * r * 18.0) * (1.0 - smoothstep(0.0, 0.32, uProgress));

    float fade = 1.0 - smoothstep(0.22, 1.0, uProgress);
    float alpha = (ring1 * 0.82 + ring2 + anamorphicStreak * 0.85 + centerBurst * 1.15) * fade;
    if (alpha < 0.004) discard;

    vec3 col = mix(vec3(0.62, 0.86, 1.0), vec3(1.0, 1.0, 1.0), clamp(ring1 + centerBurst + anamorphicStreak, 0.0, 1.0));
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;
