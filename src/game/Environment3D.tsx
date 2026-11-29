import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import {
  createCasinoCarpetTexture,
  createMarbleTexture,
  createServerRackTexture,
} from './textures';
import {
  GamingTable,
  SlotMachine,
  CasinoChandelier,
  CasinoBar,
} from './CasinoObjects';
import { LuxuryAquarium } from './Aquarium';
import { ReceptionDesk } from './ReceptionDesk';
import {
  IndustrialFluorescentLight,
  StaffLockerBank,
  StaffBreakStation,
  StaffVendingMachine,
  ElectricalSubPanel,
  EmergencySafetyStation,
  IndustrialDeskChair,
  TacticalHoloMapDisplay,
  SOCIncidentWhiteboard,
  SecServerRackUnit,
} from './FacilityObjects';
import {
  PowerRTU3D,
  EntranceKeypad3D,
  CasinoEntranceDecor,
} from './ExteriorObjects';
import { SurveillanceWall } from './SurveillanceWall';
import { StaffEntranceDoor3D, StaffKeypad3D } from './StaffDoorKeypad3D';
import { SOCMasterConsole } from './SOCMasterConsole';
import { BlacksiteCore3D } from './BlacksiteCore3D';

interface Environment3DProps {
  doors: {
    exterior: boolean;
    service: boolean;
    soc: boolean;
    vault: boolean;
  };
  onInteract: (objectId: string) => void;
  hoveredObject: string | null;
}

