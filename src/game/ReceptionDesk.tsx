import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { createMarbleTexture } from './textures';

interface ReceptionDeskProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  onInteract: (id: string) => void;
  hoveredObject: string | null;
}

export const ReceptionDesk: React.FC<ReceptionDeskProps> = ({
  position,
  rotation = [0, 0, 0],
  onInteract,
  hoveredObject,
}) => {
  const marbleTexture = useMemo(() => createMarbleTexture(), []);

  // Compute closed solid extruded geometries for curved front counter
  const { counterGeom, topLedgeGeom, baseGeom } = useMemo(() => {
    // 1. Solid Curved Counter Body (35cm wall thickness, completely closed manifold)
    const counterShape = new THREE.Shape();
    const R_OUT = 2.5;
    const R_IN = 2.15;
    counterShape.absarc(0, 0, R_OUT, Math.PI, Math.PI * 2, false);
    counterShape.lineTo(R_IN, 0);
    counterShape.absarc(0, 0, R_IN, Math.PI * 2, Math.PI, true);
    counterShape.closePath();

    const counterGeom = new THREE.ExtrudeGeometry(counterShape, {
      depth: 1.15,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
      curveSegments: 36,
    });

    // 2. Luxury Overhanging Countertop Ledge with Gold Trim (50cm depth overhang)
    const topShape = new THREE.Shape();
    const TOP_R_OUT = 2.58;
    const TOP_R_IN = 2.08;
    topShape.absarc(0, 0, TOP_R_OUT, Math.PI, Math.PI * 2, false);
    topShape.lineTo(TOP_R_IN, 0);
    topShape.absarc(0, 0, TOP_R_IN, Math.PI * 2, Math.PI, true);
    topShape.closePath();

    const topLedgeGeom = new THREE.ExtrudeGeometry(topShape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
      curveSegments: 36,
    });

    // 3. Recessed Base Kickplate
    const baseShape = new THREE.Shape();
    const BASE_R_OUT = 2.52;
    const BASE_R_IN = 2.13;
    baseShape.absarc(0, 0, BASE_R_OUT, Math.PI, Math.PI * 2, false);
    baseShape.lineTo(BASE_R_IN, 0);
    baseShape.absarc(0, 0, BASE_R_IN, Math.PI * 2, Math.PI, true);
    baseShape.closePath();

    const baseGeom = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.12,
      bevelEnabled: false,
      curveSegments: 36,
    });

    return { counterGeom, topLedgeGeom, baseGeom };
  }, []);

  const isHovered = hoveredObject === 'TERM-LOBBY-RECEPTION';

  return (
    <group position={position} rotation={rotation}>
      {/* =========================================================================
          1. SOLID CURVED FRONT RECEPTION COUNTER (Guest Facing towards +Z)
      ========================================================================= */}
      {/* Counter Main Body (Solid Extruded Marble Shell with thickness) */}
      <mesh geometry={counterGeom} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial
          map={marbleTexture}
          roughness={0.25}
          metalness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Recessed Brass Base Kickplate */}
      <mesh geometry={baseGeom} rotation={[-Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#785e2f" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Luxury Polished Countertop Ledge */}
      <mesh
        geometry={topLedgeGeom}
        position={[0, 1.15, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Under-Counter Golden LED Cove Lighting Accent */}
      {[-0.8, -0.4, 0, 0.4, 0.8].map((angleRatio, idx) => {
        const rad = Math.PI * 1.5 + angleRatio * 0.9;
        const lx = 2.48 * Math.cos(rad);
        const lz = -2.48 * Math.sin(rad);
        return (
          <mesh key={`cove-light-${idx}`} position={[lx, 1.13, lz]}>
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial
              color="#ffea9f"
              emissive="#ffea9f"
              emissiveIntensity={1.2}
            />
          </mesh>
        );
      })}

      {/* Vertical Brass Fluted Accents on Outer Facade */}
      {[-0.9, -0.65, -0.4, -0.15, 0.15, 0.4, 0.65, 0.9].map((angleRatio, idx) => {
        const rad = Math.PI * 1.5 + angleRatio * 0.95;
        const fx = 2.52 * Math.cos(rad);
        const fz = -2.52 * Math.sin(rad);
        return (
          <mesh
            key={`slat-${idx}`}
            position={[fx, 0.62, fz]}
            rotation={[0, -rad + Math.PI / 2, 0]}
          >
            <boxGeometry args={[0.03, 1.0, 0.02]} />
            <meshStandardMaterial color="#ca8a04" metalness={0.9} roughness={0.2} />
          </mesh>
        );
      })}

      {/* =========================================================================
          2. SOLID EXECUTIVE BACK CREDENZA & WORKSPACE (Staff Facing towards -Z)
      ========================================================================= */}
      {/* Solid Back Wall Enclosure (Completely closes the rear along Z = 0) */}
      <mesh position={[0, 0.43, -0.06]}>
        <boxGeometry args={[4.3, 0.86, 0.14]} />
        <meshStandardMaterial color="#1a1512" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Gold Trim Line along Back Credenza */}
      <mesh position={[0, 0.85, -0.01]}>
        <boxGeometry args={[4.34, 0.025, 0.04]} />
        <meshStandardMaterial color="#d4af37" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.1, -0.01]}>
        <boxGeometry args={[4.34, 0.03, 0.04]} />
        <meshStandardMaterial color="#785e2f" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Left Executive Drawer Bank (3 Drawers with brass handles) */}
      <group position={[-1.3, 0.38, 0.45]}>
        <mesh>
          <boxGeometry args={[0.8, 0.76, 0.75]} />
          <meshStandardMaterial color="#221c17" roughness={0.5} />
        </mesh>
        {[0.18, 0, -0.18].map((dy, i) => (
          <group key={`drawer-l-${i}`} position={[0, dy, -0.38]}>
            <mesh>
              <boxGeometry args={[0.72, 0.15, 0.02]} />
              <meshStandardMaterial color="#2d241e" roughness={0.4} />
            </mesh>
            <mesh position={[0, 0, -0.02]}>
              <boxGeometry args={[0.16, 0.02, 0.02]} />
              <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Right Executive Drawer Bank (3 Drawers with brass handles) */}
      <group position={[1.3, 0.38, 0.45]}>
        <mesh>
          <boxGeometry args={[0.8, 0.76, 0.75]} />
          <meshStandardMaterial color="#221c17" roughness={0.5} />
        </mesh>
        {[0.18, 0, -0.18].map((dy, i) => (
          <group key={`drawer-r-${i}`} position={[0, dy, -0.38]}>
            <mesh>
              <boxGeometry args={[0.72, 0.15, 0.02]} />
              <meshStandardMaterial color="#2d241e" roughness={0.4} />
            </mesh>
            <mesh position={[0, 0, -0.02]}>
              <boxGeometry args={[0.16, 0.02, 0.02]} />
              <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Solid Interior Work Desk Surface (Ergonomic height y = 0.77m) */}
      <mesh position={[0, 0.77, 0.6]}>
        <boxGeometry args={[4.28, 0.06, 1.25]} />
        <meshStandardMaterial color="#1a1512" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Executive Stitched Leather Blotter Pad */}
      <mesh position={[0, 0.805, 0.62]}>
        <boxGeometry args={[1.5, 0.015, 0.65]} />
        <meshStandardMaterial color="#0b0f19" roughness={0.7} />
      </mesh>
      {/* Gold Trim Borders on Blotter Pad */}
      <mesh position={[-0.74, 0.815, 0.62]}>
        <boxGeometry args={[0.02, 0.01, 0.65]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.74, 0.815, 0.62]}>
        <boxGeometry args={[0.02, 0.01, 0.65]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Solid Sub-floor Base Plate (Zero floating floor gaps) */}
      <mesh position={[0, 0.02, 0.6]}>
        <boxGeometry args={[4.2, 0.04, 1.2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.8} />
      </mesh>

      {/* =========================================================================
          3. AUTHENTIC CONCIERGE TERMINAL WORKSTATION (Interactable)
      ========================================================================= */}
      <group
        position={[0, 0.81, 0.7]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract('TERM-LOBBY-RECEPTION');
        }}
      >
        {/* Heavy Metal Articulated Desk Stand */}
        <mesh position={[0, 0.01, 0.12]}>
          <boxGeometry args={[0.3, 0.02, 0.22]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.18, 0.15]} rotation={[-0.15, 0, 0]}>
          <boxGeometry args={[0.06, 0.35, 0.04]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Widescreen Monitor Chassis (facing -Z towards casino floor) */}
        <group position={[0, 0.36, 0.12]} rotation={[-0.1, Math.PI, 0]}>
          {/* Outer Beveled Monitor Frame */}
          <mesh>
            <boxGeometry args={[0.88, 0.52, 0.04]} />
            <meshStandardMaterial
              color={isHovered ? '#1e293b' : '#0f172a'}
              emissive={isHovered ? '#00f0ff' : '#000000'}
              emissiveIntensity={isHovered ? 0.3 : 0}
              metalness={0.8}
              roughness={0.3}
            />
          </mesh>

          {/* Glowing Active Display Glass Screen */}
          <mesh position={[0, 0, -0.023]}>
            <planeGeometry args={[0.82, 0.46]} />
            <meshStandardMaterial
              color="#071322"
              emissive={isHovered ? '#00f0ff' : '#0284c7'}
              emissiveIntensity={isHovered ? 0.95 : 0.55}
              roughness={0.1}
            />
          </mesh>

          {/* Crisp Cyber Terminal Screen Content */}
          <Text
            position={[0, 0.15, -0.026]}
            fontSize={0.038}
            color="#fef08a"
            anchorX="center"
            anchorY="middle"
          >
            ONYX HORIZON // GUEST CONCIERGE
          </Text>
          <Text
            position={[0, 0.08, -0.026]}
            fontSize={0.032}
            color="#38bdf8"
            anchorX="center"
            anchorY="middle"
          >
            CONCIERGE OS v11.4 [NODE-03]
          </Text>
          <Text
            position={[0, 0.01, -0.026]}
            fontSize={0.026}
            color="#4ade80"
            anchorX="center"
            anchorY="middle"
          >
            VLAN-40 • DHCP LEASES ACTIVE
          </Text>
          <Text
            position={[0, -0.08, -0.026]}
            fontSize={0.036}
            color={isHovered ? '#ffffff' : '#94a3b8'}
            anchorX="center"
            anchorY="middle"
          >
            {isHovered ? '[ PRESS E TO INSPECT LOGS ]' : '[ CLICK OR PRESS E ]'}
          </Text>
          <Text
            position={[0, -0.16, -0.026]}
            fontSize={0.022}
            color="#64748b"
            anchorX="center"
            anchorY="middle"
          >
            IP: 192.168.10.24 | SECURITY TIER-1
          </Text>

          {/* Guest Facing Back Plate (Facing +Z with Onyx Horizon Crest) */}
          <mesh position={[0, 0, 0.022]}>
            <planeGeometry args={[0.84, 0.48]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
          </mesh>
          <Text
            position={[0, 0, 0.025]}
            fontSize={0.05}
            color="#d4af37"
            anchorX="center"
            anchorY="middle"
          >
            ONYX
          </Text>
        </group>

        {/* Backlit Mechanical Keyboard */}
        <mesh position={[0, 0.01, -0.18]}>
          <boxGeometry args={[0.48, 0.018, 0.16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.02, -0.18]}>
          <planeGeometry args={[0.44, 0.13]} />
          <meshStandardMaterial
            color="#1e293b"
            emissive="#00f0ff"
            emissiveIntensity={0.25}
          />
        </mesh>

        {/* Ergonomic Optical Mouse */}
        <mesh position={[0.34, 0.015, -0.18]}>
          <boxGeometry args={[0.07, 0.025, 0.11]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} />
        </mesh>
      </group>

      {/* =========================================================================
          4. DESKTOP ACCESSOIRES & LIGHTING (Realism Details)
      ========================================================================= */}
      {/* Classic Polished Brass Concierge Bell */}
      <group position={[-0.85, 0.81, 0.55]}>
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.065, 0.075, 0.02, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.035, 0]}>
          <sphereGeometry args={[0.045, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#fef08a" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.02, 8]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* Brass Executive Desk Banker's Lamp with Warm Localized Glow */}
      <group position={[1.1, 0.81, 0.65]}>
        <mesh position={[0, 0.01, 0]}>
          <cylinderGeometry args={[0.07, 0.08, 0.02, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.18, 0]}>
          <cylinderGeometry args={[0.012, 0.012, 0.35, 12]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Lamp Shade in Luxury British Racing Green */}
        <mesh position={[0, 0.34, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 0.22, 16, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#064e3b" roughness={0.3} metalness={0.2} />
        </mesh>
      </group>

      {/* Guest Check-in VIP Tablet on Front Counter (Interactable from front too) */}
      <group
        position={[0, 1.25, 2.32]}
        rotation={[0.3, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract('TERM-LOBBY-RECEPTION');
        }}
      >
        <mesh>
          <boxGeometry args={[0.38, 0.26, 0.02]} />
          <meshStandardMaterial
            color="#0f172a"
            emissive={isHovered ? '#00f0ff' : '#0284c7'}
            emissiveIntensity={isHovered ? 0.8 : 0.4}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
        <Text
          position={[0, 0.04, 0.015]}
          fontSize={0.025}
          color="#fef08a"
          anchorX="center"
          anchorY="middle"
        >
          VIP CONCIERGE
        </Text>
        <Text
          position={[0, -0.03, 0.015]}
          fontSize={0.02}
          color="#38bdf8"
          anchorX="center"
          anchorY="middle"
        >
          [E] ACCESS LOGS
        </Text>
      </group>
    </group>
  );
};
