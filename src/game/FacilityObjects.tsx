import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import {
  createHazardStripeTexture,
  createTacticalMapTexture,
  createWhiteboardTexture,
  createVendingMachineTexture,
  createServerRackTexture,
} from './textures';

// -----------------------------------------------------------------------------
// 1. HIGH-OUTPUT INDUSTRIAL FLUORESCENT CEILING LIGHT (BRIGHT WARM ILLUMINATION)
// -----------------------------------------------------------------------------
interface IndustrialFluorescentLightProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const IndustrialFluorescentLight: React.FC<IndustrialFluorescentLightProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Heavy Galvanized Sheet Metal Fixture Casing */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[0.55, 0.12, 2.2]} />
        <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Fixture End Caps with Mounting Brackets */}
      <mesh position={[0, 0.15, -1.05]}>
        <cylinderGeometry args={[0.015, 0.015, 0.3, 8]} />
        <meshStandardMaterial color="#334155" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.15, 1.05]}>
        <cylinderGeometry args={[0.015, 0.015, 0.3, 8]} />
        <meshStandardMaterial color="#334155" metalness={0.8} />
      </mesh>

      {/* Twin High-Output Glowing Fluorescent Tubes */}
      <mesh position={[-0.14, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 2.0, 16]} />
        <meshBasicMaterial color="#fffef0" />
      </mesh>
      <mesh position={[0.14, 0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.032, 0.032, 2.0, 16]} />
        <meshBasicMaterial color="#fffef0" />
      </mesh>

      {/* Radiant Glow Shell */}
      <mesh position={[0, 0.01, 0]}>
        <boxGeometry args={[0.48, 0.06, 2.08]} />
        <meshStandardMaterial
          color="#fef08a"
          emissive="#fef9c3"
          emissiveIntensity={1.8}
          transparent
          opacity={0.85}
        />
      </mesh>
    </group>
  );
};

// -----------------------------------------------------------------------------
// 2. STAFF METALLIC LOCKERS BANK (EMPLOYEES 101 - 104)
// -----------------------------------------------------------------------------
interface StaffLockerBankProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const StaffLockerBank: React.FC<StaffLockerBankProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Outer Steel Cabinet Housing */}
      <mesh position={[0, 1.25, 0]}>
        <boxGeometry args={[2.2, 2.5, 0.65]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Base Plinth */}
      <mesh position={[0, 0.07, 0]}>
        <boxGeometry args={[2.24, 0.14, 0.68]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} />
      </mesh>

      {/* 4 Locker Doors with Louvers & Combination Locks */}
      {[-0.82, -0.27, 0.28, 0.83].map((x, i) => (
        <group key={`locker-door-${i}`} position={[x, 1.25, 0.33]}>
          <mesh>
            <boxGeometry args={[0.52, 2.34, 0.04]} />
            <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.35} />
          </mesh>

          {/* Ventilation Louver Slots (Top & Bottom) */}
          {[-0.85, -0.78, -0.71, 0.71, 0.78, 0.85].map((ly, lIdx) => (
            <mesh key={`louver-${lIdx}`} position={[0, ly, 0.022]}>
              <boxGeometry args={[0.34, 0.025, 0.01]} />
              <meshStandardMaterial color="#0f172a" />
            </mesh>
          ))}

          {/* Chrome Handle & Recessed Dial */}
          <mesh position={[0.18, 0, 0.035]}>
            <cylinderGeometry args={[0.015, 0.015, 0.2, 8]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0.18, 0.18, 0.03]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 0.02, 16]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} />
          </mesh>

          {/* Employee Badge ID Plate */}
          <mesh position={[0, 0.45, 0.024]}>
            <boxGeometry args={[0.26, 0.1, 0.005]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.2} />
          </mesh>
          <Text position={[0, 0.45, 0.03]} fontSize={0.045} color="#0f172a" anchorX="center" anchorY="middle">
            {`EMP #${101 + i}`}
          </Text>
        </group>
      ))}

      {/* Header Stencil Sign */}
      <Text position={[0, 2.55, 0.34]} fontSize={0.065} color="#cbd5e1" anchorX="center" anchorY="middle">
        FACILITIES ENGINEERING STAFF LOCKERS
      </Text>
    </group>
  );
};

