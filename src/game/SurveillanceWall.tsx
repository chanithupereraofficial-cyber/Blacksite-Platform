import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { sound } from '../audio/soundEngine';

// =============================================================================
// CAMERA FEED CONFIGURATION
// =============================================================================
interface CameraMeta {
  id: string;
  camCode: string;
  name: string;
  zone: string;
  colorTheme: string;
}

const CAMERAS: CameraMeta[] = [
  {
    id: 'CCTV-EXTERIOR',
    camCode: 'CAM-01',
    name: 'EXTERIOR // PERIMETER & ENTRANCE',
    zone: 'ZONE A: FRONT COURTYARD',
    colorTheme: '#38bdf8',
  },
  {
    id: 'CCTV-LOBBY',
    camCode: 'CAM-02',
    name: 'CASINO FLOOR // HIGH-LIMIT SALON',
    zone: 'ZONE B: GAMING TABLES & AQUARIUM',
    colorTheme: '#fbbf24',
  },
  {
    id: 'CCTV-SERVICE',
    camCode: 'CAM-03',
    name: 'SERVICE CORRIDOR // SCADA & BREAK',
    zone: 'ZONE C: RESTRICTED RELAY ACCESS',
    colorTheme: '#4ade80',
  },
  {
    id: 'CCTV-VAULT',
    camCode: 'CAM-04',
    name: 'SERVER VAULT // QUANTUM AIRLOCK',
    zone: 'ZONE D: AIR-GAPPED CORE',
    colorTheme: '#00f0ff',
  },
];

// Helper to format live date/time string
function getTimestampString(offsetSec = 0): string {
  const now = new Date(Date.now() + offsetSec * 1000);
  const pad = (n: number) => String(n).padStart(2, '0');
  const y = now.getFullYear();
  const m = pad(now.getMonth() + 1);
  const d = pad(now.getDate());
  const hh = pad(now.getHours());
  const mm = pad(now.getMinutes());
  const ss = pad(now.getSeconds());
  return `${y}-${m}-${d} ${hh}:${mm}:${ss}`;
}

