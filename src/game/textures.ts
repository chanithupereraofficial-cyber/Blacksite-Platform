import * as THREE from 'three';

// Procedurally generate high-detail canvas textures for realistic casino materials

// 1. Classic Luxury Casino Carpet Texture (Burgundy with ornate gold & navy geometric/damask motifs)
export function createCasinoCarpetTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep luxury wine/burgundy base
  ctx.fillStyle = '#4a0e17';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven carpet noise
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  // Deep navy secondary interlocking ribbon lattice
  ctx.strokeStyle = '#101c36';
  ctx.lineWidth = 14;
  ctx.beginPath();
  for (let x = -256; x <= 768; x += 128) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 512, 512);
    ctx.moveTo(x + 512, 0);
    ctx.lineTo(x, 512);
  }
  ctx.stroke();

  // Opulent gold filigree medallions
  for (let x = 64; x < 512; x += 128) {
    for (let y = 64; y < 512; y += 128) {
      // Outer gold diamond
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, y - 36);
      ctx.lineTo(x + 36, y);
      ctx.lineTo(x, y + 36);
      ctx.lineTo(x - 36, y);
      ctx.closePath();
      ctx.stroke();

      // Inner floral rosette
      ctx.fillStyle = '#e5c158';
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();

      // Crimson accent core
      ctx.fillStyle = '#8b0000';
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 8);
  return texture;
}

