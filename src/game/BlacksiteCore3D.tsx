import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

// =============================================================================
// 3D BLACKSITE PRIMARY QUANTUM ARCHIVE CORE MAINFRAME [CORE-VAULT-01]
// =============================================================================
interface BlacksiteCore3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  isUnlocked: boolean;
  isHovered: boolean;
  onInteract: () => void;
}

export const BlacksiteCore3D: React.FC<BlacksiteCore3DProps> = ({
  position = [0, 0, -25],
  rotation = [0, 0, 0],
  isUnlocked,
  isHovered,
  onInteract,
}) => {
  const outerRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const coreSphereRef = useRef<THREE.Mesh>(null);
  const overheadPulserRef = useRef<THREE.Group>(null);

  // Dynamic canvas texture for the Core Terminal Display
  const screenCanvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    return c;
  }, []);

  const screenTexture = useMemo(() => {
    const t = new THREE.CanvasTexture(screenCanvas);
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, [screenCanvas]);

  const frameTime = useRef(0);
  const totalSec = useRef(0);

  // Smooth frame loop for quantum rotations and monitor screen update
  useFrame((state, delta) => {
    // Room Culling: If player is outside, lobby, or SOC (z > -17.5), skip Vault Core updates!
    if (state.camera.position.z > -17.5) return;

    frameTime.current += delta;
    totalSec.current += delta;

    // Gyroscopic quantum orbital rings
    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += delta * 0.9;
      outerRingRef.current.rotation.x = Math.sin(totalSec.current * 0.5) * 0.3;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 1.4;
      innerRingRef.current.rotation.z += delta * 0.7;
    }

    // Core sphere pulse
    if (coreSphereRef.current) {
      const s = 1.0 + Math.sin(totalSec.current * 3.5) * 0.08;
      coreSphereRef.current.scale.set(s, s, s);
    }

    // Overhead laser pulse
    if (overheadPulserRef.current) {
      overheadPulserRef.current.rotation.y += delta * 0.5;
    }

    // Render 5 FPS tactical monitor canvas (saves GPU texture upload bandwidth)
    if (frameTime.current >= 0.2) {
      frameTime.current = 0;
      const t = totalSec.current;
      const ctx = screenCanvas.getContext('2d');
      if (ctx) {
        // Background
        ctx.fillStyle = '#030712';
        ctx.fillRect(0, 0, 1024, 512);

        // Gridlines
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
        ctx.lineWidth = 1;
        for (let x = 0; x < 1024; x += 40) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, 512);
          ctx.stroke();
        }
        for (let y = 0; y < 512; y += 40) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(1024, y);
          ctx.stroke();
        }

        // Header bar
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, 1024, 60);
        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 60);
        ctx.lineTo(1024, 60);
        ctx.stroke();

        ctx.fillStyle = '#00f0ff';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('BLACKSITE: 20 // QUANTUM VAULT CORE-01 [COLD-STORAGE]', 24, 40);

        ctx.fillStyle = '#22c55e';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('STATUS: ONLINE', 840, 40);

        // Left Panel: Memory Block Matrix
        ctx.fillStyle = '#090d16';
        ctx.fillRect(24, 80, 460, 390);
        ctx.strokeStyle = '#1e293b';
        ctx.strokeRect(24, 80, 460, 390);

        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('QUANTUM ENTANGLEMENT & CRYPTO ARCHIVE', 40, 115);

        // Grid of animated memory sectors
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 12; c++) {
            const bx = 42 + c * 35;
            const by = 135 + r * 38;
            const active = Math.sin(t * 2 + r * 1.5 + c * 0.8) > 0;
            ctx.fillStyle = active ? '#00f0ff' : '#0e3a5a';
            ctx.fillRect(bx, by, 30, 26);
            ctx.fillStyle = '#020617';
            ctx.font = '10px monospace';
            ctx.fillText(`${r}${c}`, bx + 4, by + 18);
          }
        }

        // Right Panel: Target Flag & Security Protocols
        ctx.fillStyle = '#090d16';
        ctx.fillRect(510, 80, 490, 390);
        ctx.strokeStyle = '#1e293b';
        ctx.strokeRect(510, 80, 490, 390);

        ctx.fillStyle = '#00f0ff';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('AIR-GAP ISOLATION PROTOCOLS', 530, 115);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '15px monospace';
        ctx.fillText(`• QUANTUM KERNEL VERSION: v9.9.4-STABLE`, 530, 155);
        ctx.fillText(`• COLD MEMORY ENCRYPTION: AES-256-GCM + HSM`, 530, 185);
        ctx.fillText(`• LIQUID HELIUM FLOW:     2.84 L/MIN (OPTIMAL)`, 530, 215);
        ctx.fillText(`• CORE TEMP:              0.015 KELVIN`, 530, 245);
        ctx.fillText(`• SYNDICATE LEDGER STATE: PROTECTED`, 530, 275);

        // Central Warning Banner / Flag Extraction Prompt
        ctx.fillStyle = '#1e1b4b';
        ctx.fillRect(530, 310, 450, 80);
        ctx.strokeStyle = '#818cf8';
        ctx.strokeRect(530, 310, 450, 80);

        ctx.fillStyle = '#c7d2fe';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('MISSION GOAL: EXTRACT TARGET PROOF TOKEN', 550, 340);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '14px monospace';
        ctx.fillText("RUN: 'decrypt memory' OR 'cat flag.enc'", 550, 370);

        // Blinking extraction cursor
        const blink = Math.floor(t * 2) % 2 === 0;
        if (blink) {
          ctx.fillStyle = '#00f0ff';
          ctx.fillRect(530, 410, 14, 24);
        }
        ctx.fillStyle = '#f8fafc';
        ctx.font = '15px monospace';
        ctx.fillText('core@blacksite-vault:~$ _', 550, 428);

        screenTexture.needsUpdate = true;
      }
    }
  });

  return (
    <group position={position} rotation={rotation}>
      {/* --------------------------------------------------------------------- */}
      {/* 1. MULTI-TIER OCTAGONAL ISOLATION DAIS / FOUNDATION PEDESTAL          */}
      {/* --------------------------------------------------------------------- */}
      {/* Tier 1: Outer Sub-Floor Plinth with Radiant Neon Cyan Underglow */}
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[2.5, 2.7, 0.16, 8]} />
        <meshStandardMaterial color="#0b111c" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[2.72, 2.72, 0.04, 8]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>

      {/* Tier 2: Mid-Height Heavy Carbon-Composite Dais with Tread Plate Trim */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[2.1, 2.3, 0.24, 8]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Tier 3: Core Containment Base Ring with Recessed Blue Glow Inset */}
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[1.65, 1.85, 0.18, 16]} />
        <meshStandardMaterial color="#0f172a" metalness={0.95} roughness={0.15} />
      </mesh>
      <mesh position={[0, 0.58, 0]}>
        <torusGeometry args={[1.5, 0.04, 12, 32]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* --------------------------------------------------------------------- */}
      {/* 2. CENTRAL QUANTUM ENERGY CORE & GYROSCOPIC ORBITAL RINGS             */}
      {/* --------------------------------------------------------------------- */}
      {/* Transparent Heavy Quartz Vacuum Containment Cylinder */}
      <mesh position={[0, 1.85, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 2.35, 24, 1, true]} />
        <meshStandardMaterial
          color="#00f0ff"
          opacity={0.28}
          transparent
          roughness={0.1}
          metalness={0.8}
        />
      </mesh>

      {/* Bottom Magnetic Plasma Emitter Cap */}
      <mesh position={[0, 0.65, 0]}>
        <cylinderGeometry args={[0.98, 1.15, 0.2, 24]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.74, 0]}>
        <cylinderGeometry args={[0.4, 0.6, 0.06, 16]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>

      {/* Top Magnetic Containment Cap */}
      <mesh position={[0, 3.05, 0]}>
        <cylinderGeometry args={[1.15, 0.98, 0.2, 24]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 2.96, 0]}>
        <cylinderGeometry args={[0.6, 0.4, 0.06, 16]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>

      {/* Levitating Glowing Quantum Energy Core (Pulsing Sphere) */}
      <group position={[0, 1.85, 0]}>
        <mesh ref={coreSphereRef}>
          <sphereGeometry args={[0.32, 32, 32]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        {/* Core Corona Halo Shell */}
        <mesh>
          <sphereGeometry args={[0.42, 24, 24]} />
          <meshStandardMaterial
            color="#00f0ff"
            emissive="#38bdf8"
            emissiveIntensity={2.5}
            transparent
            opacity={0.65}
          />
        </mesh>

        {/* Counter-Rotating Quantum Gyroscope Ring 1 (Outer) */}
        <group ref={outerRingRef}>
          <mesh>
            <torusGeometry args={[0.68, 0.024, 16, 48]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#00f0ff"
              emissiveIntensity={1.2}
              metalness={0.9}
            />
          </mesh>
          {/* Emitter nodes on Outer Ring */}
          {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((ang, idx) => (
            <mesh
              key={`node-out-${idx}`}
              position={[Math.cos(ang) * 0.68, Math.sin(ang) * 0.68, 0]}
            >
              <sphereGeometry args={[0.038, 12, 12]} />
              <meshBasicMaterial color="#facc15" />
            </mesh>
          ))}
        </group>

        {/* Counter-Rotating Quantum Gyroscope Ring 2 (Inner) */}
        <group ref={innerRingRef} rotation={[Math.PI / 3, 0, 0]}>
          <mesh>
            <torusGeometry args={[0.52, 0.02, 16, 48]} />
            <meshStandardMaterial
              color="#818cf8"
              emissive="#6366f1"
              emissiveIntensity={1.5}
              metalness={0.9}
            />
          </mesh>
          {/* Emitter nodes on Inner Ring */}
          {[Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4].map(
            (ang, idx) => (
              <mesh
                key={`node-in-${idx}`}
                position={[Math.cos(ang) * 0.52, Math.sin(ang) * 0.52, 0]}
              >
                <sphereGeometry args={[0.03, 12, 12]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            )
          )}
        </group>
      </group>

      {/* --------------------------------------------------------------------- */}
      {/* 3. FOUR FLANKING CRYOGENIC MANIFOLD COOLING TOWERS                    */}
      {/* --------------------------------------------------------------------- */}
      {[-1.25, 1.25].map((tx) =>
        [-1.25, 1.25].map((tz) => (
          <group key={`cryo-tower-${tx}-${tz}`} position={[tx, 0.45, tz]}>
            {/* Tower Base Socket */}
            <mesh position={[0, 0.1, 0]}>
              <cylinderGeometry args={[0.18, 0.22, 0.2, 16]} />
              <meshStandardMaterial color="#0f172a" metalness={0.9} />
            </mesh>
            {/* Vertical Heavy Coolant Riser Column */}
            <mesh position={[0, 1.35, 0]}>
              <cylinderGeometry args={[0.12, 0.12, 2.3, 16]} />
              <meshStandardMaterial color="#334155" metalness={0.95} roughness={0.15} />
            </mesh>
            {/* Illuminated Liquid Helium Tube Window */}
            <mesh position={[0, 1.35, 0.11]}>
              <boxGeometry args={[0.05, 1.8, 0.03]} />
              <meshStandardMaterial
                color="#00f0ff"
                emissive="#00f0ff"
                emissiveIntensity={2.0}
              />
            </mesh>
            {/* Tower Top Pressure Release Valve */}
            <mesh position={[0, 2.55, 0]}>
              <cylinderGeometry args={[0.16, 0.12, 0.2, 16]} />
              <meshStandardMaterial color="#475569" metalness={0.9} />
            </mesh>
            {/* High Pressure Dial Gauge */}
            <group position={[0, 2.1, 0.13]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.065, 0.065, 0.02, 16]} />
                <meshStandardMaterial color="#090d16" />
              </mesh>
              <mesh position={[0, 0, 0.012]}>
                <circleGeometry args={[0.055, 16]} />
                <meshBasicMaterial color="#f8fafc" />
              </mesh>
              {/* Needle */}
              <mesh position={[0, 0, 0.015]} rotation={[0, 0, -0.6]}>
                <planeGeometry args={[0.008, 0.04]} />
                <meshBasicMaterial color="#dc2626" />
              </mesh>
            </group>
          </group>
        ))
      )}

      {/* Horizontal Coolant Conduits connecting Manifolds to Core */}
      {[-1.25, 1.25].map((cx) => (
        <group key={`bridge-conduit-${cx}`} position={[cx, 1.2, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 2.5, 16]} />
            <meshStandardMaterial color="#64748b" metalness={0.95} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* --------------------------------------------------------------------- */}
      {/* 4. OVERHEAD SUSPENDED QUANTUM POWER GANTRY & HIGH-VOLTAGE UMBILICALS  */}
      {/* --------------------------------------------------------------------- */}
      <group position={[0, 3.8, 0]}>
        {/* Overhead Hex Gantry Housing at Ceiling */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[1.5, 1.6, 0.2, 6]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Yellow Hazard Trim on Gantry */}
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[1.55, 1.55, 0.04, 6]} />
          <meshStandardMaterial color="#eab308" />
        </mesh>

        {/* Central Laser Stabilization Emitter Hub */}
        <group ref={overheadPulserRef} position={[0, -0.15, 0]}>
          <mesh>
            <cylinderGeometry args={[0.4, 0.3, 0.3, 16]} />
            <meshStandardMaterial color="#1e293b" metalness={0.95} />
          </mesh>
          <mesh position={[0, -0.16, 0]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
        </group>

        {/* Heavy Braided High-Voltage Power Umbilicals connecting to Core Cap */}
        {[-0.6, 0.6].map((ux) =>
          [-0.6, 0.6].map((uz) => (
            <mesh key={`umbilical-${ux}-${uz}`} position={[ux, -0.38, uz]}>
              <cylinderGeometry args={[0.028, 0.028, 0.65, 8]} />
              <meshStandardMaterial color="#020617" roughness={0.8} />
            </mesh>
          ))
        )}
      </group>

      {/* --------------------------------------------------------------------- */}
      {/* 5. FRONT OPERATOR MASTER CONSOLE BAY (TERM-VAULT-MAINFRAME)           */}
      {/* --------------------------------------------------------------------- */}
      <group
        position={[0, 0, 1.6]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract();
        }}
      >
        {/* Console Operator Pedestal Stand */}
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[1.4, 1.0, 0.5]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
        </mesh>

        {/* Angled Keyboard & Control Deck Surface */}
        <mesh position={[0, 0.98, 0.08]} rotation={[-0.25, 0, 0]}>
          <boxGeometry args={[1.36, 0.08, 0.42]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Tactile Backlit Mechanical Cyber-Keyboard */}
        <mesh position={[0, 1.03, 0.1]} rotation={[-0.25, 0, 0]}>
          <boxGeometry args={[0.68, 0.015, 0.22]} />
          <meshStandardMaterial
            color="#0b111c"
            emissive="#00f0ff"
            emissiveIntensity={isHovered ? 0.35 : 0.12}
          />
        </mesh>

        {/* Biometric Security Hand Scanner on Deck Right */}
        <group position={[0.48, 1.04, 0.1]} rotation={[-0.25, 0, 0]}>
          <mesh>
            <boxGeometry args={[0.16, 0.018, 0.18]} />
            <meshStandardMaterial color="#020617" />
          </mesh>
          <mesh position={[0, 0.01, 0]}>
            <planeGeometry args={[0.13, 0.15]} />
            <meshBasicMaterial color={isUnlocked ? '#10b981' : '#00f0ff'} />
          </mesh>
        </group>

        {/* Dual Rotary Data Dials on Deck Left */}
        <group position={[-0.48, 1.04, 0.1]} rotation={[-0.25, 0, 0]}>
          <mesh position={[-0.05, 0.01, 0]}>
            <cylinderGeometry args={[0.038, 0.038, 0.02, 16]} />
            <meshStandardMaterial color="#475569" metalness={0.9} />
          </mesh>
          <mesh position={[0.05, 0.01, 0]}>
            <cylinderGeometry args={[0.038, 0.038, 0.02, 16]} />
            <meshStandardMaterial color="#475569" metalness={0.9} />
          </mesh>
        </group>

        {/* ------------------------------------------------------------------- */}
        {/* TACTICAL HIGH-RES CURVED MONITOR CHASSIS & SCREEN                   */}
        {/* ------------------------------------------------------------------- */}
        <group position={[0, 1.45, -0.06]} rotation={[-0.08, 0, 0]}>
          {/* Heavy Armored Monitor Outer Bezel */}
          <mesh position={[0, 0, -0.04]}>
            <boxGeometry args={[1.56, 0.88, 0.08]} />
            <meshStandardMaterial
              color="#090d16"
              metalness={0.95}
              roughness={0.15}
              emissive={isHovered ? '#00f0ff' : '#0284c7'}
              emissiveIntensity={isHovered ? 0.75 : 0.2}
            />
          </mesh>

          {/* Active Canvas Display Screen */}
          <mesh position={[0, 0, 0.005]}>
            <planeGeometry args={[1.48, 0.8]} />
            <meshBasicMaterial map={screenTexture} />
          </mesh>

          {/* Screen Top Header Plate */}
          <group position={[0, 0.46, 0.01]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[1.56, 0.08, 0.04]} />
              <meshStandardMaterial color="#0f172a" />
            </mesh>
            <Text
              position={[0, 0, 0.025]}
              fontSize={0.045}
              color="#38bdf8"
              anchorX="center"
              anchorY="middle"
            >
              CORE-VAULT-01 • BLACKSITE ARCHIVE MAINFRAME
            </Text>
          </group>

          {/* Screen Bottom Status Bar */}
          <group position={[0, -0.46, 0.01]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[1.56, 0.08, 0.04]} />
              <meshStandardMaterial color="#0f172a" />
            </mesh>
            <Text
              position={[0, 0, 0.025]}
              fontSize={0.038}
              color={isUnlocked ? '#34d399' : '#facc15'}
              anchorX="center"
              anchorY="middle"
            >
              {isUnlocked
                ? 'EXTRACTION READY — DISENGAGE AIRLOCK INTERFACE'
                : 'INTERACTIVE TERMINAL [PRESS E / CLICK TO CONNECT]'}
            </Text>
          </group>
        </group>

        {/* Interactive Ground Target Halo Ring */}
        <mesh position={[0, -0.01, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.7, 0.88, 32]} />
          <meshBasicMaterial
            color={isHovered ? '#00f0ff' : '#0ea5e9'}
            transparent
            opacity={isHovered ? 0.95 : 0.4}
          />
        </mesh>
      </group>
    </group>
  );
};