// =============================================================================
// PROCEDURAL CANVAS CCTV RENDERERS
// =============================================================================
function drawExteriorFeed(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  // 1. Dark Night Sky Background with subtle stars
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#040711');
  skyGrad.addColorStop(0.65, '#0b1329');
  skyGrad.addColorStop(1, '#1e293b');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Twinkling background stars
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  for (let i = 0; i < 20; i++) {
    const sx = (i * 37) % width;
    const sy = (i * 23) % (height * 0.4);
    const alpha = 0.3 + 0.4 * Math.sin(time * 3 + i);
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
    ctx.fillRect(sx, sy, 1.5, 1.5);
  }

  // 2. Distant Casino Facade Silhouette & Architecture
  const cx = width / 2;
  const horizon = height * 0.58;

  // Casino main building block
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(cx - 160, horizon - 90, 320, 95);

  // Golden glowing roof cornice line
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(cx - 165, horizon - 90);
  ctx.lineTo(cx + 165, horizon - 90);
  ctx.stroke();

  // Grand Neon Concentric Arches over Entrance
  ctx.strokeStyle = '#00f0ff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, horizon - 20, 52, Math.PI, 0, false);
  ctx.stroke();

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, horizon - 20, 42, Math.PI, 0, false);
  ctx.stroke();

  // Illuminated Entrance Sign: "ROYAL CASINO"
  ctx.fillStyle = '#00f0ff';
  ctx.font = 'bold 13px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('★ ROYAL CASINO ★', cx, horizon - 80);

  // Twin Flaming Torch Lanterns
  const flamePulse = Math.sin(time * 6) * 2;
  ctx.fillStyle = '#ea580c';
  ctx.fillRect(cx - 58, horizon - 35, 6, 24);
  ctx.fillRect(cx + 52, horizon - 35, 6, 24);
  ctx.fillStyle = '#f97316';
  ctx.beginPath();
  ctx.arc(cx - 55, horizon - 38 + flamePulse * 0.4, 5, 0, Math.PI * 2);
  ctx.arc(cx + 55, horizon - 38 - flamePulse * 0.4, 5, 0, Math.PI * 2);
  ctx.fill();

  // Glass Front Doors (illuminated from within)
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(cx - 24, horizon - 20, 48, 40);
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(cx - 22, horizon - 18, 20, 36);
  ctx.fillRect(cx + 2, horizon - 18, 20, 36);

  // 3. Ground Pavement & VIP Red Carpet in Perspective
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, horizon + 20, width, height - (horizon + 20));

  // Red Carpet perspective polygon
  ctx.fillStyle = '#991b1b';
  ctx.beginPath();
  ctx.moveTo(cx - 22, horizon + 20);
  ctx.lineTo(cx + 22, horizon + 20);
  ctx.lineTo(cx + 70, height);
  ctx.lineTo(cx - 70, height);
  ctx.closePath();
  ctx.fill();

  // Gold carpet edges
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 22, horizon + 20);
  ctx.lineTo(cx - 70, height);
  ctx.moveTo(cx + 22, horizon + 20);
  ctx.lineTo(cx + 70, height);
  ctx.stroke();

  // Brass Stanchion Posts along Carpet
  const stanchions = [
    { x1: cx - 28, y1: horizon + 28, x2: cx + 28 },
    { x1: cx - 44, y1: horizon + 48, x2: cx + 44 },
    { x1: cx - 64, y1: horizon + 72, x2: cx + 64 },
  ];
  stanchions.forEach((st) => {
    ctx.fillStyle = '#eab308';
    ctx.fillRect(st.x1, st.y1 - 10, 3, 10);
    ctx.fillRect(st.x2, st.y1 - 10, 3, 10);
    ctx.beginPath();
    ctx.arc(st.x1 + 1.5, st.y1 - 11, 2.5, 0, Math.PI * 2);
    ctx.arc(st.x2 + 1.5, st.y1 - 11, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // 4. 3D Power RTU Transformer Unit on Left Lawn
  const rtuX = cx - 115;
  const rtuY = horizon + 30;
  ctx.fillStyle = '#334155';
  ctx.fillRect(rtuX - 16, rtuY - 8, 32, 28);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(rtuX - 14, rtuY - 6, 28, 24);
  // RTU glowing diagnostic screen
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(rtuX - 10, rtuY - 2, 14, 8);
  // Status LED
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.arc(rtuX + 8, rtuY + 2, 2, 0, Math.PI * 2);
  ctx.fill();
  // Hazard warning label
  ctx.fillStyle = '#f97316';
  ctx.fillRect(rtuX - 10, rtuY + 8, 20, 6);

  // 5. Swaying Palm Trees on Left and Right
  const sway = Math.sin(time * 2.5) * 3;
  // Left palm
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - 135, horizon + 45);
  ctx.quadraticCurveTo(cx - 135 + sway, horizon - 10, cx - 140 + sway * 1.5, horizon - 50);
  ctx.stroke();
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.arc(cx - 140 + sway * 1.5, horizon - 52, 22, 0, Math.PI * 2);
  ctx.fill();

  // Right palm
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx + 135, horizon + 45);
  ctx.quadraticCurveTo(cx + 135 - sway, horizon - 10, cx + 140 - sway * 1.5, horizon - 50);
  ctx.stroke();
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.arc(cx + 140 - sway * 1.5, horizon - 52, 22, 0, Math.PI * 2);
  ctx.fill();

  // 6. Security Camera Motion Tracking Overlay Box
  ctx.strokeStyle = '#22c55e';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(cx - 35, horizon - 28, 70, 56);
  ctx.fillStyle = '#22c55e';
  ctx.font = '9px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('TARGET: ENTRANCE [SECURE]', cx - 35, horizon - 32);
}