export const Environment3D: React.FC<Environment3DProps> = React.memo(({
  doors,
  onInteract,
  hoveredObject,
}) => {
  const fanRef = useRef<THREE.Group>(null);
  const extDoorLeftRef = useRef<THREE.Mesh>(null);
  const extDoorRightRef = useRef<THREE.Mesh>(null);
  const socDoorRef = useRef<THREE.Mesh>(null);
  const vaultDoorRef = useRef<THREE.Mesh>(null);

  // Cached Procedural Textures
  const carpetTexture = useMemo(() => createCasinoCarpetTexture(), []);
  const marbleTexture = useMemo(() => createMarbleTexture(), []);
  const serverRackTexture = useMemo(() => createServerRackTexture(), []);

  // Uploaded Real Casino Facade Image Texture
  const facadeTexture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    const tex = loader.load('/casino_facade.png');
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  // Frame animations
  useFrame((_, delta) => {
    if (fanRef.current) {
      fanRef.current.rotation.z += delta * 4;
    }

    if (extDoorLeftRef.current && extDoorRightRef.current) {
      const targetOffset = doors.exterior ? -1.3 : 0;
      extDoorLeftRef.current.position.x = THREE.MathUtils.lerp(
        extDoorLeftRef.current.position.x,
        -0.75 + targetOffset,
        delta * 3
      );
      extDoorRightRef.current.position.x = THREE.MathUtils.lerp(
        extDoorRightRef.current.position.x,
        0.75 - targetOffset,
        delta * 3
      );
    }

    if (socDoorRef.current) {
      const targetZ = doors.soc ? 1.6 : 0;
      socDoorRef.current.position.z = THREE.MathUtils.lerp(
        socDoorRef.current.position.z,
        targetZ,
        delta * 3
      );
      socDoorRef.current.position.x = 0;
    }

    if (vaultDoorRef.current) {
      const targetY = doors.vault ? 4.0 : 1.5;
      vaultDoorRef.current.position.y = THREE.MathUtils.lerp(
        vaultDoorRef.current.position.y,
        targetY,
        delta * 2
      );
    }
  });

  return (
    <group>
      {/* =========================================================================
          HIGH-PERFORMANCE BRIGHT CASINO LIGHTING (ZERO LAG, BUTTER SMOOTH)
      ========================================================================= */}
      {/* Radiant Global Ambient Light */}
      <ambientLight intensity={1.9} color="#ffffff" />

      {/* Exterior Warm Sun/Moon Light */}
      <directionalLight position={[6, 18, 14]} intensity={1.6} color="#ffffff" />

      {/* 5 High-Efficiency Area Point Lights (1 per major zone, Zero GPU stall) */}
      {/* 1. Exterior Courtyard Entrance */}
      <pointLight position={[0, 5.0, 8.0]} intensity={3.2} distance={20} color="#fef08a" />

      {/* 2. Casino Main Floor Chandelier Center */}
      <CasinoChandelier position={[-3.5, 4.0, 1.2]} />
      <CasinoChandelier position={[3.5, 4.0, 1.2]} />
      <CasinoChandelier position={[0, 4.0, -2.5]} />
      <pointLight position={[0, 3.4, 0.0]} intensity={3.4} distance={20} color="#ffea9f" />

      {/* 3. Staff Service Corridor & SCADA Station */}
      <pointLight position={[5.5, 3.6, -12.0]} intensity={3.2} distance={18} color="#fef9c3" />

      {/* 4. SOC Security Command Center Grid */}
      <pointLight position={[-5.5, 3.6, -12.0]} intensity={3.2} distance={18} color="#38bdf8" />

      {/* 5. Server Vault Quantum Core Dais */}
      <pointLight position={[0, 4.0, -25.0]} intensity={3.8} distance={22} color="#00f0ff" />

      {/* =========================================================================
          AREA A: EXTERIOR COURTYARD (z = 6 to 18) — GRAND AUTHENTIC FACADE
      ========================================================================= */}
      {/* Wet Asphalt Pavement */}
      <mesh position={[0, 0, 12]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[26, 12]} />
        <meshStandardMaterial color="#1a202c" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Elevated Concrete Sidewalk Entryway */}
      <mesh position={[0, 0.1, 7.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 3]} />
        <meshStandardMaterial color="#64748b" roughness={0.6} />
      </mesh>

      {/* Casino Facade Granite Back Wall */}
      <mesh position={[0, 4.5, 6.0]}>
        <boxGeometry args={[26, 9.0, 0.4]} />
        <meshStandardMaterial color="#1a1412" roughness={0.7} />
      </mesh>

      {/* AUTHENTIC CASINO FACADE FEATURING THE USER'S UPLOADED IMAGE */}
      <group position={[0, 4.8, 6.22]}>
        {/* Main Photo Facade Plane */}
        <mesh>
          <planeGeometry args={[16.0, 8.2]} />
          <meshStandardMaterial
            map={facadeTexture}
            emissive="#ffffff"
            emissiveMap={facadeTexture}
            emissiveIntensity={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* 3D Glowing Neon Concentric Arch Trim (Matching Image) */}
        <mesh position={[0, 2.1, 0.05]}>
          <torusGeometry args={[3.2, 0.09, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.5} />
        </mesh>
        <mesh position={[0, 2.1, 0.05]}>
          <torusGeometry args={[2.5, 0.07, 12, 32, Math.PI]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.5} />
        </mesh>

        {/* Twin Flaming Torch Lantern Columns flanking the arch */}
        <mesh position={[-3.6, 2.2, 0.1]}>
          <cylinderGeometry args={[0.22, 0.22, 2.8, 12]} />
          <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={1.8} />
        </mesh>
        <mesh position={[3.6, 2.2, 0.1]}>
          <cylinderGeometry args={[0.22, 0.22, 2.8, 12]} />
          <meshStandardMaterial color="#f97316" emissive="#f97316" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* Exterior Golden Framed Glass Front Doors */}
      <group position={[0, 0, 6]}>
        <mesh ref={extDoorLeftRef} position={[-0.75, 1.5, 0]}>
          <boxGeometry args={[1.4, 3, 0.1]} />
          <meshStandardMaterial
            color="#38bdf8"
            transparent
            opacity={0.55}
            roughness={0.1}
            metalness={0.3}
          />
        </mesh>
        <mesh ref={extDoorRightRef} position={[0.75, 1.5, 0]}>
          <boxGeometry args={[1.4, 3, 0.1]} />
          <meshStandardMaterial
            color="#38bdf8"
            transparent
            opacity={0.55}
            roughness={0.1}
            metalness={0.3}
          />
        </mesh>
      </group>

      {/* =========================================================================
          REALISTIC CASINO ENTRANCE: VIP RED CARPET, BRASS STANCHIONS & MARBLE COLUMNS
      ========================================================================= */}
      <CasinoEntranceDecor />

      {/* Exterior Entrance Decorated Digital Keypad with Tactile 3D Buttons */}
      <EntranceKeypad3D
        position={[1.8, 1.4, 6.25]}
        isUnlocked={doors.exterior}
        isHovered={hoveredObject === 'DOOR-EXT-KEYPAD'}
        onInteract={() => onInteract('DOOR-EXT-KEYPAD')}
      />

      {/* Exterior 3D Industrial Power RTU [ELEC-AUX-01] with Screen & Diagnostics */}
      <PowerRTU3D
        position={[-3.5, 0, 7.5]}
        isHovered={hoveredObject === 'TERM-EXT-JUNCTION'}
        onInteract={() => onInteract('TERM-EXT-JUNCTION')}
      />

      {/* Luxury Heavy Stone Planter Urns with Tropical Palms & Uplighting */}
      {[-5.5, 5.5].map((px, i) => (
        <group key={`planter-${i}`} position={[px, 0, 8.5]}>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.75, 0.55, 0.9, 16]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.92, 0]}>
            <cylinderGeometry args={[0.78, 0.78, 0.08, 16]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
          </mesh>
          <mesh position={[0, 1.85, 0]}>
            <cylinderGeometry args={[0.12, 0.16, 1.9, 10]} />
            <meshStandardMaterial color="#78350f" roughness={0.85} />
          </mesh>
          <mesh position={[0, 2.85, 0]}>
            <sphereGeometry args={[1.05, 12, 12]} />
            <meshStandardMaterial color="#15803d" roughness={0.7} />
          </mesh>
          {/* Ground Foliage Uplight */}
          <pointLight position={[0, 1.1, 0.5]} intensity={1.8} distance={4} color="#86efac" />
        </group>
      ))}

      {/* =========================================================================
          AREA B: CASINO LOBBY (z = -6 to 6) — OPULENT HIGH-LIMIT SALON
      ========================================================================= */}
      {/* Opulent Repeating Casino Patterned Carpet Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[22, 12]} />
        <meshStandardMaterial map={carpetTexture} roughness={0.75} />
      </mesh>

      {/* Coffered Luxury Ceiling */}
      <mesh position={[0, 4.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[22, 12]} />
        <meshStandardMaterial color="#2d1712" roughness={0.7} />
      </mesh>

      {/* =========================================================================
          ARCHITECTURAL CORNICE MOULDINGS & DUAL-ZONE PERIMETER COVE LIGHTING (TOP OF WALLS)
      ========================================================================= */}
      {/* 1. Neoclassical Mahogany Frieze & Gold Trim Cornice along All 4 Wall Tops */}
      <group position={[0, 4.14, 0]}>
        {/* North Wall Cornice (z = -5.9) */}
        <mesh position={[0, 0, -5.88]}>
          <boxGeometry args={[22, 0.16, 0.3]} />
          <meshStandardMaterial color="#1a0f0a" roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.06, -5.74]}>
          <boxGeometry args={[22, 0.04, 0.06]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* South Wall Cornice (z = +5.9) */}
        <mesh position={[0, 0, 5.88]}>
          <boxGeometry args={[22, 0.16, 0.3]} />
          <meshStandardMaterial color="#1a0f0a" roughness={0.4} />
        </mesh>
        <mesh position={[0, -0.06, 5.74]}>
          <boxGeometry args={[22, 0.04, 0.06]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* West Wall Cornice (x = -10.9) */}
        <mesh position={[-10.88, 0, 0]}>
          <boxGeometry args={[0.3, 0.16, 12]} />
          <meshStandardMaterial color="#1a0f0a" roughness={0.4} />
        </mesh>
        <mesh position={[-10.74, -0.06, 0]}>
          <boxGeometry args={[0.06, 0.04, 12]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* East Wall Cornice (x = +10.9) */}
        <mesh position={[10.88, 0, 0]}>
          <boxGeometry args={[0.3, 0.16, 12]} />
          <meshStandardMaterial color="#1a0f0a" roughness={0.4} />
        </mesh>
        <mesh position={[10.74, -0.06, 0]}>
          <boxGeometry args={[0.06, 0.04, 12]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 2. Layer 1: High-Intensity Warm Amber Gold Cove Channel (Ceiling Wash) */}
      <mesh position={[0, 4.16, -5.82]}>
        <boxGeometry args={[21.8, 0.08, 0.14]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={2.6} />
      </mesh>
      <mesh position={[0, 4.16, 5.82]}>
        <boxGeometry args={[21.8, 0.08, 0.14]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={2.6} />
      </mesh>
      <mesh position={[-10.82, 4.16, 0]}>
        <boxGeometry args={[0.14, 0.08, 11.8]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={2.6} />
      </mesh>
      <mesh position={[10.82, 4.16, 0]}>
        <boxGeometry args={[0.14, 0.08, 11.8]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={2.6} />
      </mesh>

      {/* 3. Layer 2: Radiant Neon Magenta / Violet Wall-Wash Strip (Matches Uploaded Photo) */}
      <mesh position={[0, 4.02, -5.85]}>
        <boxGeometry args={[21.8, 0.06, 0.08]} />
        <meshStandardMaterial color="#d946ef" emissive="#d946ef" emissiveIntensity={2.2} />
      </mesh>
      <mesh position={[0, 4.02, 5.85]}>
        <boxGeometry args={[21.8, 0.06, 0.08]} />
        <meshStandardMaterial color="#d946ef" emissive="#d946ef" emissiveIntensity={2.2} />
      </mesh>
      <mesh position={[-10.85, 4.02, 0]}>
        <boxGeometry args={[0.08, 0.06, 11.8]} />
        <meshStandardMaterial color="#d946ef" emissive="#d946ef" emissiveIntensity={2.4} />
      </mesh>
      <mesh position={[10.85, 4.02, 0]}>
        <boxGeometry args={[0.08, 0.06, 11.8]} />
        <meshStandardMaterial color="#d946ef" emissive="#d946ef" emissiveIntensity={2.2} />
      </mesh>

      {/* 4. Warm Recessed Ceiling Downlights directly over the Teller / Slot Aisle */}
      {[-3.2, -1.2, 0.8, 2.8].map((downZ, idx) => (
        <group key={`downlight-${idx}`} position={[-9.8, 4.18, downZ]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.02, 16]} />
            <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, -0.01, 0]}>
            <sphereGeometry args={[0.06, 12, 8]} />
            <meshStandardMaterial color="#fef08a" emissive="#fef08a" emissiveIntensity={2.0} />
          </mesh>
          <pointLight color="#fde047" intensity={0.8} distance={6} />
        </group>
      ))}

      {/* Casino Side Walls with Neoclassical Paneling & Glowing Sconces */}
      <group position={[-11, 2.1, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh position={[0, 0.6, 0]}>
          <planeGeometry args={[12, 3]} />
          <meshStandardMaterial color="#3b111e" roughness={0.6} />
        </mesh>
        <mesh position={[0, -1.3, 0.05]}>
          <boxGeometry args={[12, 1.6, 0.1]} />
          <meshStandardMaterial color="#2d120a" roughness={0.3} />
        </mesh>

        {/* Neoclassical Golden Wall Sconces behind Teller Machines */}
        {[-4.0, -1.5, 1.5, 4.0].map((wx, sIdx) => (
          <group key={`sconce-w-${sIdx}`} position={[wx, 0.6, 0.15]}>
            <mesh>
              <boxGeometry args={[0.15, 0.35, 0.04]} />
              <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.08, 0.08]}>
              <cylinderGeometry args={[0.07, 0.05, 0.16, 12]} />
              <meshStandardMaterial
                color="#fef08a"
                emissive="#fef08a"
                emissiveIntensity={1.8}
                transparent
                opacity={0.85}
              />
            </mesh>
          </group>
        ))}
      </group>

      <group position={[11, 2.1, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 0.6, 0]}>
          <planeGeometry args={[12, 3]} />
          <meshStandardMaterial color="#3b111e" roughness={0.6} />
        </mesh>
        <mesh position={[0, -1.3, 0.05]}>
          <boxGeometry args={[12, 1.6, 0.1]} />
          <meshStandardMaterial color="#2d120a" roughness={0.3} />
        </mesh>

        {/* East Wall Sconces */}
        {[-3.5, 0, 3.5].map((ex, sIdx) => (
          <group key={`sconce-e-${sIdx}`} position={[ex, 0.6, 0.15]}>
            <mesh>
              <boxGeometry args={[0.15, 0.35, 0.04]} />
              <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.08, 0.08]}>
              <cylinderGeometry args={[0.07, 0.05, 0.16, 12]} />
              <meshStandardMaterial
                color="#fef08a"
                emissive="#fef08a"
                emissiveIntensity={1.8}
                transparent
                opacity={0.85}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Classical Marble Pillars with Gold Trim */}
      {[-5, 5].map((colX) =>
        [-3, 3].map((colZ, idx) => (
          <group key={`col-${colX}-${idx}`} position={[colX, 0, colZ]}>
            <mesh position={[0, 2.1, 0]}>
              <cylinderGeometry args={[0.35, 0.35, 4.2, 16]} />
              <meshStandardMaterial map={marbleTexture} roughness={0.2} metalness={0.4} />
            </mesh>
            <mesh position={[0, 0.2, 0]}>
              <boxGeometry args={[0.9, 0.4, 0.9]} />
              <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 4.0, 0]}>
              <boxGeometry args={[0.9, 0.4, 0.9]} />
              <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        ))
      )}

      {/* CASINO GAMING TABLE 1: Blackjack Table */}
      <GamingTable position={[-3.5, 0, 1.2]} rotation={[0, 0, 0]} type="blackjack" />

      {/* CASINO GAMING TABLE 2: Roulette Table */}
      <GamingTable position={[-3.5, 0, -2.5]} rotation={[0, Math.PI / 2, 0]} type="roulette" />

      {/* CASINO GAMING TABLE 3: High-Roller VIP Blackjack Table */}
      <GamingTable position={[0, 0, -3.2]} rotation={[0, Math.PI, 0]} type="blackjack" />

      {/* BANK OF 6 INTERACTIVE FLOOR TELLER / SLOT MACHINES (COMMERCIAL HONEYPOT DECOYS) */}
      <group position={[-9.8, 0, 0]}>
        <SlotMachine
          id="TERM-TELLER-01"
          position={[0, 0, -3.5]}
          rotation={[0, Math.PI / 2, 0]}
          theme="NEON DREAMS"
          jackpot="$1,500,000.00"
          glowColor="#d946ef"
          onInteract={onInteract}
          hoveredObject={hoveredObject}
        />
        <SlotMachine
          id="TERM-TELLER-02"
          position={[0, 0, -2.2]}
          rotation={[0, Math.PI / 2, 0]}
          theme="GOLDEN DRAGON"
          jackpot="$888,888.00"
          glowColor="#f59e0b"
          onInteract={onInteract}
          hoveredObject={hoveredObject}
        />
        <SlotMachine
          id="TERM-TELLER-03"
          position={[0, 0, -0.9]}
          rotation={[0, Math.PI / 2, 0]}
          theme="SAPPHIRE VEGAS"
          jackpot="$250,000.00"
          glowColor="#38bdf8"
          onInteract={onInteract}
          hoveredObject={hoveredObject}
        />
        <SlotMachine
          id="TERM-TELLER-04"
          position={[0, 0, 0.4]}
          rotation={[0, Math.PI / 2, 0]}
          theme="ROYAL AMETHYST"
          jackpot="$500,000.00"
          glowColor="#a855f7"
          onInteract={onInteract}
          hoveredObject={hoveredObject}
        />
        <SlotMachine
          id="TERM-TELLER-05"
          position={[0, 0, 1.7]}
          rotation={[0, Math.PI / 2, 0]}
          theme="FLAMING CHERRY"
          jackpot="$100,000.00"
          glowColor="#f43f5e"
          onInteract={onInteract}
          hoveredObject={hoveredObject}
        />
        <SlotMachine
          id="TERM-TELLER-06"
          position={[0, 0, 3.0]}
          rotation={[0, Math.PI / 2, 0]}
          theme="EMERALD OASIS"
          jackpot="$750,000.00"
          glowColor="#10b981"
          onInteract={onInteract}
          hoveredObject={hoveredObject}
        />
      </group>

      {/* CASINO VIP COCKTAIL BAR & LOUNGE (Right Back Corner) */}
      <CasinoBar position={[7.5, 0, -3.2]} />

      {/* Grand Luxury Reception Desk Counter & Concierge Workstation (Solid Architecture) */}
      <ReceptionDesk
        position={[0, 0, 2.2]}
        onInteract={onInteract}
        hoveredObject={hoveredObject}
      />

      {/* NATURAL LUXURY BIOSPHERE AQUARIUM (WITH 20 REALISTIC STREAMLINED FISHES) */}
      <LuxuryAquarium
        position={[7.8, 1.5, 2.2]}
        onInteract={onInteract}
        hoveredObject={hoveredObject}
      />

      {/* Wall separating Lobby from Restricted Service & SOC */}
      <mesh position={[0, 2.1, -6]}>
        <boxGeometry args={[22, 4.2, 0.4]} />
        <meshStandardMaterial color="#2d120a" roughness={0.4} />
      </mesh>

      {/* Staff Only Restricted Service Corridor 3D Blast Door & 3D Tactile Keypad */}
      <StaffEntranceDoor3D position={[4, 0, -6]} isOpen={doors.service} />
      <StaffKeypad3D
        position={[2.9, 1.4, -5.8]}
        isUnlocked={doors.service}
        isHovered={hoveredObject === 'DOOR-LOBBY-KEYPAD'}
        onInteract={() => onInteract('DOOR-LOBBY-KEYPAD')}
      />

      {/* =========================================================================
          AREA C: RESTRICTED SERVICE CORRIDOR (z = -18 to -6, x = 0 to 11)
      ========================================================================= */}
      <mesh position={[5.5, 0, -12]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11, 12]} />
        <meshStandardMaterial color="#334155" roughness={0.8} />
      </mesh>
      <mesh position={[5.5, 4.2, -12]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11, 12]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      <mesh position={[5.5, 0.01, -12]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.4, 11]} />
        <meshStandardMaterial color="#eab308" roughness={0.4} />
      </mesh>

      {/* Overhead High-Output Industrial Fluorescent Fixtures (Bright Warm Ceiling Flood) */}
      <IndustrialFluorescentLight position={[3.5, 4.05, -9]} />
      <IndustrialFluorescentLight position={[7.5, 4.05, -9]} />
      <IndustrialFluorescentLight position={[3.5, 4.05, -15]} />
      <IndustrialFluorescentLight position={[7.5, 4.05, -15]} />

      {/* Overhead Galvanized Cable Tray & Industrial High-Voltage / Network Line Runs */}
      <group position={[5.5, 4.05, -12]}>
        <mesh>
          <boxGeometry args={[0.55, 0.08, 11.2]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.3} />
        </mesh>
        {/* Bundled cables inside tray */}
        <mesh position={[-0.14, 0.04, 0]}>
          <boxGeometry args={[0.06, 0.04, 11.2]} />
          <meshStandardMaterial color="#0284c7" />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.06, 0.04, 11.2]} />
          <meshStandardMaterial color="#ea580c" />
        </mesh>
        <mesh position={[0.14, 0.04, 0]}>
          <boxGeometry args={[0.06, 0.04, 11.2]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
      </group>

      {/* Staff Break & Refreshments Station (South Wall) */}
      <StaffBreakStation position={[7.0, 0, -6.6]} rotation={[0, 0, 0]} />
      <StaffVendingMachine position={[9.4, 0, -6.6]} rotation={[0, 0, 0]} />

      {/* Staff Engineering Lockers Bank (East Wall) */}
      <StaffLockerBank position={[10.5, 0, -8.8]} rotation={[0, -Math.PI / 2, 0]} />

      {/* High-Voltage Sub-Grid Electrical Panel (East Wall) */}
      <ElectricalSubPanel position={[10.8, 0, -11.5]} rotation={[0, -Math.PI / 2, 0]} />

      {/* Emergency First Aid & Fire Safety Station (North Wall) */}
      <EmergencySafetyStation position={[5.5, 0, -17.8]} rotation={[0, 0, 0]} />

      {/* Rotating HVAC Industrial Ventilation Fan */}
      <group position={[8.5, 3.2, -10]}>
        <mesh>
          <cylinderGeometry args={[0.8, 0.8, 0.45, 14]} />
          <meshStandardMaterial color="#475569" metalness={0.7} />
        </mesh>
        <group ref={fanRef}>
          {[0, 1, 2, 3].map((b) => (
            <mesh key={`fan-blade-${b}`} rotation={[0, 0, (b * Math.PI) / 2]}>
              <boxGeometry args={[0.65, 0.15, 0.02]} />
              <meshStandardMaterial color="#94a3b8" />
            </mesh>
          ))}
        </group>
      </group>

      {/* Facilities Industrial SCADA Workbench with Terminal */}
      <group position={[9.2, 0, -14]}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[1.4, 1.0, 2.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.6} />
        </mesh>
        <group
          position={[-0.1, 1.15, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onInteract('TERM-SERVICE-WORKBENCH');
          }}
        >
          <mesh>
            <boxGeometry args={[0.6, 0.4, 0.05]} />
            <meshStandardMaterial
              color="#090d16"
              emissive={hoveredObject === 'TERM-SERVICE-WORKBENCH' ? '#00f0ff' : '#f59e0b'}
              emissiveIntensity={hoveredObject === 'TERM-SERVICE-WORKBENCH' ? 1.0 : 0.5}
            />
          </mesh>
          <Text position={[0, 0.05, 0.04]} fontSize={0.06} color="#fbbf24" anchorX="center" anchorY="middle">
            SCADA-ENG-02
          </Text>
          <Text position={[0, -0.06, 0.04]} fontSize={0.038} color="#94a3b8" anchorX="center" anchorY="middle">
            MODBUS/MQTT GATEWAY
          </Text>
        </group>

        {/* Amber Facility Beacon above SCADA bench */}
        <mesh position={[0, 2.65, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.16, 12]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={1.8} />
        </mesh>
      </group>

      {/* Industrial Rolling Office Chair at SCADA Workbench */}
      <IndustrialDeskChair position={[8.0, 0, -14]} rotation={[0, Math.PI / 2, 0]} />

      {/* 3-Tier Mechanic Diagnostic Tool Cart */}
      <group position={[9.2, 0, -16.2]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.65, 0.9, 0.9]} />
          <meshStandardMaterial color="#dc2626" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.92, 0]}>
          <boxGeometry args={[0.68, 0.04, 0.94]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 1.05, 0]}>
          <boxGeometry args={[0.35, 0.22, 0.4]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[-0.18, 1.05, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <planeGeometry args={[0.35, 0.18]} />
          <meshBasicMaterial color="#22c55e" />
        </mesh>
      </group>

      {/* Partition Wall between Service Corridor and SOC (with Walkable Doorway) */}
      <group position={[0, 0, -12]}>
        {/* South Wall Segment (from local z = -1.1 to +6, length 7.1m) */}
        <mesh position={[0, 2.1, 2.45]}>
          <boxGeometry args={[0.4, 4.2, 7.1]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* North Wall Segment along x = 0 (from local z = -2.9 to -4.8, length 1.9m, world z = -14.9 to -16.8) */}
        <mesh position={[0, 2.1, -3.85]}>
          <boxGeometry args={[0.4, 4.2, 1.9]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* Eastward Corner Seal Segment (spanning x = 0 to 1.3 at local z = -4.8 / world z = -16.8) */}
        <mesh position={[0.65, 2.1, -4.8]}>
          <boxGeometry args={[1.5, 4.2, 0.4]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* North Vault Flank Segment along x = 1.3 (from local z = -4.8 to -6.0, length 1.4m, world z = -16.8 to -18.0) */}
        <mesh position={[1.3, 2.1, -5.4]}>
          <boxGeometry args={[0.4, 4.2, 1.4]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* Lintel Header above SOC Doorway (local z = -2, y = 3.6, height 1.2m, length 1.8m) */}
        <mesh position={[0, 3.6, -2]}>
          <boxGeometry args={[0.4, 1.2, 1.8]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* SOC Doorway Portal & Sliding Blast Door at local z = -2 (world z = -14) */}
        <group position={[0, 0, -2]}>
          {/* North Door Jamb */}
          <mesh position={[0, 1.5, -0.9]}>
            <boxGeometry args={[0.5, 3.0, 0.15]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} />
          </mesh>
          {/* South Door Jamb */}
          <mesh position={[0, 1.5, 0.9]}>
            <boxGeometry args={[0.5, 3.0, 0.15]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} />
          </mesh>
          {/* Door Header Trim */}
          <mesh position={[0, 3.05, 0]}>
            <boxGeometry args={[0.5, 0.15, 1.95]} />
            <meshStandardMaterial color="#1e293b" metalness={0.7} />
          </mesh>

          {/* Sliding Armored Door Panel (Slides along Z into pocket when unlocked) */}
          <mesh ref={socDoorRef} position={[0, 1.5, 0]}>
            <boxGeometry args={[0.16, 2.9, 1.65]} />
            <meshStandardMaterial
              color={doors.soc ? '#059669' : '#475569'}
              metalness={0.9}
              roughness={0.2}
              emissive={doors.soc ? '#10b981' : '#ef4444'}
              emissiveIntensity={0.2}
            />
          </mesh>

          {/* Door Status Signage */}
          <Text
            position={[0.26, 2.65, 0]}
            rotation={[0, Math.PI / 2, 0]}
            fontSize={0.08}
            color={doors.soc ? '#10b981' : '#ef4444'}
            anchorX="center"
            anchorY="middle"
          >
            {doors.soc ? 'AIRLOCK OPEN' : 'SOC SECURITY AIRLOCK'}
          </Text>
        </group>
      </group>

      {/* =========================================================================
          AREA D: SECURITY OPERATIONS CENTER (SOC) (z = -18 to -6, x = -11 to 0)
      ========================================================================= */}
      <mesh position={[-5.5, 0, -12]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11, 12]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[-5.5, 4.2, -12]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11, 12]} />
        <meshStandardMaterial color="#080c14" />
      </mesh>

      {/* 3D Realistic Multi-Screen CCTV Surveillance Command Wall */}
      <SurveillanceWall onInteract={onInteract} hoveredObject={hoveredObject} />

      {/* SOC High-Tech Recessed Cyber Ceiling Lights */}
      {[-8.0, -3.5].map((x, xi) =>
        [-14.5, -9.5].map((z, zi) => (
          <group key={`soc-light-${xi}-${zi}`} position={[x, 4.15, z]}>
            <mesh position={[0, 0.04, 0]}>
              <boxGeometry args={[1.4, 0.08, 1.4]} />
              <meshStandardMaterial color="#0f172a" metalness={0.8} />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <planeGeometry args={[1.2, 1.2]} />
              <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
            </mesh>
          </group>
        ))
      )}

      {/* Advanced Security Operations Server Racks (Flanking Surveillance Wall) */}
      <SecServerRackUnit position={[-10.0, 0, -17.2]} rotation={[0, 0, 0]} />
      <SecServerRackUnit position={[-1.8, 0, -17.2]} rotation={[0, 0, 0]} />

      {/* Tactical Facility Blueprint Map Display (West Wall) */}
      <TacticalHoloMapDisplay position={[-10.92, 2.2, -13.5]} rotation={[0, Math.PI / 2, 0]} />

      {/* Security Operations Duty & Incident Whiteboard (West Wall) */}
      <SOCIncidentWhiteboard position={[-10.92, 2.2, -9.5]} rotation={[0, Math.PI / 2, 0]} />

      {/* Dual Ergonomic Command Chairs at SOC Master Console */}
      <IndustrialDeskChair position={[-6.2, 0, -12.9]} rotation={[0, 0, 0]} />
      <IndustrialDeskChair position={[-4.8, 0, -12.9]} rotation={[0, 0, 0]} />

      {/* 3D SOC Security Master Command Console */}
      <SOCMasterConsole
        position={[-5.5, 0, -14]}
        isHovered={hoveredObject === 'TERM-SOC-CONSOLE'}
        onInteract={() => onInteract('TERM-SOC-CONSOLE')}
      />

      {/* Heavy Blast Airlock to Server Vault (with Walkable Central Portal) */}
      <group position={[0, 0, -18]}>
        {/* West Wall sealing SOC rear left (from x = -1.3 to -11, width 9.7m, center x = -6.15) */}
        <mesh position={[-6.15, 2.1, 0]}>
          <boxGeometry args={[9.7, 4.2, 0.4]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* East Wall sealing Service Corridor rear right (from x = 1.3 to 11, width 9.7m, center x = 6.15) */}
        <mesh position={[6.15, 2.1, 0]}>
          <boxGeometry args={[9.7, 4.2, 0.4]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>

        {/* Left Portal Frame Pillar */}
        <mesh position={[-1.3, 2.1, 0]}>
          <boxGeometry args={[0.5, 4.2, 0.7]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>

        {/* Right Portal Frame Pillar */}
        <mesh position={[1.3, 2.1, 0]}>
          <boxGeometry args={[0.5, 4.2, 0.7]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>

        {/* Top Airlock Lintel / Arch above door (y = 3.6 to 4.2, height 1.2m, width 2.1m) */}
        <mesh position={[0, 3.6, 0]}>
          <boxGeometry args={[2.1, 1.2, 0.7]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>

        {/* Vertical Blast Door Panel (Lifts up to y = 4.0 when unlocked) */}
        <mesh ref={vaultDoorRef} position={[0, 1.5, 0]}>
          <boxGeometry args={[2.0, 3.0, 0.3]} />
          <meshStandardMaterial
            color={doors.vault ? '#059669' : '#1e293b'}
            metalness={0.9}
            roughness={0.2}
            emissive={doors.vault ? '#10b981' : '#ef4444'}
            emissiveIntensity={0.3}
          />
        </mesh>

        <Text position={[0, 3.4, 0.4]} fontSize={0.12} color={doors.vault ? '#10b981' : '#ef4444'} anchorX="center" anchorY="middle">
          {doors.vault ? 'VAULT AIRLOCK OPEN' : 'VAULT 01 — AIR-GAPPED ARCHIVE'}
        </Text>
      </group>

      {/* =========================================================================
          AREA E: THE SERVER VAULT (z = -30 to -18, x = -7 to 7)
      ========================================================================= */}
      <mesh position={[0, 0, -24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 12]} />
        <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.02, -24]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.6, 11]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>
      <mesh position={[0, 4.5, -24]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[14, 12]} />
        <meshStandardMaterial color="#030712" />
      </mesh>

      {/* Server Cabinets */}
      {[-5, 5].map((xSide) =>
        [-28, -26, -24, -22, -20].map((zRack, idx) => (
          <group key={`rack-${xSide}-${idx}`} position={[xSide, 1.8, zRack]}>
            <mesh>
              <boxGeometry args={[1.4, 3.6, 1.0]} />
              <meshStandardMaterial color="#0b1324" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[xSide > 0 ? -0.71 : 0.71, 0, 0]} rotation={[0, xSide > 0 ? -Math.PI / 2 : Math.PI / 2, 0]}>
              <planeGeometry args={[0.95, 3.4]} />
              <meshStandardMaterial map={serverRackTexture} roughness={0.3} />
            </mesh>
          </group>
        ))
      )}

      {/* Central Pedestal: Core Mainframe Terminal & Quantum Containment */}
      <group position={[0, 0, -25]}>
        {/* Overhead Quantum Core Halo Canopy */}
        <group position={[0, 4.3, 0]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.65, 0.07, 16, 48]} />
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={2.5} />
          </mesh>
          {/* Suspension cables */}
          {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((angle, ai) => (
            <mesh key={`halo-cable-${ai}`} position={[Math.cos(angle) * 1.6, 0.15, Math.sin(angle) * 1.6]}>
              <cylinderGeometry args={[0.012, 0.012, 0.35, 8]} />
              <meshStandardMaterial color="#38bdf8" metalness={0.9} />
            </mesh>
          ))}
        </group>

        {/* Cryogenic Coolant Floor Conduit Feeds */}
        <mesh position={[-2.6, 0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.065, 0.065, 3.2, 16]} />
          <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[2.6, 0.06, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.065, 0.065, 3.2, 16]} />
          <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* 3D Blacksite Quantum Core Mainframe & Terminal Station */}
        <BlacksiteCore3D
          position={[0, 0, 0]}
          isUnlocked={doors.vault}
          isHovered={hoveredObject === 'TERM-VAULT-MAINFRAME'}
          onInteract={() => onInteract('TERM-VAULT-MAINFRAME')}
        />
      </group>
    </group>
  );
});
