import React, { useMemo } from 'react';
import * as THREE from 'three';
import {
  createBlackjackFeltTexture,
  createRouletteFeltTexture,
  createSlotScreenTexture,
  createSlotMarqueeTexture,
  createSlotUpperScreenTexture,
  createMarbleTexture,
} from './textures';

// -----------------------------------------------------------------------------
// 1. REALISTIC BLACKJACK & ROULETTE GAMING TABLES
// -----------------------------------------------------------------------------
interface GamingTableProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  type?: 'blackjack' | 'roulette';
}

export const GamingTable: React.FC<GamingTableProps> = ({
  position,
  rotation = [0, 0, 0],
  type = 'blackjack',
}) => {
  const feltTexture = useMemo(() => {
    return type === 'blackjack' ? createBlackjackFeltTexture() : createRouletteFeltTexture();
  }, [type]);

  // Precompute solid manifold geometries for Blackjack table
  const { bumperGeom, subBaseGeom, feltGeom } = useMemo(() => {
    // 1. Curved Padded Armrest Bumper (Ribbon around player arc ONLY, leaves center felt open!)
    const bumperShape = new THREE.Shape();
    bumperShape.absarc(0, 0, 1.72, Math.PI, Math.PI * 2, false);
    bumperShape.lineTo(1.50, 0);
    bumperShape.absarc(0, 0, 1.50, Math.PI * 2, Math.PI, true);
    bumperShape.closePath();

    const bumperGeom = new THREE.ExtrudeGeometry(bumperShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
      curveSegments: 36,
    });

    // 2. Solid Mahogany Sub-Table Base
    const baseShape = new THREE.Shape();
    baseShape.absarc(0, 0, 1.70, Math.PI, Math.PI * 2, false);
    baseShape.closePath();

    const subBaseGeom = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
      curveSegments: 36,
    });

    // 3. Green Felt Semicircle (Slightly sunken inside the bumper)
    const feltShape = new THREE.Shape();
    feltShape.absarc(0, 0, 1.51, Math.PI, Math.PI * 2, false);
    feltShape.closePath();

    const feltGeom = new THREE.ExtrudeGeometry(feltShape, {
      depth: 0.02,
      bevelEnabled: false,
      curveSegments: 36,
    });

    return { bumperGeom, subBaseGeom, feltGeom };
  }, []);

  return (
    <group position={position} rotation={rotation}>
      {type === 'blackjack' ? (
        <>
          {/* Solid Mahogany Sub-Table Base */}
          <mesh geometry={subBaseGeom} position={[0, 0.84, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#2d120a" roughness={0.3} metalness={0.2} />
          </mesh>

          {/* Green Casino Felt Surface (Fully visible with Blackjack table markings) */}
          <mesh geometry={feltGeom} position={[0, 0.89, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <meshStandardMaterial map={feltTexture} roughness={0.7} />
          </mesh>

          {/* Padded Black Leather Armrest Bumper (Ribbon around curved player perimeter ONLY) */}
          <mesh geometry={bumperGeom} position={[0, 0.90, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>

          {/* Solid Dealer Side Flat Mahogany Rail (Z = 0) */}
          <mesh position={[0, 0.94, -0.06]}>
            <boxGeometry args={[3.44, 0.10, 0.14]} />
            <meshStandardMaterial color="#2d120a" roughness={0.3} metalness={0.2} />
          </mesh>

          {/* Brass Dealer Chip Tray Flush in Table */}
          <mesh position={[0, 0.92, 0.14]}>
            <boxGeometry args={[0.74, 0.04, 0.22]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
          </mesh>

          {/* Multi-Colored Casino Chips in Dealer Tray */}
          {[-0.24, -0.12, 0, 0.12, 0.24].map((cx, i) => (
            <group key={`chip-stack-${i}`} position={[cx, 0.94, 0.14]}>
              {[0, 0.015, 0.03, 0.045].map((cy, j) => (
                <mesh key={`chip-${j}`} position={[0, cy, 0]}>
                  <cylinderGeometry args={[0.035, 0.035, 0.012, 12]} />
                  <meshStandardMaterial
                    color={i === 0 ? '#dc2626' : i === 1 ? '#2563eb' : i === 2 ? '#16a34a' : i === 3 ? '#0f172a' : '#eab308'}
                    metalness={0.2}
                    roughness={0.3}
                  />
                </mesh>
              ))}
            </group>
          ))}

          {/* Clear Acrylic Dealing Shoe */}
          <group position={[0.62, 0.96, 0.18]} rotation={[0, -0.25, 0]}>
            <mesh>
              <boxGeometry args={[0.14, 0.09, 0.28]} />
              <meshStandardMaterial color="#e0f2fe" transparent opacity={0.65} roughness={0.1} />
            </mesh>
          </group>

          {/* Clear Acrylic Discard Holder */}
          <group position={[-0.62, 0.96, 0.18]} rotation={[0, 0.25, 0]}>
            <mesh>
              <boxGeometry args={[0.12, 0.11, 0.12]} />
              <meshStandardMaterial color="#e0f2fe" transparent opacity={0.65} roughness={0.1} />
            </mesh>
          </group>

          {/* Heavy Mahogany Double Pedestal Legs */}
          <group position={[-0.75, 0.42, 0.65]}>
            <mesh>
              <cylinderGeometry args={[0.16, 0.22, 0.84, 16]} />
              <meshStandardMaterial color="#2d120a" roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.40, 0]}>
              <cylinderGeometry args={[0.26, 0.30, 0.06, 16]} />
              <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>

          <group position={[0.75, 0.42, 0.65]}>
            <mesh>
              <cylinderGeometry args={[0.16, 0.22, 0.84, 16]} />
              <meshStandardMaterial color="#2d120a" roughness={0.4} />
            </mesh>
            <mesh position={[0, -0.40, 0]}>
              <cylinderGeometry args={[0.26, 0.30, 0.06, 16]} />
              <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>

          {/* Connecting Stretcher Bar with Brass Footplate */}
          <mesh position={[0, 0.18, 0.65]}>
            <boxGeometry args={[1.5, 0.08, 0.12]} />
            <meshStandardMaterial color="#2d120a" roughness={0.4} />
          </mesh>

          {/* 5 Plush Casino Stools Surrounding the Curved Player Side */}
          {[-0.8, -0.4, 0, 0.4, 0.8].map((ratio, idx) => {
            const rad = Math.PI * 1.5 + ratio * 0.95;
            const sx = 1.95 * Math.cos(rad);
            const sz = -1.95 * Math.sin(rad);
            return (
              <group key={`stool-${idx}`} position={[sx, 0, sz]}>
                {/* Polished Chrome Circular Pedestal Base */}
                <mesh position={[0, 0.025, 0]}>
                  <cylinderGeometry args={[0.22, 0.26, 0.05, 18]} />
                  <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
                </mesh>
                {/* Chrome Column */}
                <mesh position={[0, 0.30, 0]}>
                  <cylinderGeometry args={[0.035, 0.035, 0.55, 10]} />
                  <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
                </mesh>
                {/* Footrest Ring */}
                <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.14, 0.015, 8, 20]} />
                  <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
                </mesh>
                {/* Plush Crimson Padded Seat Cushion */}
                <mesh position={[0, 0.60, 0]}>
                  <cylinderGeometry args={[0.24, 0.24, 0.10, 16]} />
                  <meshStandardMaterial color="#831843" roughness={0.5} />
                </mesh>
                {/* Contoured Low Backrest */}
                <group position={[0, 0.82, 0.12]}>
                  <mesh>
                    <boxGeometry args={[0.32, 0.24, 0.06]} />
                    <meshStandardMaterial color="#831843" roughness={0.5} />
                  </mesh>
                  <mesh position={[0, -0.12, -0.02]}>
                    <cylinderGeometry args={[0.015, 0.015, 0.16, 8]} />
                    <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
                  </mesh>
                </group>
              </group>
            );
          })}
        </>
      ) : (
        /* =========================================================================
            ROULETTE GAMING TABLE (RECTANGULAR WITH RECESSED FELT)
        ========================================================================= */
        <>
          {/* Solid Wooden Base */}
          <mesh position={[0, 0.84, 0]}>
            <boxGeometry args={[2.7, 0.08, 1.5]} />
            <meshStandardMaterial color="#2d120a" roughness={0.3} metalness={0.2} />
          </mesh>

          {/* Green Roulette Felt (Uncovered & Centered) */}
          <mesh position={[0, 0.89, 0]}>
            <boxGeometry args={[2.34, 0.02, 1.14]} />
            <meshStandardMaterial map={feltTexture} roughness={0.7} />
          </mesh>

          {/* 4 Padded Leather Armrest Perimeter Borders */}
          <mesh position={[0, 0.93, 0.66]}>
            <boxGeometry args={[2.7, 0.08, 0.18]} />
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.93, -0.66]}>
            <boxGeometry args={[2.7, 0.08, 0.18]} />
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>
          <mesh position={[-1.26, 0.93, 0]}>
            <boxGeometry args={[0.18, 0.08, 1.14]} />
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>
          <mesh position={[1.26, 0.93, 0]}>
            <boxGeometry args={[0.18, 0.08, 1.14]} />
            <meshStandardMaterial color="#111827" roughness={0.6} />
          </mesh>

          {/* Heavy Mahogany Legs */}
          {[-0.9, 0.9].map((lx, idx) => (
            <mesh key={`r-leg-${idx}`} position={[lx, 0.42, 0]}>
              <cylinderGeometry args={[0.14, 0.18, 0.84, 12]} />
              <meshStandardMaterial color="#2d120a" roughness={0.4} />
            </mesh>
          ))}

          {/* Roulette Wheel Station */}
          <group position={[-0.85, 0.94, 0]}>
            <mesh>
              <cylinderGeometry args={[0.38, 0.32, 0.14, 24]} />
              <meshStandardMaterial color="#2d120a" roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.08, 0]}>
              <cylinderGeometry args={[0.32, 0.28, 0.04, 24]} />
              <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.15} />
            </mesh>
          </group>
        </>
      )}
    </group>
  );
};