function drawLobbyFeed(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  // 1. Warm Luxurious Casino Interior Atmosphere
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#1c100d');
  bg.addColorStop(0.5, '#2e1510');
  bg.addColorStop(1, '#451a14');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const cx = width / 2;
  const horizon = height * 0.42;

  // 2. Patterned Casino Damask Carpet in Perspective
  ctx.fillStyle = '#4a0e17';
  ctx.fillRect(0, horizon, width, height - horizon);

  // Diagonal gold carpet lattice grid
  ctx.strokeStyle = 'rgba(234, 179, 8, 0.22)';
  ctx.lineWidth = 1.5;
  for (let x = -width; x < width * 2; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, horizon);
    ctx.lineTo(x + 120, height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + 120, horizon);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // 3. Blackjack Table in Center Foreground
  ctx.fillStyle = '#064e3b'; // Table felt
  ctx.beginPath();
  ctx.arc(cx, horizon + 70, 75, Math.PI, 0, false);
  ctx.fill();
  ctx.strokeStyle = '#d4af37'; // Table wooden armrest rim
  ctx.lineWidth = 6;
  ctx.stroke();

  // Table felt white arc & betting spots
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, horizon + 68, 55, Math.PI * 0.9, Math.PI * 0.1, false);
  ctx.stroke();
  for (let b = -45; b <= 45; b += 22) {
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(cx + b, horizon + 38, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // 4. Roulette Table on the Left
  ctx.fillStyle = '#064e3b';
  ctx.fillRect(25, horizon + 20, 65, 45);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 3;
  ctx.strokeRect(25, horizon + 20, 65, 45);
  // Wheel
  ctx.fillStyle = '#78350f';
  ctx.beginPath();
  ctx.arc(42, horizon + 42, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(42, horizon + 42, 5, 0, Math.PI * 2);
  ctx.fill();

  // 5. Flashing Slot Machine Bank along Far Wall
  const slotCount = 4;
  for (let s = 0; s < slotCount; s++) {
    const sx = 20 + s * 22;
    const sy = horizon - 45;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(sx, sy, 18, 38);
    // Flashing marquee topper
    const flashColor = Math.sin(time * 8 + s) > 0 ? '#ef4444' : '#eab308';
    ctx.fillStyle = flashColor;
    ctx.fillRect(sx, sy, 18, 6);
    // Screen / Reels
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(sx + 2, sy + 8, 14, 16);
    // Reel symbols animated
    ctx.fillStyle = '#facc15';
    ctx.fillRect(sx + 4, sy + 12 + Math.sin(time * 5 + s) * 2, 10, 4);
  }

  // 6. Luxury Marine Biosphere Aquarium on Right Wall
  const aqX = width - 110;
  const aqY = horizon - 50;
  // Tank Frame
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(aqX, aqY, 85, 75);
  // Radiant Aqua Water
  const aqWater = ctx.createLinearGradient(aqX, aqY, aqX, aqY + 70);
  aqWater.addColorStop(0, '#0284c7');
  aqWater.addColorStop(1, '#0c4a6e');
  ctx.fillStyle = aqWater;
  ctx.fillRect(aqX + 3, aqY + 5, 79, 65);

  // Swimming Fish Silhouettes
  const fishX = aqX + 20 + ((time * 25) % 55);
  const fishY = aqY + 28 + Math.sin(time * 3) * 6;
  ctx.fillStyle = '#f97316'; // Clownfish
  ctx.beginPath();
  ctx.ellipse(fishX, fishY, 5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  // Tang fish
  const fish2X = aqX + 70 - ((time * 18) % 60);
  const fish2Y = aqY + 48 + Math.cos(time * 2) * 5;
  ctx.fillStyle = '#eab308'; // Yellow tang
  ctx.beginPath();
  ctx.ellipse(fish2X, fish2Y, 6, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // 7. Golden Chandeliers on Ceiling
  ctx.fillStyle = '#eab308';
  ctx.beginPath();
  ctx.arc(cx, 28, 16, 0, Math.PI);
  ctx.fill();
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 2;
  for (let c = -14; c <= 14; c += 7) {
    ctx.beginPath();
    ctx.moveTo(cx + c, 28);
    ctx.lineTo(cx + c * 1.3, 40);
    ctx.stroke();
  }
}

function drawServiceFeed(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  // 1. Cool Industrial Hallway Atmosphere
  ctx.fillStyle = '#0b111e';
  ctx.fillRect(0, 0, width, height);

  const cx = width / 2;
  const horizon = height * 0.44;

  // Vanishing corridor walls
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(cx - 50, horizon);
  ctx.lineTo(cx - 50, height * 0.75);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(width, 0);
  ctx.lineTo(cx + 50, horizon);
  ctx.lineTo(cx + 50, height * 0.75);
  ctx.lineTo(width, height);
  ctx.closePath();
  ctx.fill();

  // Industrial Concrete Floor with Hazard Stripes
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.moveTo(cx - 50, height * 0.75);
  ctx.lineTo(cx + 50, height * 0.75);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  // Yellow/Black Hazard Stripes along Floor Borders
  ctx.strokeStyle = '#eab308';
  ctx.lineWidth = 4;
  for (let s = 0; s < 8; s++) {
    const yStep = height * 0.76 + s * 8;
    ctx.beginPath();
    ctx.moveTo(s * 8, yStep);
    ctx.lineTo(s * 8 + 14, yStep + 8);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(width - s * 8 - 14, yStep);
    ctx.lineTo(width - s * 8, yStep + 8);
    ctx.stroke();
  }

  // 2. Staff Locker Bank on Left Wall
  for (let l = 0; l < 4; l++) {
    const lx = 22 + l * 18;
    const ly = horizon - 20;
    ctx.fillStyle = '#475569';
    ctx.fillRect(lx, ly, 15, 62);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(lx + 2, ly + 2, 11, 58);
    // Louver slits
    ctx.fillStyle = '#64748b';
    ctx.fillRect(lx + 4, ly + 8, 7, 2);
    ctx.fillRect(lx + 4, ly + 14, 7, 2);
  }

  // 3. SCADA Industrial Workbench on Right Wall
  const scX = width - 130;
  const scY = horizon - 10;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(scX, scY, 95, 55);
  // Workbench surface
  ctx.fillStyle = '#475569';
  ctx.fillRect(scX - 5, scY + 30, 105, 8);

  // SCADA CRT Monitor with Glowing Green Sine Waveform
  ctx.fillStyle = '#090d16';
  ctx.fillRect(scX + 15, scY - 20, 52, 38);
  ctx.fillStyle = '#052e16';
  ctx.fillRect(scX + 18, scY - 17, 46, 32);

  // Animated green telemetry graph
  ctx.strokeStyle = '#22c55e';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let gx = 0; gx < 42; gx += 3) {
    const gy = scY - 2 + Math.sin((gx + time * 20) * 0.3) * 8;
    if (gx === 0) ctx.moveTo(scX + 20 + gx, gy);
    else ctx.lineTo(scX + 20 + gx, gy);
  }
  ctx.stroke();

  // 4. Overhead Fluorescent Light Tube (Subtle hum/flicker)
  const tubePulse = 0.85 + 0.15 * Math.sin(time * 30);
  ctx.fillStyle = `rgba(254, 240, 138, ${tubePulse})`;
  ctx.fillRect(cx - 40, 18, 80, 5);
}

function drawVaultFeed(ctx: CanvasRenderingContext2D, width: number, height: number, time: number) {
  // 1. Tactical Infrared Night-Vision Tint Atmosphere
  const bg = ctx.createLinearGradient(0, 0, 0, height);
  bg.addColorStop(0, '#021814');
  bg.addColorStop(0.5, '#042f2e');
  bg.addColorStop(1, '#064e3b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const cx = width / 2;
  const horizon = height * 0.46;

  // 2. Air-Gapped High-Security Server Racks on Both Sides
  // Left racks
  for (let r = 0; r < 3; r++) {
    const rx = 15 + r * 28;
    const ry = horizon - 55;
    ctx.fillStyle = '#080d16';
    ctx.fillRect(rx, ry, 24, 95);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(rx + 2, ry + 2, 20, 91);
    // Flashing status LEDs (Green, Blue, Amber)
    for (let u = 0; u < 6; u++) {
      const ledColor =
        (r + u + Math.floor(time * 4)) % 3 === 0
          ? '#22c55e'
          : (r + u + Math.floor(time * 4)) % 3 === 1
          ? '#00f0ff'
          : '#eab308';
      ctx.fillStyle = ledColor;
      ctx.fillRect(rx + 5, ry + 10 + u * 13, 3, 2);
      ctx.fillRect(rx + 11, ry + 10 + u * 13, 3, 2);
    }
  }

  // Right racks
  for (let r = 0; r < 3; r++) {
    const rx = width - 39 - r * 28;
    const ry = horizon - 55;
    ctx.fillStyle = '#080d16';
    ctx.fillRect(rx, ry, 24, 95);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(rx + 2, ry + 2, 20, 91);
    for (let u = 0; u < 6; u++) {
      const ledColor =
        (r + u + Math.floor(time * 3)) % 2 === 0 ? '#00f0ff' : '#22c55e';
      ctx.fillStyle = ledColor;
      ctx.fillRect(rx + 5, ry + 10 + u * 13, 3, 2);
      ctx.fillRect(rx + 11, ry + 10 + u * 13, 3, 2);
    }
  }

  // 3. Central Quantum Mainframe Pedestal & Glowing Core
  const coreY = horizon + 20;
  // Pedestal Base
  ctx.fillStyle = '#090d16';
  ctx.beginPath();
  ctx.ellipse(cx, coreY + 35, 45, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cylindrical Core Column
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(cx - 24, coreY - 45, 48, 80);

  // Glowing Quantum Energy Rings
  const ringPulse = Math.sin(time * 4) * 4;
  ctx.strokeStyle = '#00f0ff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(cx, coreY - 25 + ringPulse, 32, 8, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(cx, coreY + 5 - ringPulse, 34, 9, 0, 0, Math.PI * 2);
  ctx.stroke();

  // 4. Red Security Laser Barrier Grid Beams spanning the room
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
  ctx.lineWidth = 2;
  const laserBeams = [horizon + 25, horizon + 45, horizon + 68];
  laserBeams.forEach((ly, i) => {
    const laserAlpha = 0.65 + 0.35 * Math.sin(time * 8 + i * 2);
    ctx.strokeStyle = `rgba(239, 68, 68, ${laserAlpha})`;
    ctx.beginPath();
    ctx.moveTo(95, ly);
    ctx.lineTo(width - 95, ly);
    ctx.stroke();
    // Laser emitter dot
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(94, ly - 2, 4, 4);
    ctx.fillRect(width - 98, ly - 2, 4, 4);
  });

  // 5. Cryogenic Floor Mist
  ctx.fillStyle = 'rgba(6, 182, 212, 0.15)';
  for (let m = 0; m < 5; m++) {
    const mx = cx - 80 + m * 35 + Math.sin(time + m) * 10;
    const my = height - 20 + Math.cos(time + m) * 5;
    ctx.beginPath();
    ctx.arc(mx, my, 22, 0, Math.PI * 2);
    ctx.fill();
  }
}

// Universal Overlay: HUD, Time, Cam ID, Scanlines & Sync Bar
function renderCCTVOverlay(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cam: CameraMeta,
  time: number
) {
  // 1. Moving Horizontal Sync Scanline Bar
  const scanY = (time * 75) % height;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillRect(0, scanY, width, 14);

  // 2. CRT Scanline Raster
  ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  for (let y = 0; y < height; y += 3) {
    ctx.fillRect(0, y, width, 1);
  }

  // 3. Vignette Lens Corner Darkening
  const vignette = ctx.createRadialGradient(
    width / 2,
    height / 2,
    width * 0.35,
    width / 2,
    height / 2,
    width * 0.65
  );
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.65)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // 4. Top HUD Header
  // Top-left: Blinking Red REC dot & Cam Code
  const isRecBlink = Math.floor(time * 2) % 2 === 0;
  if (isRecBlink) {
    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(16, 16, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`REC  ${cam.camCode}`, 26, 20);

  // Top-right: Authoritative Live Real-Time Clock
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 11px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(getTimestampString(), width - 14, 20);

  // 5. Bottom HUD Footer
  // Bottom-left: Full Camera Name and Zone
  ctx.fillStyle = '#fef08a';
  ctx.font = '10px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(cam.name, 14, height - 20);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '9px monospace';
  ctx.fillText(cam.zone, 14, height - 9);

  // Bottom-right: Stream stats
  ctx.fillStyle = '#4ade80';
  ctx.textAlign = 'right';
  ctx.fillText('1080p // 30 FPS // 4096 kbps', width - 14, height - 10);

  // 6. Camera Crosshairs
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.lineWidth = 1;
  const cx = width / 2;
  const cy = height / 2;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy);
  ctx.lineTo(cx + 10, cy);
  ctx.moveTo(cx, cy - 10);
  ctx.lineTo(cx, cy + 10);
  ctx.stroke();
}

// =============================================================================
// 3D REALISTIC TELEVISION MONITOR COMPONENT
// =============================================================================
interface TVMonitorProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  cameraMeta: CameraMeta;
  texture: THREE.CanvasTexture;
  isHovered: boolean;
  onClick: () => void;
}

const TVMonitor: React.FC<TVMonitorProps> = ({
  position,
  rotation = [0, 0, 0],
  cameraMeta,
  texture,
  isHovered,
  onClick,
}) => {
  return (
    <group position={position} rotation={rotation} onClick={onClick}>
      {/* Heavy Steel Wall Mount Arm & Swivel Joint */}
      <mesh position={[0, 0, -0.07]}>
        <boxGeometry args={[0.22, 0.45, 0.1]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, -0.04]}>
        <cylinderGeometry args={[0.04, 0.04, 0.25, 16]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} />
      </mesh>

      {/* Main Commercial Monitor Heavy Outer Casing */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.56, 0.94, 0.07]} />
        <meshStandardMaterial
          color="#0b101b"
          metalness={0.85}
          roughness={0.2}
          emissive={isHovered ? '#00f0ff' : '#0369a1'}
          emissiveIntensity={isHovered ? 0.6 : 0.08}
        />
      </mesh>

      {/* Silver Beveled Bezel Inner Trim */}
      <mesh position={[0, 0, 0.036]}>
        <boxGeometry args={[1.5, 0.88, 0.005]} />
        <meshStandardMaterial color="#475569" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* The Active TV Screen Glass displaying the Live CCTV Canvas Footage */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[1.47, 0.85]} />
        <meshBasicMaterial map={texture} toneMapped={false} />
      </mesh>

      {/* Bottom Monitor Chin Bar Details */}
      <group position={[0, -0.445, 0.038]}>
        {/* Brand Logo Stamp */}
        <Text position={[-0.48, 0, 0.005]} fontSize={0.024} color="#94a3b8" anchorX="left" anchorY="middle">
          BLACKSITE SEC-VISION 4K
        </Text>

        {/* Channel Label Badge */}
        <Text position={[0.32, 0, 0.005]} fontSize={0.024} color="#fef08a" anchorX="center" anchorY="middle">
          {cameraMeta.camCode}
        </Text>

        {/* Live Power Green LED */}
        <mesh position={[0.66, 0, 0.004]}>
          <cylinderGeometry args={[0.005, 0.005, 0.008, 12]} />
          <meshBasicMaterial color="#22c55e" />
        </mesh>
        {/* Network Data Cyan LED */}
        <mesh position={[0.69, 0, 0.004]}>
          <cylinderGeometry args={[0.005, 0.005, 0.008, 12]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
      </group>

      {/* Flexible Corrugated Cable Conduit running down to floor */}
      <mesh position={[0, -0.65, -0.04]}>
        <cylinderGeometry args={[0.022, 0.022, 0.5, 12]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>
    </group>
  );
};

// =============================================================================
// MAIN SURVEILLANCE WALL CONTAINER COMPONENT
// =============================================================================
interface SurveillanceWallProps {
  onInteract: (objectId: string) => void;
  hoveredObject: string | null;
}

export const SurveillanceWall: React.FC<SurveillanceWallProps> = ({
  onInteract,
  hoveredObject,
}) => {
  // Canvas references for the 4 camera feeds
  const canvases = useMemo(() => {
    return CAMERAS.map(() => {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 288;
      return c;
    });
  }, []);

  // Three.js CanvasTextures mapped to each canvas
  const textures = useMemo(() => {
    return canvases.map((canvas) => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      return tex;
    });
  }, [canvases]);

  // Animation time accumulator to throttle canvas redraws to ~20 FPS for authentic CCTV frame-rate & high performance
  const timeAcc = useRef(0);
  const totalTime = useRef(0);

  useFrame((state, delta) => {
    // Distance / Room Culling: If player is in Lobby (z > -6) or outside (z > 6), completely skip CCTV rendering!
    if (state.camera.position.z > -6.5 || state.camera.position.x > 1.2) return;

    timeAcc.current += delta;
    totalTime.current += delta;

    // Authentic CCTV refresh rate (8 FPS / 125ms) eliminates GPU stalls while maintaining realism
    if (timeAcc.current >= 0.12) {
      timeAcc.current = 0;
      const t = totalTime.current;

      // 1. Draw Exterior Feed
      const ctx0 = canvases[0].getContext('2d');
      if (ctx0) {
        drawExteriorFeed(ctx0, 512, 288, t);
        renderCCTVOverlay(ctx0, 512, 288, CAMERAS[0], t);
        textures[0].needsUpdate = true;
      }

      // 2. Draw Casino Lobby Feed
      const ctx1 = canvases[1].getContext('2d');
      if (ctx1) {
        drawLobbyFeed(ctx1, 512, 288, t);
        renderCCTVOverlay(ctx1, 512, 288, CAMERAS[1], t);
        textures[1].needsUpdate = true;
      }

      // 3. Draw Service Corridor Feed
      const ctx2 = canvases[2].getContext('2d');
      if (ctx2) {
        drawServiceFeed(ctx2, 512, 288, t);
        renderCCTVOverlay(ctx2, 512, 288, CAMERAS[2], t);
        textures[2].needsUpdate = true;
      }

      // 4. Draw Server Vault Feed
      const ctx3 = canvases[3].getContext('2d');
      if (ctx3) {
        drawVaultFeed(ctx3, 512, 288, t);
        renderCCTVOverlay(ctx3, 512, 288, CAMERAS[3], t);
        textures[3].needsUpdate = true;
      }
    }
  });

  // Clean up textures on unmount
  useEffect(() => {
    return () => {
      textures.forEach((t) => t.dispose());
    };
  }, [textures]);

  const handleMonitorClick = (camId: string) => {
    sound.playTerminalSuccess();
    onInteract(camId);
  };

  return (
    <group position={[-5.5, 2.2, -17.8]}>
      {/* =======================================================================
          A. HEAVY UNISTRUT STEEL WALL-MOUNT RACK FRAME
      ======================================================================= */}
      {/* Top & Bottom Horizontal Support Unistrut Rails */}
      <mesh position={[0, 0.8, -0.1]}>
        <boxGeometry args={[7.2, 0.08, 0.06]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.8, -0.1]}>
        <boxGeometry args={[7.2, 0.08, 0.06]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.3} />
      </mesh>

      {/* Main Backing Industrial Matte Mounting Panel */}
      <mesh position={[0, 0, -0.12]}>
        <boxGeometry args={[7.4, 2.6, 0.05]} />
        <meshStandardMaterial color="#080c14" metalness={0.8} roughness={0.4} />
      </mesh>

      {/* =======================================================================
          B. 4 IMMERSIVE REALISTIC 3D TV SURVEILLANCE MONITORS
      ======================================================================= */}
      {/* TV 1: CAM 01 [EXTERIOR] — Angled 6 degrees inward */}
      <TVMonitor
        position={[-2.48, 0, 0.05]}
        rotation={[0, 0.1, 0]}
        cameraMeta={CAMERAS[0]}
        texture={textures[0]}
        isHovered={hoveredObject === CAMERAS[0].id}
        onClick={() => handleMonitorClick(CAMERAS[0].id)}
      />

      {/* TV 2: CAM 02 [LOBBY] — Angled 2 degrees inward */}
      <TVMonitor
        position={[-0.83, 0, 0.02]}
        rotation={[0, 0.03, 0]}
        cameraMeta={CAMERAS[1]}
        texture={textures[1]}
        isHovered={hoveredObject === CAMERAS[1].id}
        onClick={() => handleMonitorClick(CAMERAS[1].id)}
      />

      {/* TV 3: CAM 03 [SERVICE] — Angled 2 degrees inward */}
      <TVMonitor
        position={[0.83, 0, 0.02]}
        rotation={[0, -0.03, 0]}
        cameraMeta={CAMERAS[2]}
        texture={textures[2]}
        isHovered={hoveredObject === CAMERAS[2].id}
        onClick={() => handleMonitorClick(CAMERAS[2].id)}
      />

      {/* TV 4: CAM 04 [VAULT] — Angled 6 degrees inward */}
      <TVMonitor
        position={[2.48, 0, 0.05]}
        rotation={[0, -0.1, 0]}
        cameraMeta={CAMERAS[3]}
        texture={textures[3]}
        isHovered={hoveredObject === CAMERAS[3].id}
        onClick={() => handleMonitorClick(CAMERAS[3].id)}
      />

      {/* =======================================================================
          C. TOP COMMAND HEADER TICKER BANNER
      ======================================================================= */}
      <group position={[0, 1.18, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[7.2, 0.22, 0.06]} />
          <meshStandardMaterial color="#0b111e" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.032]}>
          <planeGeometry args={[7.1, 0.18]} />
          <meshBasicMaterial color="#0284c7" />
        </mesh>
        <Text position={[0, 0, 0.036]} fontSize={0.08} color="#ffffff" anchorX="center" anchorY="middle">
          ★ BLACKSITE SOC // LIVE CCTV SURVEILLANCE GRID // 4 CHANNELS ACTIVE ★
        </Text>
      </group>

      {/* =======================================================================
          D. HORIZONTAL INDUSTRIAL CABLE CONDUIT TROUGH ALONG BOTTOM
      ======================================================================= */}
      <mesh position={[0, -1.02, -0.02]}>
        <boxGeometry args={[7.2, 0.12, 0.08]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} />
      </mesh>
      <mesh position={[0, -1.02, 0.022]}>
        <planeGeometry args={[7.0, 0.08]} />
        <meshBasicMaterial color="#334155" />
      </mesh>
      <Text position={[0, -1.02, 0.026]} fontSize={0.035} color="#94a3b8" anchorX="center" anchorY="middle">
        HIGH-BANDWIDTH OPTICAL VIDEO MATRIX BUS // 40 Gbps // MIL-STD-188
      </Text>
    </group>
  );
};
