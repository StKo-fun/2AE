/**
 * Procedural 3D Humpback Whale particle cloud generator.
 * Generates anatomically graceful 3D positions for:
 *  - Streamlined body (head, throat pleats, arched back, slender tail stock)
 *  - Long swept-back pectoral fins
 *  - Wide horizontal tail fluke with central notch
 *  - Curved dorsal fin
 *  - Surrounding bioluminescent stardust
 *
 * Also computes initial scattered 3D positions, sphere target positions,
 * and radial explosion vectors for the 4-phase opening choreography.
 */

function randRange(min, max) {
  return min + Math.random() * (max - min);
}

/**
 * Smooth hermite interpolation
 */
function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Spine vertical curve along body parameter t in [0, 1] (0 = snout, 1 = tail base)
 */
function getSpineY(t) {
  // Subtle graceful arch: head slightly lifted, back gently curved, tail dips softly
  return Math.sin(t * Math.PI * 1.15) * 0.7 - t * 0.45 + 0.15;
}

/**
 * Cross-section dimensions at body parameter t in [0, 1]
 */
function getBodyProfile(t) {
  // Snout roundedness
  const headRise = Math.pow(smoothstep(0.0, 0.24, t), 0.55);
  // Taper toward the tail peduncle
  const tailTaper = Math.pow(1.0 - smoothstep(0.26, 1.0, t), 1.38);

  // Horizontal half-width (widest around pectoral region t ~ 0.25)
  const halfWidth = (0.14 + 2.15 * headRise * tailTaper) * (1.0 - 0.15 * smoothstep(0.75, 1.0, t));

  // Upper height (back)
  const backArch = 1.0 + 0.12 * Math.sin(smoothstep(0.15, 0.65, t) * Math.PI);
  const topHeight = (0.18 + 1.62 * headRise * Math.pow(1.0 - smoothstep(0.3, 1.0, t), 1.18)) * backArch;

  // Lower height (full throat/belly of a baleen whale, tapering cleanly after mid-body)
  const throatBulge = 1.0 + 0.28 * Math.sin(smoothstep(0.04, 0.46, t) * Math.PI);
  const bottomHeight =
    (0.14 + 1.72 * Math.pow(smoothstep(0.0, 0.22, t), 0.62) * Math.pow(1.0 - smoothstep(0.28, 0.98, t), 1.48)) *
    throatBulge;

  return { halfWidth, topHeight, bottomHeight };
}

/**
 * Generates all particle buffer attributes for the scene.
 * @param {number} totalCount Total number of particles (default 22000)
 */