// -----------------------------------------------------------------------------
// 2. ULTRA-REALISTIC GLOWING ARCHED CASINO SLOT MACHINES & ROYAL BLUE CHAIRS
// -----------------------------------------------------------------------------
interface SlotMachineProps {
  id?: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  theme?: string;
  jackpot?: string;
  glowColor?: string;
  onInteract?: (id: string) => void;
  hoveredObject?: string | null;
}

export const SlotMachine: React.FC<SlotMachineProps> = ({
  id,
  position,
  rotation = [0, 0, 0],
  theme = 'ROYAL DIAMOND',
  jackpot = '$48,290.00',
  glowColor = '#38bdf8',
  onInteract,
  hoveredObject,
}) => {
  const screenTexture = useMemo(() => {
    return createSlotScreenTexture(jackpot, theme, glowColor);
  }, [jackpot, theme, glowColor]);

  const marqueeTexture = useMemo(() => {
    return createSlotMarqueeTexture(theme, glowColor, jackpot);
  }, [theme, glowColor, jackpot]);

  const upperScreenTexture = useMemo(() => {
    return createSlotUpperScreenTexture(theme, jackpot, glowColor);
  }, [theme, jackpot, glowColor]);

  const isHovered = hoveredObject && id && hoveredObject === id;

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(e) => {
        if (id && onInteract) {
          e.stopPropagation();
          onInteract(id);
        }
      }}
    >
      {/* =========================================================================
          SLOT MACHINE MAIN CABINET (DEEP GLOSS OBSIDIAN & CHROME)
      ========================================================================= */}
      {/* Lower & Mid Cabinet Body */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[0.88, 2.1, 0.8]} />
        <meshStandardMaterial
          color={isHovered ? '#1e293b' : '#0a0d14'}
          emissive={isHovered ? '#00f0ff' : '#000000'}
          emissiveIntensity={isHovered ? 0.35 : 0}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>

      {/* Side Decorative Neon Channel Strips */}
      <mesh position={[-0.445, 1.05, 0]}>
        <boxGeometry args={[0.015, 1.95, 0.7]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={1.8}
        />
      </mesh>
      <mesh position={[0.445, 1.05, 0]}>
        <boxGeometry args={[0.015, 1.95, 0.7]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={1.8}
        />
      </mesh>

      {/* Gold Leaf Corner Moulding Bars */}
      {[-0.435, 0.435].map((mx, idx) => (
        <group key={`moulding-${idx}`} position={[mx, 1.05, 0.39]}>
          <mesh>
            <cylinderGeometry args={[0.015, 0.015, 2.05, 8]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* =========================================================================
          ARCHED CROWN HOOD TOPPER WITH GLOWING NEON BORDER (MATCHES USER IMAGE)
      ========================================================================= */}
      {/* Arched Crown Hood Body */}
      <mesh position={[0, 2.18, 0.12]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry args={[0.43, 0.43, 0.45, 24, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Arched Marquee Colorful Graphic Face */}
      <mesh position={[0, 2.18, 0.345]} rotation={[0, 0, -Math.PI / 2]}>
        <cylinderGeometry
          args={[0.41, 0.41, 0.02, 24, 1, false, 0, Math.PI]}
        />
        <meshStandardMaterial
          map={marqueeTexture}
          emissive="#ffffff"
          emissiveMap={marqueeTexture}
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Glowing Neon Arch Perimeter Tube */}
      <mesh position={[0, 2.18, 0.355]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.42, 0.022, 12, 32, Math.PI]} />
        <meshStandardMaterial
          color={glowColor}
          emissive={glowColor}
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Golden Top Alarm Beacon Finial */}
      <group position={[0, 2.64, 0.12]}>
        <mesh>
          <cylinderGeometry args={[0.025, 0.035, 0.07, 12]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <sphereGeometry args={[0.035, 12, 8]} />
          <meshStandardMaterial
            color="#fef08a"
            emissive={glowColor}
            emissiveIntensity={1.5}
          />
        </mesh>
      </group>

      {/* =========================================================================
          UPPER VIDEO BONUS & PROGRESSIVE JACKPOT SCREEN
      ========================================================================= */}
      <group position={[0, 1.76, 0.37]} rotation={[0.05, 0, 0]}>
        {/* Outer Gold/Chrome Screen Bezel */}
        <mesh>
          <boxGeometry args={[0.78, 0.38, 0.04]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Video Display Panel */}
        <mesh position={[0, 0, 0.022]}>
          <planeGeometry args={[0.74, 0.34]} />
          <meshStandardMaterial
            map={upperScreenTexture}
            emissive="#ffffff"
            emissiveMap={upperScreenTexture}
            emissiveIntensity={0.8}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* =========================================================================
          MAIN VIDEO REELS GAME SCREEN (HIGH-RES REELS & VIBRANT GRAPHICS)
      ========================================================================= */}
      <group position={[0, 1.25, 0.38]} rotation={[-0.18, 0, 0]}>
        {/* Beveled Outer Bezel */}
        <mesh>
          <boxGeometry args={[0.82, 0.58, 0.04]} />
          <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Video Reel Display Screen */}
        <mesh position={[0, 0, 0.023]}>
          <planeGeometry args={[0.78, 0.54]} />
          <meshStandardMaterial
            map={screenTexture}
            emissive="#ffffff"
            emissiveMap={screenTexture}
            emissiveIntensity={0.85}
            roughness={0.1}
          />
        </mesh>

        {/* Side Neon Edge Bars */}
        <mesh position={[-0.40, 0, 0.025]}>
          <boxGeometry args={[0.015, 0.52, 0.01]} />
          <meshStandardMaterial
            color={glowColor}
            emissive={glowColor}
            emissiveIntensity={2.0}
          />
        </mesh>
        <mesh position={[0.40, 0, 0.025]}>
          <boxGeometry args={[0.015, 0.52, 0.01]} />
          <meshStandardMaterial
            color={glowColor}
            emissive={glowColor}
            emissiveIntensity={2.0}
          />
        </mesh>
      </group>

      {/* =========================================================================
          ERGONOMIC CONTROL CONSOLE & BUTTON DECK (WITH NEON UNDER-GLOW)
      ========================================================================= */}
      <group position={[0, 0.88, 0.46]} rotation={[-0.32, 0, 0]}>
        {/* Slanted Deck Body */}
        <mesh>
          <boxGeometry args={[0.84, 0.32, 0.08]} />
          <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.2} />
        </mesh>

        {/* Padded Black Leather Wrist Rest */}
        <mesh position={[0, -0.13, 0.04]}>
          <boxGeometry args={[0.82, 0.05, 0.03]} />
          <meshStandardMaterial color="#0b0f19" roughness={0.7} />
        </mesh>

        {/* 5 Illuminated Colorful Arcade Buttons */}
        {[
          { label: 'CASH', col: '#ef4444', x: -0.28, r: 0.038 },
          { label: 'BET', col: '#38bdf8', x: -0.14, r: 0.038 },
          { label: 'MAX', col: '#f59e0b', x: 0.0, r: 0.042 },
          { label: 'SPIN', col: '#22c55e', x: 0.16, r: 0.055 },
          { label: 'AUTO', col: '#a855f7', x: 0.30, r: 0.038 },
        ].map((btn, i) => (
          <group key={`btn-${i}`} position={[btn.x, 0.02, 0.045]}>
            <mesh>
              <cylinderGeometry args={[btn.r, btn.r * 1.08, 0.03, 16]} />
              <meshStandardMaterial
                color={btn.col}
                emissive={btn.col}
                emissiveIntensity={0.8}
                metalness={0.3}
                roughness={0.2}
              />
            </mesh>
            {/* Chrome Bezel Ring */}
            <mesh position={[0, -0.01, 0]}>
              <cylinderGeometry args={[btn.r * 1.15, btn.r * 1.15, 0.015, 16]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.1} />
            </mesh>
          </group>
        ))}

        {/* Vibrant Neon Under-Deck Lip Light Strip */}
        <mesh position={[0, -0.16, 0]}>
          <boxGeometry args={[0.84, 0.025, 0.03]} />
          <meshStandardMaterial
            color={glowColor}
            emissive={glowColor}
            emissiveIntensity={2.4}
          />
        </mesh>
      </group>

      {/* =========================================================================
          ILLUMINATED BILL ACCEPTOR & COIN RETURN HOPPER
      ========================================================================= */}
      {/* Bill Acceptor Mouth with Flashing Emerald Green Guide */}
      <group position={[0.26, 0.60, 0.40]}>
        <mesh>
          <boxGeometry args={[0.18, 0.04, 0.02]} />
          <meshStandardMaterial color="#059669" emissive="#10b981" emissiveIntensity={1.4} />
        </mesh>
      </group>

      {/* Recessed Chrome Coin Return Tray */}
      <group position={[0, 0.38, 0.40]}>
        <mesh>
          <boxGeometry args={[0.62, 0.16, 0.12]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.15} />
        </mesh>
        {/* Interior Neon Light Bounce */}
        <mesh position={[0, 0.04, 0.04]}>
          <boxGeometry args={[0.56, 0.02, 0.04]} />
          <meshStandardMaterial
            color={glowColor}
            emissive={glowColor}
            emissiveIntensity={1.5}
          />
        </mesh>
      </group>

      {/* Baseboard Kickplate with Golden Floor Trim */}
      <mesh position={[0, 0.05, 0.02]}>
        <boxGeometry args={[0.89, 0.1, 0.82]} />
        <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* =========================================================================
          PLUSH ROYAL BLUE SWIVEL CASINO CHAIR (EXACTLY MATCHING USER'S IMAGE)
      ========================================================================= */}
      <group position={[0, 0, 0.95]}>
        {/* Polished Chrome Flared Circular Pedestal Base */}
        <mesh position={[0, 0.025, 0]}>
          <cylinderGeometry args={[0.26, 0.32, 0.05, 20]} />
          <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Polished Chrome Central Support Column */}
        <mesh position={[0, 0.28, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.48, 12]} />
          <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Circular Chrome Footrest Ring */}
        <mesh position={[0, 0.20, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.16, 0.016, 8, 24]} />
          <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Plush Royal Blue Leather Contoured Bucket Seat */}
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[0.45, 0.12, 0.45]} />
          <meshStandardMaterial color="#1e40af" roughness={0.4} metalness={0.1} />
        </mesh>

        {/* Chrome Seat Underplate Trim */}
        <mesh position={[0, 0.48, 0]}>
          <cylinderGeometry args={[0.20, 0.20, 0.02, 16]} />
          <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Contoured High Backrest with Side Wings */}
        <group position={[0, 0.85, 0.18]} rotation={[0.14, 0, 0]}>
          {/* Backrest Cushion in Plush Royal Blue */}
          <mesh>
            <boxGeometry args={[0.42, 0.48, 0.09]} />
            <meshStandardMaterial color="#1d4ed8" roughness={0.4} metalness={0.1} />
          </mesh>
          {/* Chrome Curved Support Bracket behind Backrest */}
          <mesh position={[0, -0.15, 0.05]}>
            <boxGeometry args={[0.08, 0.35, 0.02]} />
            <meshStandardMaterial color="#f1f5f9" metalness={0.95} roughness={0.1} />
          </mesh>
        </group>
      </group>
    </group>
  );
};