// -----------------------------------------------------------------------------
// 3. STAFF BREAK STATION (COFFEE BAR, ESPRESSO MACHINE, MUGS, MINI-FRIDGE)
// -----------------------------------------------------------------------------
interface StaffBreakStationProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const StaffBreakStation: React.FC<StaffBreakStationProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Counter Cabinet */}
      <mesh position={[0, 0.48, 0]}>
        <boxGeometry args={[1.8, 0.96, 0.7]} />
        <meshStandardMaterial color="#1e293b" metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Stainless Steel Worktop */}
      <mesh position={[0, 0.98, 0]}>
        <boxGeometry args={[1.84, 0.06, 0.74]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Mini-Fridge under counter left */}
      <mesh position={[-0.45, 0.45, 0.04]}>
        <boxGeometry args={[0.65, 0.82, 0.62]} />
        <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.4} />
      </mesh>
      <mesh position={[-0.2, 0.65, 0.36]}>
        <cylinderGeometry args={[0.012, 0.012, 0.16, 8]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.9} />
      </mesh>

      {/* Commercial Espresso / Drip Coffee Maker on counter right */}
      <group position={[0.4, 1.25, 0.05]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.42, 0.48, 0.35]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Chrome Front Plate */}
        <mesh position={[0, 0, 0.18]}>
          <boxGeometry args={[0.38, 0.42, 0.02]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Dual Dispensing Spouts */}
        <mesh position={[-0.06, -0.12, 0.2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.06, 8]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
        <mesh position={[0.06, -0.12, 0.2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.06, 8]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
        {/* Power LED */}
        <mesh position={[0.12, 0.14, 0.19]}>
          <circleGeometry args={[0.012, 12]} />
          <meshBasicMaterial color="#22c55e" />
        </mesh>
      </group>

      {/* Ceramic Coffee Mugs on counter */}
      <group position={[-0.2, 1.05, 0.15]}>
        <mesh>
          <cylinderGeometry args={[0.045, 0.04, 0.09, 12]} />
          <meshStandardMaterial color="#0284c7" roughness={0.3} />
        </mesh>
      </group>
      <group position={[-0.05, 1.05, 0.05]}>
        <mesh>
          <cylinderGeometry args={[0.045, 0.04, 0.09, 12]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.3} />
        </mesh>
      </group>

      {/* Napkin Dispenser */}
      <mesh position={[-0.55, 1.07, -0.1]}>
        <boxGeometry args={[0.16, 0.14, 0.18]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.9} />
      </mesh>
    </group>
  );
};

// -----------------------------------------------------------------------------
// 4. STAFF REFRESHMENTS VENDING MACHINE (GLOWING FRONT)
// -----------------------------------------------------------------------------
interface StaffVendingMachineProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const StaffVendingMachine: React.FC<StaffVendingMachineProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  const vendingTex = useMemo(() => createVendingMachineTexture(), []);

  return (
    <group position={position} rotation={rotation}>
      {/* Heavy Steel Cabinet Body */}
      <mesh position={[0, 1.25, 0]}>
        <boxGeometry args={[1.2, 2.5, 0.85]} />
        <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* Glowing Front Display Panel */}
      <mesh position={[0, 1.25, 0.43]}>
        <planeGeometry args={[1.15, 2.4]} />
        <meshStandardMaterial
          map={vendingTex}
          emissive="#ffffff"
          emissiveMap={vendingTex}
          emissiveIntensity={0.65}
          roughness={0.2}
        />
      </mesh>

      {/* Header Backlit Logo Box */}
      <mesh position={[0, 2.38, 0.44]}>
        <boxGeometry args={[1.1, 0.18, 0.04]} />
        <meshStandardMaterial color="#1e3a8a" emissive="#3b82f6" emissiveIntensity={0.8} />
      </mesh>
      <Text position={[0, 2.38, 0.47]} fontSize={0.08} color="#ffffff" anchorX="center" anchorY="middle">
        REFRESHMENTS
      </Text>
    </group>
  );
};