// 2. Realistic Blackjack Table Felt Texture
export function createBlackjackFeltTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep emerald green casino felt
  ctx.fillStyle = '#064e3b';
  ctx.fillRect(0, 0, 1024, 512);

  // Felt texture grain
  for (let i = 0; i < 5000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.03)';
    ctx.fillRect(Math.random() * 1024, Math.random() * 512, 2, 2);
  }

  // Outer semi-circle player boundary (gold & white)
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(512, 40, 420, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(512, 40, 410, 0.16 * Math.PI, 0.84 * Math.PI);
  ctx.stroke();

  // "BLACKJACK PAYS 3 TO 2" Arc Text
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 30px "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.fillText('BLACKJACK PAYS 3 TO 2', 512, 210);

  ctx.font = 'bold 18px "Times New Roman", serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('DEALER MUST DRAW TO 16 AND STAND ON ALL 17s', 512, 245);
  ctx.fillText('INSURANCE PAYS 2 TO 1', 512, 275);

  // 7 Player Betting Spots (Betting circles & card placement boxes)
  const spotCount = 7;
  for (let i = 0; i < spotCount; i++) {
    const angle = 0.22 * Math.PI + (i / (spotCount - 1)) * 0.56 * Math.PI;
    const x = 512 + Math.cos(angle) * 360;
    const y = 40 + Math.sin(angle) * 360;

    // Betting circle
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 32, 0, Math.PI * 2);
    ctx.stroke();

    // Insurance box
    ctx.strokeRect(x - 22, y - 65, 44, 25);

    // Text in spot
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('BET', x, y + 4);
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 3. Realistic Roulette Table Felt Texture
export function createRouletteFeltTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep casino green felt
  ctx.fillStyle = '#064e3b';
  ctx.fillRect(0, 0, 1024, 512);

  // Felt texture grain
  for (let i = 0; i < 4000; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(0,0,0,0.1)' : 'rgba(255,255,255,0.03)';
    ctx.fillRect(Math.random() * 1024, Math.random() * 512, 2, 2);
  }

  // Draw 0 and 00 Green sections
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.fillStyle = '#15803d';
  ctx.fillRect(60, 100, 70, 240);
  ctx.strokeRect(60, 100, 70, 240);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('0', 95, 230);

  // 12 columns x 3 rows of numbers 1 to 36
  const redNumbers = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
  const startX = 130;
  const colW = 65;
  const rowH = 80;

  for (let col = 0; col < 12; col++) {
    for (let row = 0; row < 3; row++) {
      const num = col * 3 + (3 - row);
      const isRed = redNumbers.has(num);

      const x = startX + col * colW;
      const y = 100 + row * rowH;

      ctx.fillStyle = isRed ? '#dc2626' : '#0f172a';
      ctx.fillRect(x, y, colW, rowH);
      ctx.strokeRect(x, y, colW, rowH);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(String(num), x + colW / 2, y + rowH / 2 + 10);
    }
  }

  // Outside betting zones: 1st 12, 2nd 12, 3rd 12
  const outsideY = 340;
  const docW = colW * 4;
  for (let d = 0; d < 3; d++) {
    const x = startX + d * docW;
    ctx.strokeStyle = '#ffffff';
    ctx.strokeRect(x, outsideY, docW, 55);
    ctx.fillStyle = '#fef08a';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(`${d === 0 ? '1st 12' : d === 1 ? '2nd 12' : '3rd 12'}`, x + docW / 2, outsideY + 35);
  }

  // 1-18, EVEN, RED, BLACK, ODD, 19-36
  const bottomY = 395;
  const betW = (colW * 12) / 6;
  const bets = ['1-18', 'EVEN', 'RED', 'BLACK', 'ODD', '19-36'];
  for (let b = 0; b < 6; b++) {
    const x = startX + b * betW;
    if (bets[b] === 'RED') ctx.fillStyle = '#dc2626';
    else if (bets[b] === 'BLACK') ctx.fillStyle = '#0f172a';
    else ctx.fillStyle = '#064e3b';

    ctx.fillRect(x, bottomY, betW, 55);
    ctx.strokeStyle = '#ffffff';
    ctx.strokeRect(x, bottomY, betW, 55);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(bets[b], x + betW / 2, bottomY + 35);
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 4. Vibrant Animated Slot Machine Screen Texture
export function createSlotScreenTexture(
  jackpotValue: string,
  theme: string,
  glowColor: string = '#38bdf8'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  // Dark gloss background with neon bevel
  ctx.fillStyle = '#070a12';
  ctx.fillRect(0, 0, 512, 384);

  // Gradient Header
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, '#7c3aed');
  grad.addColorStop(0.3, glowColor);
  grad.addColorStop(0.7, '#ec4899');
  grad.addColorStop(1, '#f59e0b');
  ctx.fillStyle = grad;
  ctx.fillRect(8, 8, 496, 48);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 24px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = '#000000';
  ctx.shadowBlur = 6;
  ctx.fillText(theme, 256, 40);
  ctx.shadowBlur = 0;

  // Jackpot Banner
  ctx.fillStyle = '#111827';
  ctx.fillRect(16, 62, 480, 38);
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(16, 62, 480, 38);

  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 18px monospace';
  ctx.fillText(`★ GRAND JACKPOT: ${jackpotValue} ★`, 256, 87);

  // 4 Reel Windows with Vivid Symbols and Golden Frames
  const reelCount = 4;
  const reelW = 110;
  const reelH = 175;
  const symbols = [
    ['💎', '7️⃣', '👑'],
    ['🍒', '💎', '7️⃣'],
    ['7️⃣', '🔔', '🍀'],
    ['👑', '7️⃣', '💎']
  ];

  for (let r = 0; r < reelCount; r++) {
    const rx = 20 + r * 120;
    const ry = 108;

    // Reel background
    const rGrad = ctx.createLinearGradient(rx, ry, rx, ry + reelH);
    rGrad.addColorStop(0, '#ffffff');
    rGrad.addColorStop(0.5, '#f8fafc');
    rGrad.addColorStop(1, '#e2e8f0');
    ctx.fillStyle = rGrad;
    ctx.fillRect(rx, ry, reelW, reelH);

    ctx.strokeStyle = glowColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(rx, ry, reelW, reelH);

    // Symbols
    ctx.font = '38px sans-serif';
    ctx.fillText(symbols[r][0], rx + reelW / 2, ry + 46);
    ctx.fillText(symbols[r][1], rx + reelW / 2, ry + 102);
    ctx.fillText(symbols[r][2], rx + reelW / 2, ry + 156);

    // Glowing paylines
    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(rx, ry + 96);
    ctx.lineTo(rx + reelW, ry + 96);
    ctx.stroke();
  }

  // Footer: Credits & Bet Bar
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(16, 292, 480, 78);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 292, 480, 78);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('CREDITS: 14,850', 32, 324);
  ctx.fillText('BET: 250', 32, 352);

  ctx.fillStyle = '#4ade80';
  ctx.textAlign = 'right';
  ctx.fillText('WIN: $3,750.00', 480, 324);
  ctx.fillStyle = '#facc15';
  ctx.fillText('LINES: 40 [MAX BET]', 480, 352);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 4b. Arched Crown Topper Marquee Artwork Texture
export function createSlotMarqueeTexture(
  theme: string,
  glowColor: string,
  jackpotValue: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Radiant sunset / cosmic gradient matching uploaded image
  const bg = ctx.createRadialGradient(256, 128, 20, 256, 128, 250);
  bg.addColorStop(0, '#fef08a');
  bg.addColorStop(0.3, glowColor);
  bg.addColorStop(0.7, '#4a044e');
  bg.addColorStop(1, '#0f051d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  // Sparkling starburst rays
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
  ctx.lineWidth = 2;
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
    ctx.beginPath();
    ctx.moveTo(256, 128);
    ctx.lineTo(256 + Math.cos(a) * 300, 128 + Math.sin(a) * 300);
    ctx.stroke();
  }

  // Golden arched crown header ribbon
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(256, 68, 48, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '40px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('👑', 256, 82);

  // 3D Beveled Theme Title
  ctx.font = '900 32px "Arial Black", Impact, sans-serif';
  ctx.fillStyle = '#000000';
  ctx.fillText(theme, 258, 138);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(theme, 256, 136);

  // Progressive Jackpot Ribbon
  ctx.fillStyle = '#000000';
  ctx.fillRect(40, 160, 432, 46);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 160, 432, 46);

  ctx.fillStyle = '#facc15';
  ctx.font = 'bold 22px monospace';
  ctx.fillText(jackpotValue, 256, 192);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('★ HIGH ROLLER PROGRESSIVE MULTIPLIER ★', 256, 230);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 4c. Upper Bonus Video Screen Texture
export function createSlotUpperScreenTexture(
  theme: string,
  jackpotValue: string,
  glowColor: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#090d16';
  ctx.fillRect(0, 0, 512, 256);

  // 4 Tier Jackpot Meters (Grand, Major, Minor, Mini)
  const tiers = [
    { name: 'GRAND', val: jackpotValue, color: '#facc15' },
    { name: 'MAJOR', val: '$12,450.00', color: '#38bdf8' },
    { name: 'MINOR', val: '$1,250.00', color: '#ec4899' },
    { name: 'MINI', val: '$250.00', color: '#4ade80' },
  ];

  tiers.forEach((t, i) => {
    const y = 14 + i * 56;
    ctx.fillStyle = '#172033';
    ctx.fillRect(16, y, 480, 48);
    ctx.strokeStyle = t.color;
    ctx.lineWidth = 2;
    ctx.strokeRect(16, y, 480, 48);

    ctx.fillStyle = t.color;
    ctx.font = '900 16px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(t.name, 34, y + 31);

    ctx.font = 'bold 20px monospace';
    ctx.textAlign = 'right';
    ctx.fillText(t.val, 480, y + 32);
  });

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 5. Polished Black Marble with Gold Veins
export function createMarbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#111827';
  ctx.fillRect(0, 0, 512, 512);

  // Soft cloudy marble shades
  for (let i = 0; i < 20; i++) {
    ctx.fillStyle = `rgba(30, 41, 59, ${0.1 + Math.random() * 0.15})`;
    ctx.beginPath();
    ctx.arc(Math.random() * 512, Math.random() * 512, 60 + Math.random() * 120, 0, Math.PI * 2);
    ctx.fill();
  }

  // Organic gold marble veins
  ctx.strokeStyle = '#ca8a04';
  ctx.lineWidth = 2.5;
  for (let v = 0; v < 6; v++) {
    ctx.beginPath();
    let x = Math.random() * 512;
    let y = 0;
    ctx.moveTo(x, y);
    while (y < 512) {
      x += (Math.random() - 0.5) * 50;
      y += 20 + Math.random() * 40;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

// 6. Realistic Server Rack Front Plate Texture
export function createServerRackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0b0f19';
  ctx.fillRect(0, 0, 256, 512);

  // 12 Server units (1U / 2U slots)
  for (let u = 0; u < 12; u++) {
    const y = u * 42 + 4;
    ctx.fillStyle = '#131b2e';
    ctx.fillRect(8, y, 240, 38);
    ctx.strokeStyle = '#27354f';
    ctx.lineWidth = 1;
    ctx.strokeRect(8, y, 240, 38);

    // Mesh air holes
    ctx.fillStyle = '#060911';
    for (let hx = 20; hx < 150; hx += 8) {
      for (let hy = y + 8; hy < y + 30; hy += 6) {
        ctx.fillRect(hx, hy, 4, 3);
      }
    }

    // Drive bays
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(160, y + 6, 26, 26);
    ctx.fillRect(190, y + 6, 26, 26);

    // Status LEDs (Green, Blue, flashing)
    ctx.fillStyle = Math.random() > 0.1 ? '#10b981' : '#ef4444';
    ctx.beginPath();
    ctx.arc(230, y + 14, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#38bdf8';
    ctx.beginPath();
    ctx.arc(230, y + 24, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 9. Industrial Yellow & Black Caution Hazard Stripe Texture
export function createHazardStripeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = '#0f172a';
  const stripeWidth = 32;
  ctx.beginPath();
  for (let x = -256; x < 512; x += stripeWidth * 2) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x + stripeWidth, 0);
    ctx.lineTo(x + stripeWidth + 256, 256);
    ctx.lineTo(x + 256, 256);
    ctx.closePath();
  }
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

// 10. Tactical Holographic Facility Map Texture (SOC Command Room)
export function createTacticalMapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Dark cyber background
  ctx.fillStyle = '#060a12';
  ctx.fillRect(0, 0, 512, 512);

  // Grid
  ctx.strokeStyle = 'rgba(14, 165, 233, 0.18)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 512; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Header Title
  ctx.fillStyle = '#00f0ff';
  ctx.font = 'bold 18px monospace';
  ctx.fillText('FACILITY SECURITY TOPOLOGY MATRIX', 24, 38);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px monospace';
  ctx.fillText('ONYX RESORT // RESTRICTED INFRASTRUCTURE', 24, 58);

  // Zone 1: Exterior & Lobby
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(40, 80, 200, 160);
  ctx.fillStyle = 'rgba(56, 189, 248, 0.08)';
  ctx.fillRect(40, 80, 200, 160);
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('SEC-01: CASINO LOBBY', 50, 105);
  ctx.font = '10px monospace';
  ctx.fillText('STATUS: SECURED [VLAN 10]', 50, 125);

  // Zone 2: Facilities / Staff Corridor
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(270, 80, 200, 160);
  ctx.fillStyle = 'rgba(245, 158, 11, 0.08)';
  ctx.fillRect(270, 80, 200, 160);
  ctx.fillStyle = '#f59e0b';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('SEC-02: SERVICE CORRIDOR', 280, 105);
  ctx.font = '10px monospace';
  ctx.fillText('SCADA RELAYS: MONITORED', 280, 125);

  // Zone 3: SOC Command
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(40, 270, 200, 160);
  ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
  ctx.fillRect(40, 270, 200, 160);
  ctx.fillStyle = '#10b981';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('SEC-03: SECURITY OPS CENTER', 50, 295);
  ctx.font = '10px monospace';
  ctx.fillText('CCTV 1-16: ACTIVE REC', 50, 315);

  // Zone 4: Core Server Vault
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 3;
  ctx.strokeRect(270, 270, 200, 160);
  ctx.fillStyle = 'rgba(239, 68, 68, 0.12)';
  ctx.fillRect(270, 270, 200, 160);
  ctx.fillStyle = '#ef4444';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('SEC-04: CORE SERVER VAULT', 280, 295);
  ctx.font = '10px monospace';
  ctx.fillText('AIR-GAP STATUS: ARMED', 280, 315);

  // Concentric radar rings
  ctx.strokeStyle = 'rgba(0, 240, 255, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(256, 256, 60, 0, Math.PI * 2);
  ctx.arc(256, 256, 120, 0, Math.PI * 2);
  ctx.stroke();

  // Footer status bar
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(20, 460, 472, 34);
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(40, 477, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 11px monospace';
  ctx.fillText('ALL PERIMETER BIO-METRICS & AIRLOCK SENSORS ONLINE', 58, 481);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 11. Security Operations Incident & Shift Whiteboard Texture
export function createWhiteboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  // Whiteboard gloss surface
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 512, 320);

  // Aluminum frame
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 8;
  ctx.strokeRect(0, 0, 512, 320);

  // Header Title
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 18px "Courier New", monospace';
  ctx.fillText('SOC SHIFT LOG // NIGHT ROTATION', 20, 36);

  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(20, 46);
  ctx.lineTo(492, 46);
  ctx.stroke();

  // Notes
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText('• 22:00 Shift briefing complete with Engineering.', 24, 80);
  ctx.fillText('• Facilities SCADA workbench Relay 09 requires', 24, 110);
  ctx.fillText('  manual calibration after mechanical retrofit.', 36, 130);

  ctx.fillStyle = '#dc2626';
  ctx.fillText('• ALERT: External airlock keypad reset to shift code.', 24, 170);
  ctx.fillText('• DO NOT share emergency recovery tokens in chat.', 24, 200);

  ctx.fillStyle = '#047857';
  ctx.fillText('• Vault biometric seals: Pass 100%', 24, 240);
  ctx.fillText('• Backup power generators: 60Hz nominal.', 24, 270);

  // Sticky Note
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(360, 65, 120, 110);
  ctx.fillStyle = '#854d0e';
  ctx.font = 'bold 11px cursive, sans-serif';
  ctx.fillText('REMINDER:', 370, 90);
  ctx.fillText('Check fish tank', 370, 115);
  ctx.fillText('IoT bridge!', 370, 135);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

// 12. Staff Lounge Snack / Beverage Vending Machine Texture
export function createVendingMachineTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Machine body
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 256, 512);

  // Illuminated glass display area
  ctx.fillStyle = '#e0f2fe';
  ctx.fillRect(20, 40, 160, 360);

  // Shelves
  const shelves = [80, 140, 200, 260, 320];
  for (const y of shelves) {
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(20, y, 160, 4);

    // Colorful cans/bottles on shelf
    const colors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
    for (let c = 0; c < 5; c++) {
      ctx.fillStyle = colors[(c + y) % colors.length];
      ctx.fillRect(30 + c * 30, y - 28, 18, 28);
      // Silver cap
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(32 + c * 30, y - 31, 14, 3);
    }
  }

  // Keypad & Bill acceptor column on right
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(190, 40, 56, 360);

  // Digital LED price display
  ctx.fillStyle = '#000000';
  ctx.fillRect(196, 60, 44, 24);
  ctx.fillStyle = '#22c55e';
  ctx.font = 'bold 12px monospace';
  ctx.fillText('$1.75', 200, 77);

  // Buttons
  ctx.fillStyle = '#64748b';
  for (let r = 0; r < 4; r++) {
    for (let col = 0; col < 2; col++) {
      ctx.fillRect(200 + col * 20, 100 + r * 22, 14, 14);
    }
  }

  // Dispenser bottom flap
  ctx.fillStyle = '#020617';
  ctx.fillRect(20, 420, 216, 60);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 420, 216, 60);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