// -----------------------------------------------------------------------------
// 3. FAST & OPULENT CASINO CRYSTAL CHANDELIER (NO LAG)
// -----------------------------------------------------------------------------
export const CasinoChandelier: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Ceiling Mount */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.45, 0.45, 0.08, 16]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.6, 6]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Gold Chandelier Rings */}
      <mesh position={[0, -0.65, 0]}>
        <torusGeometry args={[0.95, 0.06, 8, 24]} />
        <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.95, 0]}>
        <torusGeometry args={[0.65, 0.05, 8, 20]} />
        <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Crystal Prisms Ring (Sparkling warm golden reflection) */}
      <mesh position={[0, -0.75, 0]}>
        <cylinderGeometry args={[0.95, 0.95, 0.22, 24, 1, true]} />
        <meshStandardMaterial
          color="#fef08a"
          transparent
          opacity={0.65}
          roughness={0.1}
          metalness={0.4}
        />
      </mesh>
      <mesh position={[0, -1.05, 0]}>
        <cylinderGeometry args={[0.65, 0.65, 0.20, 20, 1, true]} />
        <meshStandardMaterial
          color="#fef08a"
          transparent
          opacity={0.65}
          roughness={0.1}
          metalness={0.4}
        />
      </mesh>

      {/* Central Warm Chandelier Glow */}
      <pointLight color="#fde047" intensity={1.5} distance={9} />
    </group>
  );
};

