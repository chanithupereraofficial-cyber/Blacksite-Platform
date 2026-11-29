import React from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

// =============================================================================
// 1. HIGHLY DETAILED 3D INDUSTRIAL POWER RTU (ELEC-AUX-01)
// =============================================================================
interface PowerRTU3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  isHovered: boolean;
  onInteract: () => void;
}

export const PowerRTU3D: React.FC<PowerRTU3DProps> = ({
  position = [-3.5, 0, 7.5],
  rotation = [0, 0, 0],
  isHovered,
  onInteract,
}) => {
  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation();
        onInteract();
      }}
    >
      {/* Concrete Equipment Mounting Plinth */}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[1.2, 0.24, 0.85]} />
        <meshStandardMaterial color="#475569" roughness={0.9} />
      </mesh>
      {/* Plinth Beveled Edge Base */}
      <mesh position={[0, 0.04, 0]}>
        <boxGeometry args={[1.3, 0.08, 0.95]} />
        <meshStandardMaterial color="#334155" roughness={0.95} />
      </mesh>

      {/* Heavy Steel Transformer / RTU Cabinet Body */}
      <mesh position={[0, 0.95, 0]}>
        <boxGeometry args={[0.9, 1.42, 0.6]} />
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.7}
          roughness={0.35}
          emissive={isHovered ? '#00f0ff' : '#000000'}
          emissiveIntensity={isHovered ? 0.35 : 0}
        />
      </mesh>

      {/* Weatherproof Overhanging Sloped Roof Cap */}
      <mesh position={[0, 1.7, 0]}>
        <boxGeometry args={[0.98, 0.08, 0.68]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Cabinet Door Seam & Heavy Stainless Steel Hinges */}
      <mesh position={[0, 0.95, 0.305]}>
        <planeGeometry args={[0.82, 1.3]} />
        <meshStandardMaterial color="#1a2333" roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Left & Right Door Division Gap */}
      <mesh position={[0, 0.95, 0.308]}>
        <planeGeometry args={[0.015, 1.25]} />
        <meshBasicMaterial color="#0a0f18" />
      </mesh>

      {/* Industrial Latches / Padlock Fixture */}
      <mesh position={[0.05, 0.95, 0.32]}>
        <boxGeometry args={[0.06, 0.12, 0.03]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.05, 0.95, 0.34]}>
        <torusGeometry args={[0.025, 0.008, 8, 16]} />
        <meshStandardMaterial color="#eab308" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Heavy Exterior Hinges on Left Side */}
      {[-0.42].map((hx) => (
        <React.Fragment key={hx}>
          <mesh position={[hx, 1.45, 0.28]}>
            <cylinderGeometry args={[0.018, 0.018, 0.1, 12]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[hx, 0.45, 0.28]}>
            <cylinderGeometry args={[0.018, 0.018, 0.1, 12]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Side Heat Dissipation Louver Grilles */}
      {[-0.455, 0.455].map((sideX, sIdx) => (
        <group key={`louvers-${sIdx}`} position={[sideX, 1.15, 0]} rotation={[0, sIdx === 0 ? -Math.PI / 2 : Math.PI / 2, 0]}>
          <mesh position={[0, 0, 0.005]}>
            <planeGeometry args={[0.42, 0.48]} />
            <meshStandardMaterial color="#0f172a" roughness={0.8} />
          </mesh>
          {[-0.18, -0.12, -0.06, 0, 0.06, 0.12, 0.18].map((ly, lIdx) => (
            <mesh key={`slot-${lIdx}`} position={[0, ly, 0.015]}>
              <boxGeometry args={[0.36, 0.02, 0.01]} />
              <meshStandardMaterial color="#334155" metalness={0.8} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Main Front Digital Telemetry & Diagnostic Screen Bay */}
      <group position={[-0.15, 1.18, 0.31]}>
        {/* Beveled Screen Housing Frame */}
        <mesh position={[0, 0, 0.01]}>
          <boxGeometry args={[0.48, 0.36, 0.02]} />
          <meshStandardMaterial color="#0b111c" roughness={0.3} metalness={0.8} />
        </mesh>
        {/* Glowing High-Tech LCD Display Glass */}
        <mesh position={[0, 0, 0.022]}>
          <planeGeometry args={[0.44, 0.32]} />
          <meshBasicMaterial color="#042f2e" />
        </mesh>
        <mesh position={[0, 0, 0.024]}>
          <planeGeometry args={[0.42, 0.30]} />
          <meshBasicMaterial color="#0c4a6e" />
        </mesh>

        {/* Diagnostic Telemetry Readouts */}
        <Text position={[0, 0.1, 0.03]} fontSize={0.036} color="#38bdf8" anchorX="center" anchorY="middle">
          AUX-RTU // ONLINE
        </Text>
        <Text position={[0, 0.03, 0.03]} fontSize={0.028} color="#4ade80" anchorX="center" anchorY="middle">
          SYS FREQ: 60.00 HZ
        </Text>
        <Text position={[0, -0.03, 0.03]} fontSize={0.026} color="#facc15" anchorX="center" anchorY="middle">
          VOLTAGE: 480V ACTIVE
        </Text>
        <Text position={[0, -0.09, 0.03]} fontSize={0.024} color="#00f0ff" anchorX="center" anchorY="middle">
          [PRESS E TO INSPECT]
        </Text>
      </group>

      {/* Status LED Indicator Strip */}
      <group position={[0.26, 1.25, 0.31]}>
        <mesh position={[0, 0.06, 0.01]}>
          <cylinderGeometry args={[0.012, 0.012, 0.01, 12]} />
          <meshBasicMaterial color="#22c55e" />
        </mesh>
        <mesh position={[0, 0, 0.01]}>
          <cylinderGeometry args={[0.012, 0.012, 0.01, 12]} />
          <meshBasicMaterial color="#00f0ff" />
        </mesh>
        <mesh position={[0, -0.06, 0.01]}>
          <cylinderGeometry args={[0.012, 0.012, 0.01, 12]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
      </group>

      {/* High-Voltage Danger Warning Plate */}
      <group position={[0, 0.58, 0.31]}>
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[0.55, 0.22]} />
          <meshBasicMaterial color="#ea580c" />
        </mesh>
        <mesh position={[0, 0, 0.012]}>
          <planeGeometry args={[0.52, 0.19]} />
          <meshBasicMaterial color="#fef08a" />
        </mesh>
        <Text position={[0, 0.04, 0.015]} fontSize={0.038} color="#991b1b" anchorX="center" anchorY="middle">
          DANGER
        </Text>
        <Text position={[0, -0.03, 0.015]} fontSize={0.025} color="#1c1917" anchorX="center" anchorY="middle">
          HIGH VOLTAGE: 480V
        </Text>
      </group>

      {/* Industrial Analog Meter Gauge */}
      <group position={[0.26, 0.95, 0.31]}>
        <mesh position={[0, 0, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.02, 20]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0.021]}>
          <circleGeometry args={[0.058, 24]} />
          <meshBasicMaterial color="#f8fafc" />
        </mesh>
        {/* Meter Needle */}
        <mesh position={[0.01, 0.01, 0.025]} rotation={[0, 0, -0.4]}>
          <planeGeometry args={[0.006, 0.045]} />
          <meshBasicMaterial color="#dc2626" />
        </mesh>
      </group>

      {/* External Galvanized Steel Conduit Pipes */}
      {/* Pipe 1: Side Infeed Conduit running into ground */}
      <group position={[-0.47, 0.8, -0.1]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 1.4, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0.03, 0.6, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, 0.1, 12]} />
          <meshStandardMaterial color="#64748b" metalness={0.9} />
        </mesh>
      </group>
      {/* Pipe 2: Secondary Conduit running toward Casino Wall */}
      <group position={[0.2, 0.8, -0.32]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 1.4, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Rotary Emergency Safety Disconnect Switch on Right Wall */}
      <group position={[0.46, 0.8, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0, 0.02]}>
          <boxGeometry args={[0.18, 0.26, 0.04]} />
          <meshStandardMaterial color="#dc2626" roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 0.03, 16]} />
          <meshStandardMaterial color="#fef08a" metalness={0.7} />
        </mesh>
        <mesh position={[0, 0, 0.07]}>
          <boxGeometry args={[0.08, 0.02, 0.02]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>
      </group>

      {/* Top SCADA Radio Telemetry Antenna with Blinking Beacon */}
      <group position={[0.3, 1.74, -0.15]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.008, 0.016, 0.7, 8]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} />
        </mesh>
        <mesh position={[0, 0.72, 0]}>
          <sphereGeometry args={[0.025, 12, 12]} />
          <meshBasicMaterial color="#ef4444" />
        </mesh>
      </group>

      {/* Interactive Ground Target Halo Ring */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.9, 1.05, 32]} />
        <meshBasicMaterial
          color={isHovered ? '#00f0ff' : '#0ea5e9'}
          transparent
          opacity={isHovered ? 0.9 : 0.4}
        />
      </mesh>
    </group>
  );
};


// =============================================================================
// 2. LUXURY DECORATED ENTRANCE KEYPAD PEDESTAL (DOOR-EXT-KEYPAD)
// =============================================================================
interface EntranceKeypad3DProps {
  position?: [number, number, number];
  isUnlocked: boolean;
  isHovered: boolean;
  onInteract: () => void;
}

export const EntranceKeypad3D: React.FC<EntranceKeypad3DProps> = ({
  position = [1.8, 1.4, 6.25],
  isUnlocked,
  isHovered,
  onInteract,
}) => {
  // 12 Keypad buttons: 1-9, *, 0, #
  const keys = [
    { label: '1', col: 0, row: 0 },
    { label: '2', col: 1, row: 0 },
    { label: '3', col: 2, row: 0 },
    { label: '4', col: 0, row: 1 },
    { label: '5', col: 1, row: 1 },
    { label: '6', col: 2, row: 1 },
    { label: '7', col: 0, row: 2 },
    { label: '8', col: 1, row: 2 },
    { label: '9', col: 2, row: 2 },
    { label: '*', col: 0, row: 3 },
    { label: '0', col: 1, row: 3 },
    { label: '#', col: 2, row: 3 },
  ];

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onInteract();
      }}
    >
      {/* Wall Mounting Plate with Polished Gold Trim */}
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[0.36, 0.62, 0.04]} />
        <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
      </mesh>

      {/* Main Beveled Cyber-Slate Console Chassis */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.32, 0.58, 0.05]} />
        <meshStandardMaterial
          color="#0b111c"
          metalness={0.8}
          roughness={0.25}
          emissive={isUnlocked ? '#10b981' : (isHovered ? '#00f0ff' : '#0284c7')}
          emissiveIntensity={isHovered ? 0.6 : (isUnlocked ? 0.4 : 0.15)}
        />
      </mesh>

      {/* OLED Status Screen Banner at Top */}
      <group position={[0, 0.19, 0.03]}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[0.26, 0.11]} />
          <meshBasicMaterial color={isUnlocked ? '#064e3b' : '#0c1e33'} />
        </mesh>
        <mesh position={[0, 0, 0.002]}>
          <planeGeometry args={[0.24, 0.095]} />
          <meshBasicMaterial color={isUnlocked ? '#022c22' : '#030712'} />
        </mesh>

        <Text
          position={[0, 0.022, 0.005]}
          fontSize={0.024}
          color={isUnlocked ? '#34d399' : '#38bdf8'}
          anchorX="center"
          anchorY="middle"
        >
          {isUnlocked ? 'ACCESS GRANTED' : 'SECURITY PIN'}
        </Text>

        {/* 4 Glowing PIN Slots */}
        <group position={[0, -0.02, 0.005]}>
          {[-0.06, -0.02, 0.02, 0.06].map((dotX, idx) => (
            <mesh key={`dot-${idx}`} position={[dotX, 0, 0]}>
              <circleGeometry args={[0.007, 12]} />
              <meshBasicMaterial color={isUnlocked ? '#10b981' : '#00f0ff'} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Status Bi-Color LED Indicators */}
      <group position={[0, 0.26, 0.03]}>
        {/* Left LED: Lock State (Red/Off) */}
        <mesh position={[-0.08, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.006, 12]} />
          <meshBasicMaterial color={isUnlocked ? '#475569' : '#ef4444'} />
        </mesh>
        {/* Right LED: Unlock State (Green/Off) */}
        <mesh position={[0.08, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.006, 12]} />
          <meshBasicMaterial color={isUnlocked ? '#22c55e' : '#475569'} />
        </mesh>
      </group>

      {/* 3D TACTILE PUSH-BUTTON ARRAY (1-9, *, 0, #) */}
      <group position={[0, -0.045, 0.025]}>
        {keys.map((btn) => {
          const startX = -0.07;
          const startY = 0.075;
          const stepX = 0.07;
          const stepY = 0.052;
          const bx = startX + btn.col * stepX;
          const by = startY - btn.row * stepY;

          return (
            <group key={btn.label} position={[bx, by, 0]}>
              {/* Button Beveled Metallic Base Ring */}
              <mesh position={[0, 0, 0.002]}>
                <boxGeometry args={[0.054, 0.042, 0.008]} />
                <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
              </mesh>

              {/* Raised Tactile Push Button Cap */}
              <mesh position={[0, 0, 0.01]}>
                <boxGeometry args={[0.046, 0.034, 0.012]} />
                <meshStandardMaterial
                  color="#0f172a"
                  metalness={0.7}
                  roughness={0.2}
                  emissive={isUnlocked ? '#10b981' : (isHovered ? '#00f0ff' : '#0369a1')}
                  emissiveIntensity={isHovered ? 0.7 : 0.25}
                />
              </mesh>

              {/* Glowing Key Symbol Text */}
              <Text
                position={[0, 0, 0.02]}
                fontSize={0.022}
                color={isUnlocked ? '#a7f3d0' : '#ffffff'}
                anchorX="center"
                anchorY="middle"
              >
                {btn.label}
              </Text>
            </group>
          );
        })}
      </group>

      {/* Contactless RFID Card Reader Target Zone */}
      <group position={[0, -0.23, 0.026]}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[0.22, 0.055]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>
        <Text position={[0, 0, 0.003]} fontSize={0.018} color="#94a3b8" anchorX="center" anchorY="middle">
          (( RFID NFC SENSOR ))
        </Text>
      </group>
    </group>
  );
};