// -----------------------------------------------------------------------------
// 5. INDUSTRIAL ELECTRICAL SUB-PANEL & HIGH-VOLTAGE CONDUIT
// -----------------------------------------------------------------------------
interface ElectricalSubPanelProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const ElectricalSubPanel: React.FC<ElectricalSubPanelProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  const hazardTex = useMemo(() => createHazardStripeTexture(), []);

  return (
    <group position={position} rotation={rotation}>
      {/* Heavy Steel Breaker Cabinet */}
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[1.1, 1.7, 0.28]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Cabinet Door Rim */}
      <mesh position={[0, 1.6, 0.15]}>
        <boxGeometry args={[1.02, 1.62, 0.03]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Hazard Warning Stripe Trim at Top and Bottom */}
      <mesh position={[0, 2.36, 0.165]}>
        <planeGeometry args={[1.0, 0.14]} />
        <meshStandardMaterial map={hazardTex} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.84, 0.165]}>
        <planeGeometry args={[1.0, 0.14]} />
        <meshStandardMaterial map={hazardTex} roughness={0.5} />
      </mesh>

      {/* Main High-Voltage Disconnect Lever */}
      <mesh position={[0.35, 1.6, 0.2]}>
        <boxGeometry args={[0.06, 0.22, 0.08]} />
        <meshStandardMaterial color="#ef4444" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Digital Voltage / Current LED Readout */}
      <mesh position={[-0.15, 1.95, 0.17]}>
        <boxGeometry args={[0.42, 0.16, 0.02]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <Text position={[-0.15, 1.95, 0.185]} fontSize={0.065} color="#22c55e" anchorX="center" anchorY="middle">
        480V 3Φ
      </Text>

      {/* Warning Placard */}
      <mesh position={[-0.15, 1.45, 0.17]}>
        <planeGeometry args={[0.5, 0.35]} />
        <meshStandardMaterial color="#facc15" />
      </mesh>
      <Text position={[-0.15, 1.55, 0.18]} fontSize={0.045} color="#0f172a" anchorX="center" anchorY="middle">
        DANGER: HIGH VOLTAGE
      </Text>
      <Text position={[-0.15, 1.42, 0.18]} fontSize={0.032} color="#1e293b" anchorX="center" anchorY="middle">
        FACILITIES SUB-GRID 02
      </Text>
      <Text position={[-0.15, 1.32, 0.18]} fontSize={0.028} color="#dc2626" anchorX="center" anchorY="middle">
        CIRCUIT INTERLOCK ACTIVE
      </Text>

      {/* Industrial Galvanized Conduit Pipes Running Up to Ceiling */}
      {[-0.35, -0.12, 0.12, 0.35].map((cx, i) => (
        <group key={`conduit-${i}`} position={[cx, 3.2, 0]}>
          <mesh>
            <cylinderGeometry args={[0.035, 0.035, 1.6, 12]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.7, 0.02]}>
            <cylinderGeometry args={[0.045, 0.045, 0.06, 12]} />
            <meshStandardMaterial color="#64748b" metalness={0.9} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

// -----------------------------------------------------------------------------
// 6. EMERGENCY SAFETY STATION (FIRE EXTINGUISHER, FIRST AID KIT, EYE WASH)
// -----------------------------------------------------------------------------
interface EmergencySafetyStationProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const EmergencySafetyStation: React.FC<EmergencySafetyStationProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* Wall Mounting Plate */}
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1.1, 1.4, 0.03]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* First Aid Metal Box (Left) */}
      <group position={[-0.28, 1.7, 0.1]}>
        <mesh>
          <boxGeometry args={[0.38, 0.45, 0.16]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.3} />
        </mesh>
        {/* Red Cross Symbol */}
        <mesh position={[0, 0, 0.085]}>
          <boxGeometry args={[0.07, 0.22, 0.005]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
        <mesh position={[0, 0, 0.085]}>
          <boxGeometry args={[0.22, 0.07, 0.005]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
      </group>

      {/* Industrial Fire Extinguisher (Right) */}
      <group position={[0.28, 1.35, 0.16]}>
        {/* Red Tank */}
        <mesh>
          <cylinderGeometry args={[0.085, 0.085, 0.55, 16]} />
          <meshStandardMaterial color="#dc2626" metalness={0.4} roughness={0.2} />
        </mesh>
        {/* Top Dome */}
        <mesh position={[0, 0.28, 0]}>
          <sphereGeometry args={[0.085, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#dc2626" />
        </mesh>
        {/* Brass Valve & Gauge */}
        <mesh position={[0, 0.38, 0]}>
          <boxGeometry args={[0.06, 0.08, 0.06]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} />
        </mesh>
        {/* Squeeze Handle */}
        <mesh position={[0.04, 0.42, 0]}>
          <boxGeometry args={[0.12, 0.02, 0.03]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        {/* Black Discharge Hose */}
        <mesh position={[-0.08, 0.18, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.45, 8]} />
          <meshStandardMaterial color="#020617" roughness={0.8} />
        </mesh>
      </group>

      {/* Station Signage */}
      <Text position={[0, 2.1, 0.03]} fontSize={0.06} color="#ef4444" anchorX="center" anchorY="middle">
        EMERGENCY FIRST AID & FIRE EQUIPMENT
      </Text>
    </group>
  );
};

// -----------------------------------------------------------------------------
// 7. ROLLING ERGONOMIC INDUSTRIAL WORKBENCH CHAIR
// -----------------------------------------------------------------------------
interface IndustrialDeskChairProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const IndustrialDeskChair: React.FC<IndustrialDeskChairProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  return (
    <group position={position} rotation={rotation}>
      {/* 5-Star Wheeled Base */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.34, 0.34, 0.04, 5]} />
        <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Chrome Hydraulic Piston */}
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.48, 12]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Contoured Padded Seat Cushion */}
      <mesh position={[0, 0.54, 0]}>
        <boxGeometry args={[0.55, 0.1, 0.52]} />
        <meshStandardMaterial color="#1e293b" roughness={0.7} />
      </mesh>

      {/* Ergonomic High Backrest */}
      <group position={[0, 0.88, -0.24]}>
        <mesh>
          <boxGeometry args={[0.5, 0.62, 0.06]} />
          <meshStandardMaterial color="#1e293b" roughness={0.7} />
        </mesh>
        {/* Spine support */}
        <mesh position={[0, -0.15, -0.05]}>
          <boxGeometry args={[0.1, 0.4, 0.04]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
      </group>

      {/* Padded Armrests */}
      <mesh position={[-0.28, 0.72, 0]}>
        <boxGeometry args={[0.08, 0.04, 0.32]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0.28, 0.72, 0]}>
        <boxGeometry args={[0.08, 0.04, 0.32]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
    </group>
  );
};

