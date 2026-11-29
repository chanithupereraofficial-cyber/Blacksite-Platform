import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

interface SOCMasterConsoleProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  isHovered: boolean;
  onInteract: () => void;
}

export const SOCMasterConsole: React.FC<SOCMasterConsoleProps> = ({
  position = [-5.5, 0, -14],
  rotation = [0, 0, 0],
  isHovered,
  onInteract,
}) => {
  // ---------------------------------------------------------------------------
  // 1. DYNAMIC CANVASTEXTURES FOR THE THREE CONSOLE DISPLAYS
  // ---------------------------------------------------------------------------
  // Canvas 1: Center Master Network Topology & Command Terminal (1024x512)
  const centerCanvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    return c;
  }, []);
  const centerTexture = useMemo(() => {
    const t = new THREE.CanvasTexture(centerCanvas);
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, [centerCanvas]);

  // Canvas 2: Left Wing SCADA & Electrical Telemetry (512x288)
  const leftCanvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 288;
    return c;
  }, []);
  const leftTexture = useMemo(() => {
    const t = new THREE.CanvasTexture(leftCanvas);
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, [leftCanvas]);

  // Canvas 3: Right Wing IDS/IPS Threat Matrix & Radar (512x288)
  const rightCanvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 288;
    return c;
  }, []);
  const rightTexture = useMemo(() => {
    const t = new THREE.CanvasTexture(rightCanvas);
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, [rightCanvas]);

  // Animation throttling to 20 FPS for authentic terminal refresh & high performance
  const timeAcc = useRef(0);
  const totalTime = useRef(0);

  useFrame((state, delta) => {
    // Room Culling: If player is in Lobby or outside, completely skip SOC console rendering!
    if (state.camera.position.z > -6.5 || state.camera.position.x > 1.2) return;

    timeAcc.current += delta;
    totalTime.current += delta;

    if (timeAcc.current >= 0.15) {
      timeAcc.current = 0;
      const t = totalTime.current;

      // -----------------------------------------------------------------------
      // DRAW CENTER MASTER CONSOLE (Network Topology, ACL Rules, Terminal)
      // -----------------------------------------------------------------------
      const ctxC = centerCanvas.getContext('2d');
      if (ctxC) {
        const w = 1024;
        const h = 512;

        // Dark navy cyber background with subtle grid
        ctxC.fillStyle = '#060a12';
        ctxC.fillRect(0, 0, w, h);

        ctxC.strokeStyle = 'rgba(14, 165, 233, 0.08)';
        ctxC.lineWidth = 1;
        for (let x = 0; x < w; x += 32) {
          ctxC.beginPath();
          ctxC.moveTo(x, 0);
          ctxC.lineTo(x, h);
          ctxC.stroke();
        }
        for (let y = 0; y < h; y += 32) {
          ctxC.beginPath();
          ctxC.moveTo(0, y);
          ctxC.lineTo(w, y);
          ctxC.stroke();
        }

        // Top Header Banner
        ctxC.fillStyle = '#0f172a';
        ctxC.fillRect(0, 0, w, 44);
        ctxC.strokeStyle = '#0284c7';
        ctxC.lineWidth = 2;
        ctxC.strokeRect(0, 0, w, 44);

        ctxC.fillStyle = '#38bdf8';
        ctxC.font = 'bold 16px monospace';
        ctxC.textAlign = 'left';
        ctxC.fillText('SECURITY OPERATIONS CENTER // MAIN COMMAND NODE [SOC-SRV-01]', 20, 28);

        ctxC.fillStyle = '#4ade80';
        ctxC.textAlign = 'right';
        ctxC.fillText('SECOS v4.19 // IP: 10.10.30.1 // STATUS: SECURE', w - 20, 28);

        // LEFT HALF: Network Topology Graph
        ctxC.fillStyle = 'rgba(15, 23, 42, 0.7)';
        ctxC.fillRect(20, 60, 560, 430);
        ctxC.strokeStyle = 'rgba(56, 189, 248, 0.3)';
        ctxC.strokeRect(20, 60, 560, 430);

        ctxC.fillStyle = '#00f0ff';
        ctxC.font = 'bold 14px monospace';
        ctxC.textAlign = 'left';
        ctxC.fillText('SEGMENTED FACILITY NETWORK TOPOLOGY', 36, 88);

        // 4 Network Nodes in Flow
        const nodes = [
          { name: 'PERIMETER GATEWAY', ip: '10.10.1.0/24', x: 80, y: 160, status: 'OPEN' },
          { name: 'COMMERCIAL FLOOR', ip: '192.168.10.0/24', x: 80, y: 280, status: 'NORMAL' },
          { name: 'SECURITY OPERATIONS', ip: '10.10.30.1/32', x: 300, y: 220, status: 'ACTIVE' },
          { name: 'AIR-GAPPED VAULT CORE', ip: '10.10.99.100:2222', x: 440, y: 360, status: 'LOCKED' },
        ];

        // Connection Lines & Flow Packets
        ctxC.strokeStyle = '#38bdf8';
        ctxC.lineWidth = 2;
        // Node 0 -> Node 2
        ctxC.beginPath();
        ctxC.moveTo(nodes[0].x + 90, nodes[0].y + 20);
        ctxC.lineTo(nodes[2].x, nodes[2].y + 20);
        ctxC.stroke();
        // Node 1 -> Node 2
        ctxC.beginPath();
        ctxC.moveTo(nodes[1].x + 90, nodes[1].y + 20);
        ctxC.lineTo(nodes[2].x, nodes[2].y + 20);
        ctxC.stroke();
        // Node 2 -> Node 3
        ctxC.strokeStyle = '#ef4444'; // Red restricted line to vault
        ctxC.lineWidth = 2.5;
        ctxC.beginPath();
        ctxC.moveTo(nodes[2].x + 100, nodes[2].y + 20);
        ctxC.lineTo(nodes[3].x, nodes[3].y + 20);
        ctxC.stroke();

        // Animated packets moving along network line
        const packet1 = (t * 80) % 130;
        ctxC.fillStyle = '#00f0ff';
        ctxC.beginPath();
        ctxC.arc(nodes[0].x + 90 + packet1, nodes[0].y + 20 + packet1 * 0.28, 4, 0, Math.PI * 2);
        ctxC.fill();

        // Draw Nodes
        nodes.forEach((n, idx) => {
          ctxC.fillStyle = idx === 3 ? '#1e1014' : '#0f172a';
          ctxC.strokeStyle = idx === 3 ? '#ef4444' : '#0284c7';
          ctxC.lineWidth = 2;
          ctxC.fillRect(n.x - 45, n.y - 12, 135, 62);
          ctxC.strokeRect(n.x - 45, n.y - 12, 135, 62);

          ctxC.fillStyle = idx === 3 ? '#f87171' : '#f8fafc';
          ctxC.font = 'bold 10px monospace';
          ctxC.textAlign = 'center';
          ctxC.fillText(n.name, n.x + 22, n.y + 10);

          ctxC.fillStyle = '#94a3b8';
          ctxC.font = '9px monospace';
          ctxC.fillText(n.ip, n.x + 22, n.y + 26);

          ctxC.fillStyle = idx === 3 ? '#ef4444' : '#22c55e';
          ctxC.font = 'bold 9px monospace';
          ctxC.fillText(`[${n.status}]`, n.x + 22, n.y + 40);
        });

        // Firewall Rule Alert Box
        ctxC.fillStyle = '#450a0a';
        ctxC.fillRect(36, 410, 520, 65);
        ctxC.strokeStyle = '#ef4444';
        ctxC.lineWidth = 2;
        ctxC.strokeRect(36, 410, 520, 65);

        ctxC.fillStyle = '#fca5a5';
        ctxC.font = 'bold 12px monospace';
        ctxC.textAlign = 'left';
        ctxC.fillText('⚠ FIREWALL ACL ENFORCED: RULE #99 (VAULT AIRLOCK ISOLATION)', 48, 432);
        ctxC.fillStyle = '#e2e8f0';
        ctxC.font = '10px monospace';
        ctxC.fillText('Requires Emergency Recovery Key: id_rsa_vault_emerg or override command', 48, 455);

        // RIGHT HALF: Interactive Command Shell Output
        ctxC.fillStyle = '#070b13';
        ctxC.fillRect(600, 60, 404, 430);
        ctxC.strokeStyle = 'rgba(56, 189, 248, 0.4)';
        ctxC.strokeRect(600, 60, 404, 430);

        ctxC.fillStyle = '#38bdf8';
        ctxC.font = 'bold 13px monospace';
        ctxC.textAlign = 'left';
        ctxC.fillText('COMMAND SHELL // TERMINAL I/O', 616, 88);

        ctxC.fillStyle = '#94a3b8';
        ctxC.font = '11px monospace';
        ctxC.fillText('blacksite@soc-master:~$ status --subsystems', 616, 118);
        ctxC.fillStyle = '#4ade80';
        ctxC.fillText('[OK] Perimeter Aux RTU [ELEC-AUX-01] Online', 616, 138);
        ctxC.fillText('[OK] Staff Corridor SCADA Relays Active', 616, 156);
        ctxC.fillText('[OK] CCTV Surveillance Feeds 1-4 Synchronized', 616, 174);
        ctxC.fillStyle = '#facc15';
        ctxC.fillText('[WARN] Vault Airlock HSM Sealed [Rule #99]', 616, 194);

        ctxC.fillStyle = '#94a3b8';
        ctxC.fillText('blacksite@soc-master:~$ cat /etc/crypto/auth.store', 616, 230);
        ctxC.fillStyle = '#38bdf8';
        ctxC.fillText('KEY: id_rsa_vault_emerg', 616, 250);
        ctxC.fillText('FP: SHA256:v4uLt_K3y_99_ph4nt0m', 616, 268);

        // Live cursor blink
        const cursorBlink = Math.floor(t * 2) % 2 === 0;
        ctxC.fillStyle = '#00f0ff';
        ctxC.fillText(`blacksite@soc-master:~$ ${cursorBlink ? '█' : ''}`, 616, 310);

        // Interactive Prompt Banner
        ctxC.fillStyle = isHovered ? '#00f0ff' : '#0284c7';
        ctxC.fillRect(616, 360, 370, 40);
        ctxC.fillStyle = '#000000';
        ctxC.font = 'bold 13px monospace';
        ctxC.textAlign = 'center';
        ctxC.fillText(
          isHovered ? '► CLICK OR PRESS [E] TO ACCESS CONSOLE ◄' : '► PRESS [E] TO ACCESS COMMAND CONSOLE ◄',
          616 + 185,
          385
        );

        // CRT Scanline raster effect
        ctxC.fillStyle = 'rgba(0, 0, 0, 0.12)';
        for (let y = 0; y < h; y += 3) {
          ctxC.fillRect(0, y, w, 1);
        }

        centerTexture.needsUpdate = true;
      }

      // -----------------------------------------------------------------------
      // DRAW LEFT WING SCREEN (SCADA & Industrial Subsystems)
      // -----------------------------------------------------------------------
      const ctxL = leftCanvas.getContext('2d');
      if (ctxL) {
        const w = 512;
        const h = 288;
        ctxL.fillStyle = '#070f1e';
        ctxL.fillRect(0, 0, w, h);

        ctxL.fillStyle = '#0284c7';
        ctxL.fillRect(0, 0, w, 32);
        ctxL.fillStyle = '#ffffff';
        ctxL.font = 'bold 12px monospace';
        ctxL.textAlign = 'left';
        ctxL.fillText('SCADA INDUSTRIAL FACILITIES // RTU GRID', 14, 21);

        // Voltage Waveform Chart
        ctxL.strokeStyle = '#22c55e';
        ctxL.lineWidth = 2;
        ctxL.beginPath();
        for (let x = 0; x < w - 40; x += 4) {
          const y = 95 + Math.sin((x + t * 40) * 0.08) * 24;
          if (x === 0) ctxL.moveTo(20 + x, y);
          else ctxL.lineTo(20 + x, y);
        }
        ctxL.stroke();

        ctxL.fillStyle = '#fef08a';
        ctxL.font = '11px monospace';
        ctxL.fillText('ELEC-AUX-01: 480V 60.00 Hz [SYNCHRONIZED]', 20, 145);
        ctxL.fillText('BACKUP TURBINE GENERATOR: 98.4% DIESEL', 20, 168);
        ctxL.fillText('HYDRAULIC COOLING PUMP: 14.2 PSI', 20, 191);

        // Bar meters
        ctxL.fillStyle = '#1e293b';
        ctxL.fillRect(20, 215, 200, 14);
        ctxL.fillStyle = '#22c55e';
        ctxL.fillRect(20, 215, 175, 14);

        ctxL.fillStyle = '#1e293b';
        ctxL.fillRect(20, 240, 200, 14);
        ctxL.fillStyle = '#00f0ff';
        ctxL.fillRect(20, 240, 190, 14);

        leftTexture.needsUpdate = true;
      }

      // -----------------------------------------------------------------------
      // DRAW RIGHT WING SCREEN (IDS/IPS Radar & Threat Matrix)
      // -----------------------------------------------------------------------
      const ctxR = rightCanvas.getContext('2d');
      if (ctxR) {
        const w = 512;
        const h = 288;
        ctxR.fillStyle = '#0a0d18';
        ctxR.fillRect(0, 0, w, h);

        ctxR.fillStyle = '#dc2626';
        ctxR.fillRect(0, 0, w, 32);
        ctxR.fillStyle = '#ffffff';
        ctxR.font = 'bold 12px monospace';
        ctxR.textAlign = 'left';
        ctxR.fillText('INTRUSION DETECTION // THREAT RADAR', 14, 21);

        // Circular Radar Display on Left
        const rx = 105;
        const ry = 150;
        const radius = 70;

        ctxR.strokeStyle = 'rgba(0, 240, 255, 0.4)';
        ctxR.lineWidth = 1.5;
        ctxR.beginPath();
        ctxR.arc(rx, ry, radius, 0, Math.PI * 2);
        ctxR.stroke();
        ctxR.beginPath();
        ctxR.arc(rx, ry, radius * 0.65, 0, Math.PI * 2);
        ctxR.stroke();
        ctxR.beginPath();
        ctxR.arc(rx, ry, radius * 0.3, 0, Math.PI * 2);
        ctxR.stroke();

        // Crosshairs
        ctxR.beginPath();
        ctxR.moveTo(rx - radius, ry);
        ctxR.lineTo(rx + radius, ry);
        ctxR.moveTo(rx, ry - radius);
        ctxR.lineTo(rx, ry + radius);
        ctxR.stroke();

        // Rotating Sweep Line
        const angle = (t * 2.2) % (Math.PI * 2);
        ctxR.strokeStyle = '#00f0ff';
        ctxR.lineWidth = 2;
        ctxR.beginPath();
        ctxR.moveTo(rx, ry);
        ctxR.lineTo(rx + Math.cos(angle) * radius, ry + Math.sin(angle) * radius);
        ctxR.stroke();

        // Target Blip
        ctxR.fillStyle = '#ef4444';
        ctxR.beginPath();
        ctxR.arc(rx + 35, ry - 25, 4, 0, Math.PI * 2);
        ctxR.fill();

        // Right details list
        ctxR.fillStyle = '#38bdf8';
        ctxR.font = '10px monospace';
        ctxR.fillText('THREAT DEFCON: LEVEL 3', 210, 75);
        ctxR.fillText('PORT SCAN SHIELD: ACTIVE', 210, 100);
        ctxR.fillText('HONEYPOT KIOSKS: 6/6 ONLINE', 210, 125);

        ctxR.fillStyle = '#f87171';
        ctxR.fillText('AIRLOCK DEFENSE: ENFORCED', 210, 160);
        ctxR.fillText('INTRUSION DETECTION: ARMED', 210, 185);

        rightTexture.needsUpdate = true;
      }
    }
  });

  // Clean up canvas textures on unmount
  useEffect(() => {
    return () => {
      centerTexture.dispose();
      leftTexture.dispose();
      rightTexture.dispose();
    };
  }, [centerTexture, leftTexture, rightTexture]);

  return (
    <group position={position} rotation={rotation}>
      {/* =======================================================================
          A. RECESSED CYBER-CYAN AMBIENT FLOOR UNDERGLOW
      ======================================================================= */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.2, 2.0]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.65} />
      </mesh>

      {/* =======================================================================
          B. HEAVY INDUSTRIAL DUAL-WING WORKSTATION CONSOLE DESK
      ======================================================================= */}
      {/* 1. Main Central Command Desk Unit */}
      <group position={[0, 0, 0]}>
        {/* Heavy Steel Pedestal Legs */}
        <mesh position={[-0.85, 0.36, 0]}>
          <boxGeometry args={[0.18, 0.72, 0.9]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0.85, 0.36, 0]}>
          <boxGeometry args={[0.18, 0.72, 0.9]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.3} />
        </mesh>

        {/* Front Metal Modesty Panel with Exhaust Grilles */}
        <mesh position={[0, 0.38, -0.42]}>
          <boxGeometry args={[1.8, 0.65, 0.04]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.25} />
        </mesh>

        {/* Central Desk Surface (Matte Carbon Fiber Top with Beveled Edge) */}
        <mesh position={[0, 0.74, 0]}>
          <boxGeometry args={[2.0, 0.06, 1.05]} />
          <meshStandardMaterial color="#090d16" roughness={0.3} metalness={0.6} />
        </mesh>
        {/* Soft Leatherette Comfort Armrest along Operator Edge */}
        <mesh position={[0, 0.76, 0.5]}>
          <boxGeometry args={[1.96, 0.03, 0.08]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
      </group>

      {/* 2. Left Wing Workstation Extension (Angled 22 degrees inward) */}
      <group position={[-1.42, 0, 0.22]} rotation={[0, 0.38, 0]}>
        <mesh position={[0, 0.36, 0]}>
          <boxGeometry args={[0.18, 0.72, 0.85]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.74, 0]}>
          <boxGeometry args={[1.1, 0.06, 0.95]} />
          <meshStandardMaterial color="#090d16" roughness={0.3} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.76, 0.44]}>
          <boxGeometry args={[1.06, 0.03, 0.08]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
      </group>

      {/* 3. Right Wing Workstation Extension (Angled 22 degrees inward) */}
      <group position={[1.42, 0, 0.22]} rotation={[0, -0.38, 0]}>
        <mesh position={[0, 0.36, 0]}>
          <boxGeometry args={[0.18, 0.72, 0.85]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.74, 0]}>
          <boxGeometry args={[1.1, 0.06, 0.95]} />
          <meshStandardMaterial color="#090d16" roughness={0.3} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.76, 0.44]}>
          <boxGeometry args={[1.06, 0.03, 0.08]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
      </group>

      {/* =======================================================================
          C. TRIPLE CURVED TACTICAL DISPLAY ARRAY
      ======================================================================= */}
      {/* 1. MAIN CENTER TERMINAL DISPLAY (TERM-SOC-CONSOLE) */}
      <group
        position={[0, 1.22, -0.15]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract();
        }}
      >
        {/* Heavy Aluminum Dual-Piston Desktop Monitor Stand */}
        <mesh position={[0, -0.38, -0.08]}>
          <cylinderGeometry args={[0.04, 0.04, 0.35, 16]} />
          <meshStandardMaterial color="#475569" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0, -0.46, -0.06]}>
          <boxGeometry args={[0.42, 0.04, 0.26]} />
          <meshStandardMaterial color="#334155" metalness={0.9} />
        </mesh>

        {/* Ultra-Wide Curved Monitor Casing (32:9 Aspect Ratio) */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.56, 0.68, 0.06]} />
          <meshStandardMaterial
            color="#0b101b"
            metalness={0.85}
            roughness={0.2}
            emissive={isHovered ? '#00f0ff' : '#0284c7'}
            emissiveIntensity={isHovered ? 0.9 : 0.25}
          />
        </mesh>

        {/* Silver Beveled Bezel Inner Frame */}
        <mesh position={[0, 0, 0.032]}>
          <boxGeometry args={[1.52, 0.64, 0.005]} />
          <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Active Display Panel with Live Interactive Terminal Texture */}
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[1.5, 0.62]} />
          <meshBasicMaterial map={centerTexture} toneMapped={false} />
        </mesh>
      </group>

      {/* 2. LEFT WING SCADA MONITOR (Angled 24 degrees inward) */}
      <group position={[-1.28, 1.16, 0.05]} rotation={[0, 0.42, 0]}>
        <mesh position={[0, -0.36, -0.06]}>
          <cylinderGeometry args={[0.03, 0.03, 0.3, 16]} />
          <meshStandardMaterial color="#475569" metalness={0.95} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.96, 0.58, 0.05]} />
          <meshStandardMaterial color="#0b101b" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.028]}>
          <planeGeometry args={[0.92, 0.54]} />
          <meshBasicMaterial map={leftTexture} toneMapped={false} />
        </mesh>
      </group>

      {/* 3. RIGHT WING THREAT MATRIX MONITOR (Angled 24 degrees inward) */}
      <group position={[1.28, 1.16, 0.05]} rotation={[0, -0.42, 0]}>
        <mesh position={[0, -0.36, -0.06]}>
          <cylinderGeometry args={[0.03, 0.03, 0.3, 16]} />
          <meshStandardMaterial color="#475569" metalness={0.95} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.96, 0.58, 0.05]} />
          <meshStandardMaterial color="#0b101b" metalness={0.85} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0.028]}>
          <planeGeometry args={[0.92, 0.54]} />
          <meshBasicMaterial map={rightTexture} toneMapped={false} />
        </mesh>
      </group>

      {/* =======================================================================
          D. DESKTOP PHYSICAL PERIPHERALS & HARDWARE
      ======================================================================= */}
      {/* 1. Tactical Back-lit Mechanical Keyboard */}
      <group position={[-0.12, 0.78, 0.22]}>
        {/* Keyboard Base Case with Wrist Rest */}
        <mesh position={[0, 0.01, 0]}>
          <boxGeometry args={[0.54, 0.02, 0.2]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
        </mesh>
        {/* Rows of 3D Illuminated Keycaps */}
        {[-0.06, -0.02, 0.02, 0.06].map((rowY, rIdx) => (
          <mesh key={`kb-row-${rIdx}`} position={[0, 0.025, rowY]}>
            <boxGeometry args={[0.5, 0.012, 0.028]} />
            <meshStandardMaterial color="#0284c7" emissive="#00f0ff" emissiveIntensity={0.6} />
          </mesh>
        ))}
      </group>

      {/* 2. Precision Command Trackball & Optical Mouse on Desk Mat */}
      <group position={[0.42, 0.78, 0.22]}>
        {/* Desk Mat */}
        <mesh position={[0, 0.005, 0]}>
          <boxGeometry args={[0.3, 0.005, 0.24]} />
          <meshStandardMaterial color="#080c14" roughness={0.9} />
        </mesh>
        {/* Mouse Chassis */}
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.07, 0.025, 0.12]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} />
        </mesh>
        {/* Glowing Scroll Ring */}
        <mesh position={[0, 0.03, -0.02]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.015, 12]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
      </group>

      {/* 3. Physical Emergency Covered Switchboard & Toggle Array (Left Wing) */}
      <group position={[-1.15, 0.78, 0.32]} rotation={[0, 0.38, 0]}>
        {/* Switchboard Housing */}
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[0.28, 0.03, 0.18]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Emergency Flip Cover Box (Red) */}
        <mesh position={[-0.06, 0.05, 0]}>
          <boxGeometry args={[0.05, 0.04, 0.06]} />
          <meshStandardMaterial color="#dc2626" roughness={0.3} />
        </mesh>
        {/* 4 Toggle Switches with LED Status */}
        {[-0.04, 0, 0.04].map((tx, idx) => (
          <group key={`toggle-${idx}`} position={[0.05 + tx, 0.04, 0]}>
            <mesh position={[0, 0.01, 0]}>
              <cylinderGeometry args={[0.004, 0.004, 0.02, 8]} />
              <meshStandardMaterial color="#facc15" metalness={0.9} />
            </mesh>
            <mesh position={[0, 0, 0.03]}>
              <sphereGeometry args={[0.005, 8, 8]} />
              <meshBasicMaterial color={idx === 1 ? '#ef4444' : '#22c55e'} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 4. Gooseneck Security Intercom Microphone */}
      <group position={[-0.65, 0.78, 0.15]}>
        {/* Base */}
        <mesh position={[0, 0.015, 0]}>
          <cylinderGeometry args={[0.045, 0.05, 0.03, 16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} />
        </mesh>
        {/* Flexible Gooseneck Pipe */}
        <mesh position={[0.02, 0.12, -0.02]} rotation={[0.2, 0, -0.2]}>
          <cylinderGeometry args={[0.008, 0.008, 0.2, 12]} />
          <meshStandardMaterial color="#64748b" metalness={0.8} />
        </mesh>
        {/* Mic Capsule */}
        <mesh position={[0.04, 0.22, -0.04]}>
          <cylinderGeometry args={[0.014, 0.014, 0.04, 12]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
        {/* Glowing Red Live-Air Indicator Ring */}
        <mesh position={[0.04, 0.24, -0.04]}>
          <cylinderGeometry args={[0.015, 0.015, 0.006, 12]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
      </group>

      {/* 5. Security Clearance ID Badge Card */}
      <group position={[0.75, 0.78, 0.35]} rotation={[-Math.PI / 2, 0, 0.2]}>
        <mesh position={[0, 0, 0.002]}>
          <planeGeometry args={[0.12, 0.08]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[-0.035, 0, 0.004]}>
          <planeGeometry args={[0.035, 0.045]} />
          <meshBasicMaterial color="#0284c7" />
        </mesh>
        <Text position={[0.018, 0.015, 0.005]} fontSize={0.012} color="#0f172a" anchorX="left" anchorY="middle">
          CLEARANCE: TIER-3
        </Text>
        <Text position={[0.018, -0.01, 0.005]} fontSize={0.009} color="#64748b" anchorX="left" anchorY="middle">
          SOC LEAD OP #419
        </Text>
      </group>

      {/* 6. Blacksite Ceramic Coffee Mug */}
      <group position={[0.95, 0.78, 0.15]}>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.04, 0.035, 0.1, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>
        {/* Coffee Liquid */}
        <mesh position={[0, 0.09, 0]}>
          <cylinderGeometry args={[0.036, 0.036, 0.01, 16]} />
          <meshBasicMaterial color="#2d1500" />
        </mesh>
        {/* Mug Handle */}
        <mesh position={[0.045, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.022, 0.006, 8, 16]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
      </group>
    </group>
  );
};
