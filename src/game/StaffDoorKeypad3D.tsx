import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

// =============================================================================
// 1. REINFORCED 3D INDUSTRIAL STAFF ENTRANCE BLAST DOOR
// =============================================================================
interface StaffEntranceDoor3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  isOpen: boolean;
}

export const StaffEntranceDoor3D: React.FC<StaffEntranceDoor3DProps> = ({
  position = [3.9, 0, -6],
  rotation = [0, 0, 0],
  isOpen,
}) => {
  const doorLeafRef = useRef<THREE.Group>(null);
  const leftPistonRef = useRef<THREE.Group>(null);
  const rightPistonRef = useRef<THREE.Group>(null);

  // Smooth hydraulic vertical slide animation
  useFrame((_, delta) => {
    if (doorLeafRef.current) {
      const targetY = isOpen ? 3.1 : 1.5;
      doorLeafRef.current.position.y = THREE.MathUtils.lerp(
        doorLeafRef.current.position.y,
        targetY,
        delta * 3.2
      );
    }
  });

  return (
    <group position={position} rotation={rotation}>
      {/* Heavy Structural Steel Outer Doorway Portal Frame */}
      <mesh position={[0, 1.65, 0]}>
        <boxGeometry args={[1.9, 3.3, 0.45]} />
        <meshStandardMaterial color="#0f172a" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Recessed Wall Casing Cavity */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1.54, 3.04, 0.48]} />
        <meshStandardMaterial color="#020617" roughness={0.9} />
      </mesh>

      {/* Heavy Steel Jamb Left Pillar */}
      <mesh position={[-0.8, 1.5, 0.05]}>
        <boxGeometry args={[0.16, 3.0, 0.42]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Heavy Steel Jamb Right Pillar */}
      <mesh position={[0.8, 1.5, 0.05]}>
        <boxGeometry args={[0.16, 3.0, 0.42]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Overhead Hydraulic Header Housing */}
      <mesh position={[0, 3.15, 0.06]}>
        <boxGeometry args={[1.86, 0.32, 0.44]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Hydraulic Actuator Piston Left */}
      <group ref={leftPistonRef} position={[-0.45, 3.05, 0.12]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.35, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.95} roughness={0.1} />
        </mesh>
        <mesh position={[0, -0.16, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.25, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={1.0} roughness={0.05} />
        </mesh>
      </group>

      {/* Hydraulic Actuator Piston Right */}
      <group ref={rightPistonRef} position={[0.45, 3.05, 0.12]}>
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.035, 0.035, 0.35, 16]} />
          <meshStandardMaterial color="#334155" metalness={0.95} roughness={0.1} />
        </mesh>
        <mesh position={[0, -0.16, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.25, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={1.0} roughness={0.05} />
        </mesh>
      </group>

      {/* Electromagnetic Maglock Assembly Header */}
      <group position={[0, 2.92, 0.14]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.5, 0.08, 0.1]} />
          <meshStandardMaterial color="#090d16" metalness={0.9} />
        </mesh>
        {/* Status LED on Maglock */}
        <mesh position={[0.2, 0, 0.052]}>
          <sphereGeometry args={[0.012, 12, 12]} />
          <meshBasicMaterial color={isOpen ? '#22c55e' : '#ef4444'} />
        </mesh>
      </group>

      {/* Upper Caution Hazard Striping Bar */}
      <group position={[0, 2.76, 0.15]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.48, 0.14, 0.04]} />
          <meshStandardMaterial color="#eab308" roughness={0.4} />
        </mesh>
        {/* Black diagonal warning slashes */}
        {[-0.55, -0.35, -0.15, 0.05, 0.25, 0.45].map((slashX, idx) => (
          <mesh key={`slash-${idx}`} position={[slashX, 0, 0.022]} rotation={[0, 0, 0.6]}>
            <planeGeometry args={[0.07, 0.16]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
        ))}
      </group>

      {/* Architectural Overhead Signage Plaque */}
      <group position={[0, 3.42, 0.24]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.7, 0.22, 0.05]} />
          <meshStandardMaterial color="#090d16" metalness={0.9} />
        </mesh>
        <mesh position={[0, 0, 0.028]}>
          <planeGeometry args={[1.65, 0.18]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>
        <Text
          position={[0, 0.02, 0.035]}
          fontSize={0.072}
          color="#facc15"
          anchorX="center"
          anchorY="middle"
        >
          RESTRICTED SERVICE ACCESS
        </Text>
        <Text
          position={[0, -0.045, 0.035]}
          fontSize={0.038}
          color="#94a3b8"
          anchorX="center"
          anchorY="middle"
        >
          AUTHORIZED PERSONNEL ONLY • SCADA INTERLOCK LEVEL 2
        </Text>
      </group>

      {/* --------------------------------------------------------------------- */}
      {/* SLIDING 3D HEAVY REINFORCED BLAST DOOR LEAF                           */}
      {/* --------------------------------------------------------------------- */}
      <group ref={doorLeafRef} position={[0, 1.5, 0]}>
        {/* Main Armored Door Panel */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.48, 2.96, 0.14]} />
          <meshStandardMaterial
            color={isOpen ? '#14532d' : '#1e293b'}
            metalness={0.88}
            roughness={0.22}
          />
        </mesh>

        {/* Outer Heavy Beveled Border Trim */}
        <mesh position={[0, 0, 0.075]}>
          <boxGeometry args={[1.44, 2.92, 0.02]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Lower Heavy Impact Kick-Plate */}
        <mesh position={[0, -1.05, 0.09]}>
          <boxGeometry args={[1.36, 0.65, 0.03]} />
          <meshStandardMaterial color="#475569" metalness={0.95} roughness={0.2} />
        </mesh>

        {/* Bottom Hazard Warning Stripes */}
        <group position={[0, -0.65, 0.1]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1.36, 0.12, 0.02]} />
            <meshStandardMaterial color="#eab308" />
          </mesh>
          {[-0.5, -0.3, -0.1, 0.1, 0.3, 0.5].map((sx, idx) => (
            <mesh key={`bot-slash-${idx}`} position={[sx, 0, 0.012]} rotation={[0, 0, 0.6]}>
              <planeGeometry args={[0.06, 0.14]} />
              <meshBasicMaterial color="#0f172a" />
            </mesh>
          ))}
        </group>

        {/* Armored Reinforced Security Glass Viewport Window */}
        <group position={[0, 0.45, 0.075]}>
          {/* Beveled Steel Viewport Frame */}
          <mesh position={[0, 0, 0.015]}>
            <boxGeometry args={[0.38, 0.72, 0.04]} />
            <meshStandardMaterial color="#090d16" metalness={0.95} />
          </mesh>
          {/* Glass Pane with Amber/Cyan Interior Glow */}
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[0.3, 0.64]} />
            <meshStandardMaterial
              color="#0284c7"
              roughness={0.2}
              transparent
              opacity={0.4}
              metalness={0.7}
            />
          </mesh>
          {/* Internal Security Cross Wire Grille */}
          <mesh position={[0, 0, 0.025]}>
            <cylinderGeometry args={[0.004, 0.004, 0.62, 8]} />
            <meshStandardMaterial color="#475569" metalness={1.0} />
          </mesh>
          <mesh position={[0, 0, 0.025]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.004, 0.004, 0.28, 8]} />
            <meshStandardMaterial color="#475569" metalness={1.0} />
          </mesh>
        </group>

        {/* Heavy Industrial Recessed Push-Bar Handle */}
        <group position={[-0.48, -0.05, 0.11]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.08, 0.7, 0.04]} />
            <meshStandardMaterial color="#090d16" metalness={0.9} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <cylinderGeometry args={[0.018, 0.018, 0.62, 16]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.98} roughness={0.1} />
          </mesh>
        </group>

        {/* Warning Badge Plate on Door */}
        <group position={[0.26, -0.05, 0.09]}>
          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[0.42, 0.28]} />
            <meshBasicMaterial color="#ea580c" />
          </mesh>
          <mesh position={[0, 0, 0.005]}>
            <planeGeometry args={[0.4, 0.25]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
          <Text
            position={[0, 0.05, 0.01]}
            fontSize={0.038}
            color="#ef4444"
            anchorX="center"
            anchorY="middle"
          >
            WARNING
          </Text>
          <Text
            position={[0, -0.03, 0.01]}
            fontSize={0.022}
            color="#f8fafc"
            anchorX="center"
            anchorY="middle"
          >
            {'KEYPAD / SCADA BYPASS\nREQUIRED TO RELEASE'}
          </Text>
        </group>

        {/* Reverse Side Structural Bracing Ribs (for viewing from corridor) */}
        <group position={[0, 0, -0.075]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[1.44, 2.92, 0.02]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} />
          </mesh>
          {[-0.8, 0, 0.8].map((ribY, idx) => (
            <mesh key={`rev-rib-${idx}`} position={[0, ribY, -0.015]}>
              <boxGeometry args={[1.34, 0.08, 0.03]} />
              <meshStandardMaterial color="#334155" metalness={0.9} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
};


// =============================================================================
// 2. INDUSTRIAL 3D TACTILE PUSH-BUTTON STAFF KEYPAD (DOOR-LOBBY-KEYPAD)
// =============================================================================
interface StaffKeypad3DProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  isUnlocked: boolean;
  isHovered: boolean;
  onInteract: () => void;
}

export const StaffKeypad3D: React.FC<StaffKeypad3DProps> = ({
  position = [2.9, 1.4, -5.85],
  rotation = [0, 0, 0],
  isUnlocked,
  isHovered,
  onInteract,
}) => {
  // 12 Industrial tactile keypad buttons: 1-9, *, 0, #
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
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation();
        onInteract();
      }}
    >
      {/* Industrial Galvanized Conduit Tube leading up from floor */}
      <mesh position={[0, -0.6, -0.02]}>
        <cylinderGeometry args={[0.016, 0.016, 0.8, 12]} />
        <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Heavy Steel Wall Mounting Bracket with Industrial Hex Bolts */}
      <mesh position={[0, 0, -0.035]}>
        <boxGeometry args={[0.38, 0.66, 0.04]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* 4 Hex Mounting Screws */}
      {[-0.16, 0.16].map((hx) =>
        [-0.3, 0.3].map((hy) => (
          <mesh key={`hex-${hx}-${hy}`} position={[hx, hy, -0.012]}>
            <cylinderGeometry args={[0.012, 0.012, 0.01, 6]} />
            <meshStandardMaterial color="#94a3b8" metalness={1.0} />
          </mesh>
        ))
      )}

      {/* Main Beveled Heavy Duty Console Housing (Tactical Steel with Yellow Hazard Trim) */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.34, 0.6, 0.06]} />
        <meshStandardMaterial
          color="#0b111c"
          metalness={0.85}
          roughness={0.2}
          emissive={isUnlocked ? '#10b981' : isHovered ? '#00f0ff' : '#0284c7'}
          emissiveIntensity={isHovered ? 0.7 : isUnlocked ? 0.45 : 0.15}
        />
      </mesh>

      {/* Yellow/Black Diagonal Hazard Strip on Keypad Bezel */}
      <group position={[0, 0.28, 0.032]}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[0.3, 0.035]} />
          <meshBasicMaterial color="#eab308" />
        </mesh>
        {[-0.1, -0.04, 0.02, 0.08].map((sx, idx) => (
          <mesh key={`kp-hz-${idx}`} position={[sx, 0, 0.002]} rotation={[0, 0, 0.6]}>
            <planeGeometry args={[0.02, 0.045]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
        ))}
      </group>

      {/* High-Resolution Backlit Industrial LCD / OLED Screen */}
      <group position={[0, 0.175, 0.032]}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[0.28, 0.14]} />
          <meshBasicMaterial color={isUnlocked ? '#022c22' : '#051329'} />
        </mesh>
        <mesh position={[0, 0, 0.002]}>
          <planeGeometry args={[0.26, 0.12]} />
          <meshBasicMaterial color={isUnlocked ? '#064e3b' : '#030712'} />
        </mesh>

        {/* Terminal Header */}
        <Text
          position={[0, 0.038, 0.006]}
          fontSize={0.02}
          color={isUnlocked ? '#6ee7b7' : '#38bdf8'}
          anchorX="center"
          anchorY="middle"
        >
          {isUnlocked ? 'INTERLOCK DISENGAGED' : 'SCADA SERVICE KEYPAD'}
        </Text>

        {/* Terminal Prompt Status */}
        <Text
          position={[0, 0.012, 0.006]}
          fontSize={0.026}
          color={isUnlocked ? '#34d399' : '#facc15'}
          anchorX="center"
          anchorY="middle"
        >
          {isUnlocked ? 'ACCESS GRANTED' : 'ENTER PASSCODE'}
        </Text>

        {/* 8 PIN Dash Indicators (matching SVC-7749 format) */}
        <group position={[0, -0.025, 0.006]}>
          {[-0.08, -0.06, -0.04, -0.02, 0.0, 0.02, 0.04, 0.06, 0.08].map((slotX, idx) => (
            <mesh key={`slot-${idx}`} position={[slotX, 0, 0]}>
              <planeGeometry args={[0.012, 0.004]} />
              <meshBasicMaterial color={isUnlocked ? '#10b981' : '#00f0ff'} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Dual Industrial LED Status Diodes */}
      <group position={[0, 0.245, 0.032]}>
        {/* Red Maglock Active LED */}
        <mesh position={[-0.08, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.009, 0.009, 0.008, 12]} />
          <meshBasicMaterial color={isUnlocked ? '#334155' : '#ef4444'} />
        </mesh>
        {/* Green Access Allowed LED */}
        <mesh position={[0.08, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.009, 0.009, 0.008, 12]} />
          <meshBasicMaterial color={isUnlocked ? '#22c55e' : '#334155'} />
        </mesh>
      </group>

      {/* 3D TACTILE PUSH-BUTTON ARRAY (1-9, *, 0, #) */}
      <group position={[0, -0.05, 0.028]}>
        {keys.map((btn) => {
          const startX = -0.075;
          const startY = 0.075;
          const stepX = 0.075;
          const stepY = 0.052;
          const bx = startX + btn.col * stepX;
          const by = startY - btn.row * stepY;

          return (
            <group key={btn.label} position={[bx, by, 0]}>
              {/* Button Beveled Metallic Base Ring */}
              <mesh position={[0, 0, 0.002]}>
                <boxGeometry args={[0.058, 0.042, 0.008]} />
                <meshStandardMaterial color="#1e293b" metalness={0.95} roughness={0.15} />
              </mesh>

              {/* Raised Tactile Push Button Cap */}
              <mesh position={[0, 0, 0.01]}>
                <boxGeometry args={[0.05, 0.034, 0.012]} />
                <meshStandardMaterial
                  color="#0f172a"
                  metalness={0.8}
                  roughness={0.3}
                  emissive={isHovered ? '#00f0ff' : '#0284c7'}
                  emissiveIntensity={isHovered ? 0.35 : 0.08}
                />
              </mesh>

              {/* Glowing Laser-Etched Key Legend */}
              <Text
                position={[0, 0, 0.018]}
                fontSize={0.025}
                color={isHovered ? '#00f0ff' : '#f8fafc'}
                anchorX="center"
                anchorY="middle"
              >
                {btn.label}
              </Text>
            </group>
          );
        })}
      </group>

      {/* RFID Smart-Badge Scanner Target Plate Below Keys */}
      <group position={[0, -0.24, 0.032]}>
        <mesh position={[0, 0, 0]}>
          <planeGeometry args={[0.26, 0.06]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>
        <Text
          position={[0, 0, 0.004]}
          fontSize={0.019}
          color="#64748b"
          anchorX="center"
          anchorY="middle"
        >
          ((( RFID NFC BADGE )))
        </Text>
      </group>

      {/* Interactive Ground Target Halo Ring */}
      <mesh position={[0, -1.39, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.45, 0.58, 32]} />
        <meshBasicMaterial
          color={isHovered ? '#00f0ff' : '#0ea5e9'}
          transparent
          opacity={isHovered ? 0.9 : 0.35}
        />
      </mesh>
    </group>
  );
};