// -----------------------------------------------------------------------------
// 4. CASINO VIP BAR & COCKTAIL LOUNGE
// -----------------------------------------------------------------------------
export const CasinoBar: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const marbleTexture = useMemo(() => createMarbleTexture(), []);

  return (
    <group position={position}>
      {/* Marble Bar Counter Top */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[4.5, 0.1, 1.0]} />
        <meshStandardMaterial map={marbleTexture} roughness={0.2} metalness={0.3} />
      </mesh>
      {/* Wooden Bar Base */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[4.3, 1.0, 0.9]} />
        <meshStandardMaterial color="#2d120a" roughness={0.4} />
      </mesh>
      {/* Brass Footrail */}
      <mesh position={[0, 0.18, 0.55]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 4.4, 8]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Back Bar Shelves with Glowing Bottles */}
      <group position={[0, 1.4, -0.9]}>
        <mesh position={[0, 0.2, 0]}>
          <boxGeometry args={[4.2, 1.2, 0.25]} />
          <meshStandardMaterial color="#1e1b18" />
        </mesh>
        <mesh position={[0, 0.2, 0.12]}>
          <planeGeometry args={[4.0, 1.0]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Rows of colorful glass bottles */}
        {[-1.6, -1.2, -0.8, -0.4, 0, 0.4, 0.8, 1.2, 1.6].map((bx, i) => (
          <mesh key={`bottle-${i}`} position={[bx, 0.05, 0.18]}>
            <cylinderGeometry args={[0.045, 0.045, 0.25, 8]} />
            <meshStandardMaterial
              color={i % 4 === 0 ? '#f59e0b' : i % 4 === 1 ? '#10b981' : i % 4 === 2 ? '#ef4444' : '#38bdf8'}
              roughness={0.2}
              transparent
              opacity={0.8}
            />
          </mesh>
        ))}
      </group>

      {/* 4 Padded Barstools */}
      {[-1.5, -0.5, 0.5, 1.5].map((sx, idx) => (
        <group key={`barstool-${idx}`} position={[sx, 0, 0.9]}>
          <mesh position={[0, 0.03, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.03, 10]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.035, 0.035, 0.75, 8]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, 0.78, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.09, 12]} />
            <meshStandardMaterial color="#7f1d1d" roughness={0.5} />
          </mesh>
        </group>
      ))}
    </group>
  );
};