export function generateParticleData(totalCount = 22000) {
  const scatterPos = new Float32Array(totalCount * 3);
  const spherePos = new Float32Array(totalCount * 3);
  const explodeDir = new Float32Array(totalCount * 3);
  const whalePos = new Float32Array(totalCount * 3);
  const randomData = new Float32Array(totalCount * 4);
  // randomData: [sizeFactor, phaseOffset, brightness, partType]
  // partType: 0.0 = body, 0.5 = fins / luminous ridges, 1.0 = ambient stardust

  const bodyCount = Math.floor(totalCount * 0.58);      // ~12,760
  const pectoralCount = Math.floor(totalCount * 0.15);  // ~3,300 (1,650 per fin)
  const flukeCount = Math.floor(totalCount * 0.13);     // ~2,860
  const dorsalCount = Math.floor(totalCount * 0.02);    // ~440
  const ambientCount = totalCount - bodyCount - pectoralCount - flukeCount - dorsalCount;

  let idx = 0;

  const pushWhalePoint = (wx, wy, wz, brightness, partType, sizeScale = 1.0) => {
    const i3 = idx * 3;
    const i4 = idx * 4;

    whalePos[i3] = wx;
    whalePos[i3 + 1] = wy;
    whalePos[i3 + 2] = wz;

    // 1) Initial scattered position: wide 3D cosmic field
    const sTheta = Math.random() * Math.PI * 2;
    const sPhi = Math.acos(2 * Math.random() - 1);
    const sRadius = randRange(16, 48);
    scatterPos[i3] = sRadius * Math.sin(sPhi) * Math.cos(sTheta);
    scatterPos[i3 + 1] = sRadius * Math.cos(sPhi) * 0.72;
    scatterPos[i3 + 2] = sRadius * Math.sin(sPhi) * Math.sin(sTheta);

    // 2) Sphere formation target: luminous hollow shell + dense glowing core + subtle equatorial band
    const u = Math.random();
    const spTheta = Math.random() * Math.PI * 2;
    const spPhi = Math.acos(2 * Math.random() - 1);
    let spR;
    if (u < 0.76) {
      // Crisp outer energy shell
      spR = 5.4 + randRange(-0.22, 0.22);
    } else if (u < 0.92) {
      // Inner nebula layers
      spR = 5.4 * Math.cbrt(Math.random()) * 0.88;
    } else {
      // Delicate outer halo ring
      spR = randRange(5.7, 6.8);
    }
    spherePos[i3] = spR * Math.sin(spPhi) * Math.cos(spTheta);
    spherePos[i3 + 1] = spR * Math.cos(spPhi);
    spherePos[i3 + 2] = spR * Math.sin(spPhi) * Math.sin(spTheta);

    // 3) Explosion direction & velocity magnitude
    // Bias slightly outward from center with varied speeds for dramatic shockwave burst
    const eTheta = Math.random() * Math.PI * 2;
    const ePhi = Math.acos(2 * Math.random() - 1);
    const speed = randRange(11.0, 26.0) * (partType > 0.8 ? 1.35 : 1.0);
    explodeDir[i3] = Math.sin(ePhi) * Math.cos(eTheta) * speed;
    explodeDir[i3 + 1] = Math.cos(ePhi) * speed;
    explodeDir[i3 + 2] = Math.sin(ePhi) * Math.sin(eTheta) * speed;

    // 4) Per-particle attributes
    randomData[i4] = sizeScale * randRange(0.65, 1.45);
    randomData[i4 + 1] = Math.random() * Math.PI * 2;
    randomData[i4 + 2] = brightness;
    randomData[i4 + 3] = partType;

    idx++;
  };

  const bodyLength = 18.2;

  // --- 1. WHALE BODY ---
  for (let i = 0; i < bodyCount; i++) {
    // Slightly denser around head and mid-body where surface area is larger
    let t = Math.random();
    t = Math.pow(t, 0.88);

    const x = (0.5 - t) * bodyLength;
    const spineY = getSpineY(t);
    const { halfWidth, topHeight, bottomHeight } = getBodyProfile(t);

    // Angle around cross-section
    let angle = Math.random() * Math.PI * 2;

    // Emphasize dorsal ridge, ventral pleats, and mouth line for crisp silhouette
    let brightness = randRange(0.55, 0.95);
    let sizeScale = 1.0;
    let partType = 0.0;

    const rChoice = Math.random();
    if (rChoice < 0.08 && t < 0.28) {
      // Mouth / jawline contour
      const side = Math.random() < 0.5 ? 1 : -1;
      const mouthAngle = side > 0 ? randRange(-0.18, 0.08) : Math.PI + randRange(-0.08, 0.18);
      angle = mouthAngle;
      brightness = randRange(0.95, 1.25);
      sizeScale = 1.15;
      partType = 0.5;
    } else if (rChoice < 0.18 && t > 0.05 && t < 0.48) {
      // Ventral throat pleats (parallel glowing grooves underneath)
      const pleatIndex = Math.floor(Math.random() * 9) - 4;
      angle = -Math.PI * 0.5 + pleatIndex * 0.13 + randRange(-0.015, 0.015);
      brightness = randRange(0.85, 1.15);
      partType = 0.5;
    }

    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);

    // Slight shell thickness + subtle internal volume (14% interior)
    const radialFactor =
      Math.random() < 0.86
        ? randRange(0.94, 1.02)
        : Math.pow(Math.random(), 0.5) * 0.92;

    // Flatter top on the snout, sleeker sides toward the tail stock
    const verticalRadius = sinA >= 0 ? topHeight : bottomHeight;
    let y = spineY + sinA * verticalRadius * radialFactor;
    let z = cosA * halfWidth * radialFactor;

    // Subtle rostrum flattening on the very front of the head
    if (t < 0.14 && sinA > 0) {
      y -= (0.14 - t) * 1.1 * sinA;
    }

    // Subtle ridge highlight along top and bottom silhouette
    if (Math.abs(sinA) > 0.92 && radialFactor > 0.94) {
      brightness = Math.max(brightness, randRange(0.95, 1.2));
    }

    pushWhalePoint(x, y, z, brightness, partType, sizeScale);
  }

  // --- 2. PECTORAL FINS (Left & Right) ---
  const perPectoral = Math.floor(pectoralCount / 2);
  for (let side of [-1, 1]) {
    for (let i = 0; i < perPectoral; i++) {
      // u: 0 (shoulder) -> 1 (wingtip)
      const u = Math.pow(Math.random(), 0.82);
      // v: -1 (trailing edge) -> +1 (leading edge)
      const v = randRange(-1, 1);

      // Attachment point on lower-side of torso
      const baseX = 3.4;
      const baseY = -0.82;
      const baseZ = side * 1.65;

      const finLength = 5.9;
      // Graceful sweep backward and slightly downward with upward tip flare
      const sweepX = -u * 3.15 - Math.pow(u, 2.0) * 1.35;
      const dropY = -Math.sin(u * Math.PI * 0.72) * 1.45 + Math.pow(u, 3.0) * 0.45;
      const spanZ = side * (u * finLength);

      // Wing chord width tapers toward tip
      const chord = (1.32 * (1.0 - Math.pow(u, 1.35)) + 0.12) * smoothstep(0.0, 0.08, u + 0.05);
      // Subtle humpback tubercles along the leading edge
      const tubercle = v > 0.65 ? Math.sin(u * Math.PI * 7.0) * 0.09 : 0.0;

      const x = baseX + sweepX + v * chord * 0.62 + tubercle;
      const z = baseZ + spanZ + side * v * chord * 0.12;
      // Thin airfoil cross-section
      const thickness = (1.0 - v * v) * 0.24 * (1.0 - u * 0.75);
      const y = baseY + dropY + randRange(-thickness, thickness) + v * 0.14;

      // Brighter along the leading edge & wingtip
      const edgeGlow = Math.abs(v) > 0.78 || u > 0.85 ? randRange(1.0, 1.3) : randRange(0.7, 1.0);
      pushWhalePoint(x, y, z, edgeGlow, 0.5, randRange(0.85, 1.15));
    }
  }

  // --- 3. TAIL FLUKE (Horizontal Butterfly Wing with Central Notch) ---
  for (let i = 0; i < flukeCount; i++) {
    const side = Math.random() < 0.5 ? 1 : -1;
    // u: 0 (centerline) -> 1 (fluke tip)
    const u = Math.pow(Math.random(), 0.78);
    // v: 0 (leading edge) -> 1 (trailing edge)
    const v = Math.random();

    const baseX = -8.75;
    const baseY = getSpineY(0.98);
    const halfSpan = 3.75;

    // Leading edge sweeps backward cleanly
    const leadX = baseX - Math.pow(u, 1.28) * 2.15;
    // Trailing edge forms a graceful concave curve with a crisp central V-notch
    const notchDepth = (1.0 - smoothstep(0.0, 0.14, u)) * 0.62;
    const chord = (1.72 * Math.sin(Math.pow(u, 0.75) * Math.PI * 0.86) + 0.22) * (1.0 - notchDepth);
    const trailX = leadX - chord;

    const x = leadX + v * (trailX - leadX);
    const z = side * (0.08 + u * halfSpan);

    // Subtle graceful upward curl at the tips
    const curlY = Math.pow(u, 1.8) * 0.42 - v * 0.18;
    const thickness = Math.sin(v * Math.PI) * 0.16 * (1.0 - u * 0.7);
    const y = baseY + curlY + randRange(-thickness, thickness);

    const edgeGlow = v < 0.12 || v > 0.88 || u > 0.86 ? randRange(1.0, 1.3) : randRange(0.75, 1.05);
    pushWhalePoint(x, y, z, edgeGlow, 0.5, randRange(0.85, 1.15));
  }

  // --- 4. DORSAL FIN ---
  for (let i = 0; i < dorsalCount; i++) {
    const u = Math.random(); // height 0 -> 1
    const v = Math.random(); // front -> back

    const tAnchor = 0.66;
    const baseX = (0.5 - tAnchor) * bodyLength;
    const { topHeight } = getBodyProfile(tAnchor);
    const baseY = getSpineY(tAnchor) + topHeight * 0.94;

    const finH = 0.95;
    const sweepBack = Math.pow(u, 1.45) * 1.15;
    const chord = 1.45 * (1.0 - u * 0.88);

    const x = baseX - sweepBack - v * chord;
    const y = baseY + u * finH;
    const thickness = 0.14 * (1.0 - u * 0.8) * Math.sin(v * Math.PI);
    const z = randRange(-thickness, thickness);

    pushWhalePoint(x, y, z, randRange(0.85, 1.15), 0.5, 0.9);
  }

  // --- 5. AMBIENT STARDUST / BIOLUMINESCENT WAKE ---
  for (let i = 0; i < ambientCount; i++) {
    // Drift gently around and behind the whale like ocean stardust
    const x = randRange(-17.0, 14.0);
    const y = randRange(-8.5, 9.0);
    const z = randRange(-13.0, 13.0);

    // Keep immediate whale interior slightly clearer so silhouette pops
    const distToCenter = Math.hypot(x * 0.45, y, z);
    const pushOut = distToCenter < 4.5 ? 1.7 : 1.0;

    pushWhalePoint(
      x,
      y * pushOut,
      z * pushOut,
      randRange(0.32, 0.78),
      1.0,
      randRange(0.55, 1.15)
    );
  }

  return {
    count: totalCount,
    scatterPos,
    spherePos,
    explodeDir,
    whalePos,
    randomData,
  };
}