// -----------------------------------------------------------------------------
// 8. TACTICAL WALL MAP (SECURITY OPERATIONS BLUEPRINT MATRIX)
// -----------------------------------------------------------------------------
interface TacticalHoloMapDisplayProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const TacticalHoloMapDisplay: React.FC<TacticalHoloMapDisplayProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  const mapTex = useMemo(() => createTacticalMapTexture(), []);

  return (
    <group position={position} rotation={rotation}>
      {/* Heavy Beveled Display Frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.5, 1.8, 0.08]} />
        <meshStandardMaterial color="#080c14" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Illuminated Blueprint Screen */}
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[2.38, 1.68]} />
        <meshStandardMaterial
          map={mapTex}
          emissive="#00f0ff"
          emissiveMap={mapTex}
          emissiveIntensity={0.85}
          roughness={0.1}
        />
      </mesh>
    </group>
  );
};

// -----------------------------------------------------------------------------
// 9. SOC SHIFT INCIDENT WHITEBOARD
// -----------------------------------------------------------------------------
interface SOCIncidentWhiteboardProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const SOCIncidentWhiteboard: React.FC<SOCIncidentWhiteboardProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  const whiteboardTex = useMemo(() => createWhiteboardTexture(), []);

  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.1, 1.35, 0.05]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[2.02, 1.27]} />
        <meshStandardMaterial map={whiteboardTex} roughness={0.3} />
      </mesh>
    </group>
  );
};

// -----------------------------------------------------------------------------
// 10. ADVANCED SECURITY OPERATIONS SERVER RACK CABINET
// -----------------------------------------------------------------------------
interface SecServerRackUnitProps {
  position: [number, number, number];
  rotation?: [number, number, number];
}

export const SecServerRackUnit: React.FC<SecServerRackUnitProps> = ({
  position,
  rotation = [0, 0, 0],
}) => {
  const rackTex = useMemo(() => createServerRackTexture(), []);

  return (
    <group position={position} rotation={rotation}>
      {/* 42U Heavy Rack Frame */}
      <mesh position={[0, 1.3, 0]}>
        <boxGeometry args={[0.95, 2.6, 0.95]} />
        <meshStandardMaterial color="#080c14" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Front Server Blade Texture Surface */}
      <mesh position={[0, 1.3, 0.44]}>
        <planeGeometry args={[0.88, 2.45]} />
        <meshStandardMaterial
          map={rackTex}
          emissive="#38bdf8"
          emissiveMap={rackTex}
          emissiveIntensity={0.65}
          roughness={0.3}
        />
      </mesh>

      {/* Tinted Front Glass Door */}
      <mesh position={[0, 1.3, 0.49]}>
        <planeGeometry args={[0.9, 2.5]} />
        <meshStandardMaterial
          color="#0284c7"
          transparent
          opacity={0.25}
          roughness={0.1}
          metalness={0.5}
        />
      </mesh>

      {/* Top Exhaust Vent Fans */}
      <mesh position={[0, 2.61, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.03, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} />
      </mesh>
    </group>
  );
};