// =============================================================================
// 3. REALISTIC CASINO ENTRANCE DECORATION (RED CARPET, STANCHIONS, MARBLE PILLARS)
// =============================================================================
export const CasinoEntranceDecor: React.FC = () => {
  // Stanchion post positions flanking the VIP red carpet
  const stanchionZPositions = [6.8, 8.2, 9.6, 11.0];

  return (
    <group>
      {/* -----------------------------------------------------------------------
          A. VIP PLUSH RED CARPET WALKWAY (From Street to Glass Entrance Doors)
      ----------------------------------------------------------------------- */}
      {/* Main Red Carpet Pile */}
      <mesh position={[0, 0.12, 8.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.0, 5.4]} />
        <meshStandardMaterial
          color="#991b1b"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Gold Embroidered Left & Right Carpet Border Ribbons */}
      <mesh position={[-0.96, 0.125, 8.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 5.4]} />
        <meshStandardMaterial color="#eab308" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.96, 0.125, 8.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.08, 5.4]} />
        <meshStandardMaterial color="#eab308" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* -----------------------------------------------------------------------
          B. POLISHED BRASS STANCHIONS & DRAPED CRIMSON VELVET ROPES
      ----------------------------------------------------------------------- */}
      {[-1.2, 1.2].map((sx, sideIdx) => (
        <group key={`stanchions-side-${sideIdx}`}>
          {stanchionZPositions.map((sz, postIdx) => (
            <group key={`stanchion-${sideIdx}-${postIdx}`} position={[sx, 0.1, sz]}>
              {/* Heavy Weighted Brass Base */}
              <mesh position={[0, 0.03, 0]}>
                <cylinderGeometry args={[0.16, 0.18, 0.06, 20]} />
                <meshStandardMaterial color="#eab308" metalness={0.95} roughness={0.15} />
              </mesh>
              {/* Vertical Polished Brass Post */}
              <mesh position={[0, 0.52, 0]}>
                <cylinderGeometry args={[0.024, 0.024, 0.96, 16]} />
                <meshStandardMaterial color="#facc15" metalness={0.95} roughness={0.1} />
              </mesh>
              {/* Top Collar Ring & Ball Finial */}
              <mesh position={[0, 0.98, 0]}>
                <cylinderGeometry args={[0.045, 0.045, 0.03, 16]} />
                <meshStandardMaterial color="#ca8a04" metalness={0.95} />
              </mesh>
              <mesh position={[0, 1.04, 0]}>
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshStandardMaterial color="#fde047" metalness={0.95} roughness={0.1} />
              </mesh>
            </group>
          ))}

          {/* Draped Velvet Ropes between consecutive stanchions */}
          {[0, 1, 2].map((ropeIdx) => {
            const zStart = stanchionZPositions[ropeIdx];
            const zEnd = stanchionZPositions[ropeIdx + 1];
            const zMid = (zStart + zEnd) / 2;
            const spanLength = zEnd - zStart;

            return (
              <group key={`rope-${sideIdx}-${ropeIdx}`} position={[sx, 0.92, zMid]}>
                {/* Curved draped rope approximation */}
                <mesh position={[0, -0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.024, 0.024, spanLength, 12]} />
                  <meshStandardMaterial color="#7f1d1d" roughness={0.8} />
                </mesh>
              </group>
            );
          })}
        </group>
      ))}

      {/* -----------------------------------------------------------------------
          C. GRAND NEOCLASSICAL MARBLE ENTRANCE COLUMNS WITH WARM UPLIGHTING
      ----------------------------------------------------------------------- */}
      {[-2.3, 2.3].map((colX, cIdx) => (
        <group key={`entrance-col-${cIdx}`} position={[colX, 0, 6.25]}>
          {/* Square Marble Plinth Base */}
          <mesh position={[0, 0.3, 0]}>
            <boxGeometry args={[0.85, 0.6, 0.85]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.3} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0.65, 0]}>
            <cylinderGeometry args={[0.38, 0.42, 0.15, 24]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.25} />
          </mesh>

          {/* Fluted Vertical Column Shaft */}
          <mesh position={[0, 3.2, 0]}>
            <cylinderGeometry args={[0.34, 0.36, 5.0, 24]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.3} />
          </mesh>

          {/* Ornate Gold Capital / Cornice Top */}
          <mesh position={[0, 5.8, 0]}>
            <cylinderGeometry args={[0.46, 0.36, 0.25, 24]} />
            <meshStandardMaterial color="#eab308" metalness={0.85} roughness={0.2} />
          </mesh>
          <mesh position={[0, 6.0, 0]}>
            <boxGeometry args={[0.95, 0.2, 0.95]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.3} />
          </mesh>

          {/* In-Ground Brass Architectural Uplight shining up against Column */}
          <mesh position={[0, 0.02, 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.1, 16]} />
            <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2.0} />
          </mesh>
        </group>
      ))}

      {/* -----------------------------------------------------------------------
          D. VEGAS-STYLE ILLUMINATED MARQUEE CANOPY OVER ENTRANCE
      ----------------------------------------------------------------------- */}
      <group position={[0, 6.1, 6.4]}>
        {/* Entrance Portico Canopy Shelf */}
        <mesh position={[0, 0, 0.4]}>
          <boxGeometry args={[5.8, 0.35, 1.2]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
        </mesh>

        {/* Golden Front Fascia Trim */}
        <mesh position={[0, 0, 1.01]}>
          <boxGeometry args={[5.75, 0.32, 0.05]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Illuminated Neon Marquee Text Banner */}
        <Text position={[0, 0, 1.06]} fontSize={0.16} color="#00f0ff" anchorX="center" anchorY="middle">
          ★ CASINO ROYAL BLACKSITE ★
        </Text>

        {/* Row of Glowing Golden Chaser Marquee Bulbs along Canopy Rim */}
        {[-2.7, -2.2, -1.7, -1.2, -0.7, -0.2, 0.2, 0.7, 1.2, 1.7, 2.2, 2.7].map((bx, bIdx) => (
          <mesh key={`bulb-${bIdx}`} position={[bx, -0.16, 1.02]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2.5} />
          </mesh>
        ))}
      </group>

      {/* -----------------------------------------------------------------------
          E. POLISHED CURBSIDE DROP-OFF BOLLARDS WITH LED HALO RINGS
      ----------------------------------------------------------------------- */}
      {[-3.8, 3.8].map((bx, bIdx) => (
        <group key={`bollard-${bIdx}`} position={[bx, 0, 11.2]}>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.09, 0.1, 0.9, 16]} />
            <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
          </mesh>
          {/* Glowing Cyan LED Ring */}
          <mesh position={[0, 0.75, 0]}>
            <cylinderGeometry args={[0.092, 0.092, 0.03, 16]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
          <mesh position={[0, 0.92, 0]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
