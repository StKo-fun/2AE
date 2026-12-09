/**
 * Procedural 3D Humpback Whale particle cloud generator (Pass 2 - Anatomically Refined).
 * Generates 28,000 structured particles with surface normals for Fresnel rim lighting:
 *  - Golden-angle Fibonacci celestial sphere + 3 tilted orbital rings + inner core
 *  - Broad U-shaped humpback rostrum, cranium arch, 18 throat pleats, 22 meridian lines,
 *    S-curved mouth cleft, supraorbital brow, muscular caudal peduncle
 *  - Swept scythe pectoral wings with tubercles & natural downward dihedral
 *  - S-curved crescent butterfly tail fluke with sharp pointed tips & central V-notch
 *  - Falcate dorsal fin with smooth base fillet
 *  - Tip-aligned helical vortex wake + wide 3D parallax stardust
 */

function randRange(min, max) {
  return min + Math.random() * (max - min);
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

/**
 * Graceful diving/ascending S-curve spine along body parameter t in [0, 1] (0 = snout, 1 = tail base)
 */
export function getSpineY(t) {
  return 0.54 * Math.sin(t * Math.PI * 1.28 - 0.1) - 0.44 * Math.pow(t, 1.55) + 0.16;
}

/**
 * Cross-section profile along t in [0, 1]
 * Broad rounded U-shaped whale snout + full throat + muscular caudal peduncle
 */
export function getBodyProfile(t) {
  // Rapid rounded expansion from t=0 so the snout is a broad U-shape, not a sharp cone
  const snoutWidthRise = Math.pow(smoothstep(0.0, 0.22, t), 0.36);
  const snoutHeightRise = Math.pow(smoothstep(0.0, 0.24, t), 0.42);
  const tailTaper = Math.pow(1.0 - smoothstep(0.24, 1.0, t), 1.24);

  // Lateral width: wide across pectoral shoulders, gracefully compressed at peduncle
  const peduncleCompress = 1.0 - 0.56 * smoothstep(0.66, 1.0, t);
  const halfWidth = (0.28 + 2.15 * snoutWidthRise * tailTaper) * peduncleCompress;

  // Dorsal arch & peduncle keel
  const rostrumProfile = 0.78 + 0.22 * smoothstep(0.05, 0.24, t);
  const backArch = 1.0 + 0.15 * Math.sin(smoothstep(0.16, 0.62, t) * Math.PI);
  const peduncleKeel = 0.36 * smoothstep(0.72, 1.0, t) + 0.14 * (1.0 - smoothstep(0.0, 0.2, t));
  const topHeight =
    (0.22 + 1.54 * snoutHeightRise * Math.pow(1.0 - smoothstep(0.28, 1.0, t), 1.16)) *
      rostrumProfile *
      backArch +
    peduncleKeel * 0.55;

  // Deep arched mandible & expandable ventral throat pouch (t in [0.04, 0.50])
  const throatBulge = 1.0 + 0.32 * Math.sin(smoothstep(0.04, 0.48, t) * Math.PI);
  const bottomHeight =
    (0.2 +
      1.72 *
        Math.pow(smoothstep(0.0, 0.22, t), 0.46) *
        Math.pow(1.0 - smoothstep(0.28, 0.98, t), 1.44)) *
      throatBulge +
    peduncleKeel * 0.45;

  return { halfWidth, topHeight, bottomHeight };
}

function normalizeVec3(x, y, z) {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

/**
 * Generates all particle buffer attributes for the scene.
 * @param {number} totalCount Total number of particles (default 28000)
 */
export function generateParticleData(totalCount = 28000) {
  const scatterPos = new Float32Array(totalCount * 3);
  const spherePos = new Float32Array(totalCount * 3);
  const explodeDir = new Float32Array(totalCount * 3);
  const whalePos = new Float32Array(totalCount * 3);
  const whaleNormal = new Float32Array(totalCount * 3);
  const randomData = new Float32Array(totalCount * 4);
  // randomData: [sizeFactor, phaseOffset, brightness, partType]
  // partType: 0.0 = body skin/interior, 0.5 = streamlines/pleats/fins/jaw, 1.0 = wake/stardust

  // Pre-build shuffled sphere positions so Fibonacci sphere is evenly distributed across all whale parts
  const sphereTemp = new Float32Array(totalCount * 3);
  const fibCount = Math.floor(totalCount * 0.72);
  const ringCount = Math.floor(totalCount * 0.14);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < totalCount; i++) {
    const i3 = i * 3;
    let sx, sy, sz;

    if (i < fibCount) {
      const yUnit = 1.0 - (2.0 * (i + 0.5)) / fibCount;
      const rUnit = Math.sqrt(Math.max(0.0, 1.0 - yUnit * yUnit));
      const theta = goldenAngle * i;
      const r = 5.3 + randRange(-0.11, 0.11);
      sx = r * rUnit * Math.cos(theta);
      sy = r * yUnit;
      sz = r * rUnit * Math.sin(theta);
    } else if (i < fibCount + ringCount) {
      const ringIdx = i % 3;
      const angle = Math.random() * Math.PI * 2;
      const r = randRange(5.65, 6.85);
      const thicknessY = randRange(-0.12, 0.12);
      const rx = r * Math.cos(angle);
      const ry = thicknessY;
      const rz = r * Math.sin(angle);

      const tiltX = ringIdx === 0 ? 0.18 : ringIdx === 1 ? 0.62 : -0.54;
      const tiltZ = ringIdx === 0 ? -0.12 : ringIdx === 1 ? 0.44 : 0.48;
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const y1 = ry * cosX - rz * sinX;
      const z1 = ry * sinX + rz * cosX;
      const cosZ = Math.cos(tiltZ);
      const sinZ = Math.sin(tiltZ);
      sx = rx * cosZ - y1 * sinZ;
      sy = rx * sinZ + y1 * cosZ;
      sz = z1;
    } else {
      const spTheta = Math.random() * Math.PI * 2;
      const spPhi = Math.acos(2 * Math.random() - 1);
      const r = 3.7 * Math.pow(Math.random(), 0.72);
      sx = r * Math.sin(spPhi) * Math.cos(spTheta);
      sy = r * Math.cos(spPhi);
      sz = r * Math.sin(spPhi) * Math.sin(spTheta);
    }

    sphereTemp[i3] = sx;
    sphereTemp[i3 + 1] = sy;
    sphereTemp[i3 + 2] = sz;
  }

  const slotOrder = new Uint32Array(totalCount);
  for (let i = 0; i < totalCount; i++) slotOrder[i] = i;
  for (let i = totalCount - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = slotOrder[i];
    slotOrder[i] = slotOrder[j];
    slotOrder[j] = tmp;
  }

  const bodyTotal = Math.floor(totalCount * 0.55);      // 15,400
  const pectoralTotal = Math.floor(totalCount * 0.17);  // 4,760 (2,380 per side)
  const flukeTotal = Math.floor(totalCount * 0.135);    // 3,780
  const dorsalTotal = Math.floor(totalCount * 0.025);   // 700
  const wakeAndAmbientTotal = totalCount - bodyTotal - pectoralTotal - flukeTotal - dorsalTotal;

  let idx = 0;

  const pushWhalePoint = (
    wx,
    wy,
    wz,
    nx,
    ny,
    nz,
    brightness,
    partType,
    sizeScale = 1.0
  ) => {
    if (idx >= totalCount) return;
    const i3 = idx * 3;
    const i4 = idx * 4;

    whalePos[i3] = wx;
    whalePos[i3 + 1] = wy;
    whalePos[i3 + 2] = wz;

    const [unx, uny, unz] = normalizeVec3(nx, ny, nz);
    whaleNormal[i3] = unx;
    whaleNormal[i3 + 1] = uny;
    whaleNormal[i3 + 2] = unz;

    // 1) Initial scattered 3D cosmic field
    const sTheta = Math.random() * Math.PI * 2;
    const sPhi = Math.acos(2 * Math.random() - 1);
    const sRadius = randRange(16, 48);
    scatterPos[i3] = sRadius * Math.sin(sPhi) * Math.cos(sTheta);
    scatterPos[i3 + 1] = sRadius * Math.cos(sPhi) * 0.72;
    scatterPos[i3 + 2] = sRadius * Math.sin(sPhi) * Math.sin(sTheta);

    // 2) Shuffled structured sphere slot
    const spSlot3 = slotOrder[idx] * 3;
    spherePos[i3] = sphereTemp[spSlot3];
    spherePos[i3 + 1] = sphereTemp[spSlot3 + 1];
    spherePos[i3 + 2] = sphereTemp[spSlot3 + 2];

    // 3) Outward radial explosion direction for Cubic Bezier P1
    const eTheta = Math.random() * Math.PI * 2;
    const ePhi = Math.acos(2 * Math.random() - 1);
    const speed = randRange(10.5, 25.0) * (partType > 0.8 ? 1.3 : 1.0);
    explodeDir[i3] = Math.sin(ePhi) * Math.cos(eTheta) * speed;
    explodeDir[i3 + 1] = Math.cos(ePhi) * speed;
    explodeDir[i3 + 2] = Math.sin(ePhi) * Math.sin(eTheta) * speed;

    // 4) Per-particle attributes
    randomData[i4] = sizeScale * randRange(0.7, 1.35);
    randomData[i4 + 1] = Math.random() * Math.PI * 2;
    randomData[i4 + 2] = brightness;
    randomData[i4 + 3] = partType;

    idx++;
  };

  const bodyLength = 19.0;

  const evalTorsoPoint = (t, angle, radialFactor) => {
    const x = (0.5 - t) * bodyLength;
    const spineY = getSpineY(t);
    const { halfWidth, topHeight, bottomHeight } = getBodyProfile(t);

    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const verticalRadius = sinA >= 0 ? topHeight : bottomHeight;

    let y = spineY + sinA * verticalRadius * radialFactor;
    const z = cosA * halfWidth * radialFactor;

    // Gentle rostrum flattening on upper front snout
    if (t < 0.14 && sinA > 0) {
      y -= (0.14 - t) * 0.75 * sinA;
    }

    const ny = sinA / Math.max(verticalRadius, 0.15);
    const nz = cosA / Math.max(halfWidth, 0.15);
    const nx = t < 0.2 ? (0.2 - t) * 1.6 : -(t - 0.35) * 0.35;

    return { x, y, z, nx, ny, nz };
  };

  // --- 1. WHALE BODY ---
  const mouthCount = 560;
  const browCount = 80;
  const pleatCount = 2600;
  const meridianCount = 2800;
  const skinCount = bodyTotal - mouthCount - browCount - pleatCount - meridianCount;

  // 1a. Explicit S-curved glowing mouth cleft
  for (let i = 0; i < mouthCount; i++) {
    const t = randRange(0.008, 0.245);
    const side = i % 2 === 0 ? 1 : -1;
    const sCurve = -0.09 * Math.sin(smoothstep(0.008, 0.24, t) * Math.PI * 1.3) + 0.04;
    const angle = side > 0 ? sCurve + randRange(-0.016, 0.016) : Math.PI - sCurve + randRange(-0.016, 0.016);
    const p = evalTorsoPoint(t, angle, 1.005);
    pushWhalePoint(p.x, p.y, p.z, p.nx, p.ny, p.nz, randRange(1.02, 1.32), 0.5, 1.1);
  }

  // 1b. Supraorbital brow / eye accent at t ~ 0.22
  for (let i = 0; i < browCount; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const t = 0.22 + randRange(-0.014, 0.014);
    const angle = side > 0 ? 0.12 + randRange(-0.025, 0.025) : Math.PI - 0.12 + randRange(-0.025, 0.025);
    const p = evalTorsoPoint(t, angle, 1.02);
    pushWhalePoint(p.x, p.y, p.z, p.nx, p.ny, p.nz, randRange(1.15, 1.38), 0.5, 1.14);
  }

  // 1c. 18 continuous ventral throat pleat curves (t in [0.03, 0.50])
  const numPleats = 18;
  for (let i = 0; i < pleatCount; i++) {
    const pleatIdx = i % numPleats;
    const pleatFrac = (pleatIdx / (numPleats - 1)) * 2 - 1;
    const t = randRange(0.03, 0.5);
    const spread = 0.9 - 0.22 * smoothstep(0.32, 0.5, t);
    const angle = -Math.PI * 0.5 + pleatFrac * spread + randRange(-0.008, 0.008);
    const p = evalTorsoPoint(t, angle, 1.004);
    const fadeEnds = smoothstep(0.03, 0.08, t) * (1.0 - smoothstep(0.42, 0.5, t));
    const b = randRange(0.84, 1.15) * (0.65 + 0.35 * fadeEnds);
    pushWhalePoint(p.x, p.y, p.z, p.nx, p.ny, p.nz, b, 0.5, 0.96);
  }

  // 1d. 22 longitudinal meridian streamlines running head-to-tail
  const numMeridians = 22;
  for (let i = 0; i < meridianCount; i++) {
    const mIdx = i % numMeridians;
    const t = Math.pow(Math.random(), 0.88);
    const baseAngle = (mIdx / numMeridians) * Math.PI * 2;
    const angle = baseAngle + randRange(-0.012, 0.012);
    const p = evalTorsoPoint(t, angle, 1.003);
    const dorsalBoost = Math.sin(angle) > 0.7 ? 1.12 : 0.94;
    pushWhalePoint(p.x, p.y, p.z, p.nx, p.ny, p.nz, randRange(0.76, 1.06) * dorsalBoost, 0.5, 0.92);
  }

  // 1e. Smooth surface skin + subtle 10% soft subsurface interior
  for (let i = 0; i < skinCount; i++) {
    const t = Math.pow(Math.random(), 0.88);
    const angle = Math.random() * Math.PI * 2;
    const isInterior = Math.random() < 0.1;
    const radialFactor = isInterior
      ? Math.pow(Math.random(), 0.55) * 0.9
      : randRange(0.97, 1.01);

    const p = evalTorsoPoint(t, angle, radialFactor);
    const sinA = Math.sin(angle);

    let brightness = isInterior ? randRange(0.26, 0.42) : randRange(0.55, 0.92);
    if (!isInterior && Math.abs(sinA) > 0.9) {
      brightness = Math.max(brightness, randRange(0.88, 1.14));
    }
    pushWhalePoint(p.x, p.y, p.z, p.nx, p.ny, p.nz, brightness, 0.0, isInterior ? 0.85 : 1.0);
  }

  // --- 2. PECTORAL FINS (Swept scythe wings with natural downward dihedral) ---
  const perPectoral = Math.floor(pectoralTotal / 2);
  const pecTipPos = { 1: null, [-1]: null };
  for (const side of [-1, 1]) {
    const evalPec = (u, v) => {
      const baseX = 3.5;
      const baseY = -0.82;
      const baseZ = side * 1.48;
      const finLength = 5.45;

      const shoulderFlare = 1.0 + 0.42 * (1.0 - smoothstep(0.0, 0.18, u));
      // Graceful scythe sweep backward
      const sweepX = -u * 2.85 - Math.pow(u, 2.0) * 1.55;
      // Gentle downward & outward arch (never curling awkwardly above the spine)
      const dropY = -u * 1.12 - Math.sin(u * Math.PI) * 0.62;
      const spanZ = side * (u * finLength);

      const chord =
        (1.22 * (1.0 - Math.pow(u, 1.35)) + 0.08 * (1.0 - Math.pow(u, 2.5))) *
        shoulderFlare *
        smoothstep(0.0, 0.06, u + 0.04);

      const tubercle = v > 0.62 ? Math.sin(u * Math.PI * 9.0) * 0.085 * (1.0 - u * 0.5) : 0.0;
      const x = baseX + sweepX + v * chord * 0.62 + tubercle;
      const z = baseZ + spanZ + side * v * chord * 0.1;
      const thickness = (1.0 - v * v) * 0.2 * (1.0 - u * 0.78);
      const yOffset = randRange(-thickness, thickness);
      const y = baseY + dropY + yOffset + v * 0.08;
      return { x, y, z, yOffset };
    };

    pecTipPos[side] = evalPec(1.0, 0.0);

    for (let i = 0; i < perPectoral; i++) {
      const isEdge = i < perPectoral * 0.22;
      const u = Math.pow(Math.random(), 0.85);
      const v = isEdge
        ? Math.random() < 0.72
          ? randRange(0.8, 1.0)
          : randRange(-1.0, -0.82)
        : randRange(-1, 1);

      const { x, y, z, yOffset } = evalPec(u, v);
      const nySign = yOffset >= 0 ? 1 : -1;
      const edgeGlow = isEdge || u > 0.88 ? randRange(1.04, 1.32) : randRange(0.66, 0.96);
      pushWhalePoint(
        x,
        y,
        z,
        -0.12,
        nySign * 0.95,
        side * 0.25,
        edgeGlow,
        0.5,
        isEdge ? 1.06 : 0.92
      );
    }
  }

  // --- 3. TAIL FLUKE (S-curved Crescent Wing with Crisp Pointed Tips & Central V-Notch) ---
  const evalFluke = (u, v, side) => {
    const baseX = -8.95;
    const baseY = getSpineY(0.99);
    const halfSpan = 4.35;

    // S-curved swept leading edge curving gracefully to pointed outer tips
    const leadX = baseX - Math.pow(u, 1.18) * 2.55 + Math.sin(u * Math.PI) * 0.28;
    // Crisp central V-notch at u = 0 AND smooth taper to zero chord at u = 1 (pointed tips!)
    const notchDepth = (1.0 - smoothstep(0.0, 0.16, u)) * 0.66;
    const tipTaper = Math.sin(Math.pow(u, 0.72) * Math.PI);
    const chord = (2.05 * tipTaper + 0.14 * (1.0 - Math.pow(u, 2.0))) * (1.0 - notchDepth);
    const trailX = leadX - chord;

    const x = leadX + v * (trailX - leadX);
    const z = side * (0.05 + u * halfSpan);
    const curlY = Math.pow(u, 1.8) * 0.42 - v * 0.14;
    const thickness = Math.sin(v * Math.PI) * 0.16 * (1.0 - u * 0.8);
    const yOffset = randRange(-thickness, thickness);
    const y = baseY + curlY + yOffset;
    return { x, y, z, yOffset };
  };

  for (let i = 0; i < flukeTotal; i++) {
    const side = i % 2 === 0 ? 1 : -1;
    const isOutlineOrRib = i < flukeTotal * 0.26;
    const u = Math.pow(Math.random(), 0.78);
    let v = Math.random();
    if (isOutlineOrRib) {
      if (Math.random() < 0.65) {
        v = Math.random() < 0.55 ? randRange(0.0, 0.08) : randRange(0.92, 1.0);
      } else {
        const rib = (Math.floor(Math.random() * 6) + 1) / 7;
        v = rib + randRange(-0.015, 0.015);
      }
    }

    const { x, y, z, yOffset } = evalFluke(u, v, side);
    const nySign = yOffset >= 0 ? 1 : -1;
    const edgeGlow = v < 0.1 || v > 0.9 || u > 0.86 ? randRange(1.04, 1.3) : randRange(0.72, 1.0);
    pushWhalePoint(
      x,
      y,
      z,
      -0.1,
      nySign * 0.96,
      side * 0.2,
      edgeGlow,
      0.5,
      isOutlineOrRib ? 1.04 : 0.92
    );
  }

  // --- 4. FALCATE DORSAL FIN (at t = 0.67 with smooth base fillet) ---
  for (let i = 0; i < dorsalTotal; i++) {
    const u = Math.pow(Math.random(), 0.85);
    const v = Math.random();

    const tAnchor = 0.67;
    const baseX = (0.5 - tAnchor) * bodyLength;
    const { topHeight } = getBodyProfile(tAnchor);
    const baseY = getSpineY(tAnchor) + topHeight * 0.9;

    const finH = 1.05;
    const sweepBack = Math.pow(u, 1.48) * 1.25;
    const fillet = 1.0 + 0.55 * (1.0 - smoothstep(0.0, 0.22, u));
    const chord = 1.42 * (1.0 - u * 0.86) * fillet;

    const x = baseX - sweepBack - v * chord + 0.45 * (1.0 - u);
    const y = baseY + u * finH;
    const thickness = 0.13 * (1.0 - u * 0.78) * Math.sin(v * Math.PI);
    const zOffset = randRange(-thickness, thickness);

    const edgeGlow = v < 0.14 || u > 0.82 ? randRange(1.05, 1.28) : randRange(0.82, 1.08);
    pushWhalePoint(x, y, zOffset, 0.05, 0.25, zOffset >= 0 ? 1 : -1, edgeGlow, 0.5, 0.95);
  }

  // --- 5. TIP-ALIGNED HELICAL VORTEX WAKE + ABYSSAL STARDUST ---
  const wakeCount = Math.floor(wakeAndAmbientTotal * 0.28);
  const ambientCount = wakeAndAmbientTotal - wakeCount;

  const flukeTipPos = evalFluke(1.0, 0.5, 1);
  const flukeTipNeg = evalFluke(1.0, 0.5, -1);
  const tipAnchors = [
    pecTipPos[1],
    pecTipPos[-1],
    flukeTipPos,
    flukeTipNeg,
  ];
  for (let i = 0; i < wakeCount; i++) {
    const anchor = tipAnchors[i % tipAnchors.length];
    const s = Math.random();
    const swirl = s * 5.2 + (i % 2) * Math.PI;
    const radius = 0.06 + s * 0.55;
    const wx = anchor.x - s * 7.2;
    const wy = anchor.y + Math.sin(swirl) * radius + s * 0.25;
    const wz = anchor.z + Math.cos(swirl) * radius;
    const b = randRange(0.36, 0.68) * (1.0 - s * 0.58);
    pushWhalePoint(wx, wy, wz, 0, 1, 0, b, 1.0, randRange(0.55, 0.9));
  }

  for (let i = 0; i < ambientCount; i++) {
    const x = randRange(-20.0, 17.0);
    const y = randRange(-10.5, 10.5);
    const z = randRange(-15.0, 15.0);
    const distToCenter = Math.hypot(x * 0.42, y, z);
    const pushOut = distToCenter < 5.2 ? 1.85 : 1.0;

    pushWhalePoint(
      x,
      y * pushOut,
      z * pushOut,
      0,
      1,
      0,
      randRange(0.28, 0.72),
      1.0,
      randRange(0.5, 1.05)
    );
  }

  return {
    count: idx,
    scatterPos,
    spherePos,
    explodeDir,
    whalePos,
    whaleNormal,
    randomData,
  };
}
