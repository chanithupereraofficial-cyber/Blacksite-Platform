import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

// -----------------------------------------------------------------------------
// REAL FISH SHAPE GENERATOR (TRUE FISH SILHOUETTE — NOT SPHERES/BALLS)
// -----------------------------------------------------------------------------
function createFishBodyGeometry(species: 'clownfish' | 'blueTang' | 'yellowTang' | 'angel'): THREE.BufferGeometry {
  const shape = new THREE.Shape();

  if (species === 'yellowTang' || species === 'blueTang') {
    // Disc-shaped marine fish (Tang / Surgeonfish)
    shape.moveTo(0.09, 0); // Pointed snout / mouth
    shape.quadraticCurveTo(0.05, 0.06, 0.01, 0.08); // Forehead
    shape.quadraticCurveTo(-0.04, 0.09, -0.06, 0.03); // Dorsal curve
    shape.lineTo(-0.08, 0.012); // Tail peduncle top
    shape.lineTo(-0.08, -0.012); // Tail peduncle bottom
    shape.quadraticCurveTo(-0.04, -0.08, 0.01, -0.07); // Belly
    shape.quadraticCurveTo(0.06, -0.05, 0.09, 0); // Jaw to snout
  } else {
    // Streamlined torpedo shape (Clownfish / Angelfish)
    shape.moveTo(0.08, 0); // Pointed snout
    shape.quadraticCurveTo(0.04, 0.045, -0.01, 0.05); // Top forehead & dorsal
    shape.quadraticCurveTo(-0.05, 0.04, -0.07, 0.012); // Tail peduncle
    shape.lineTo(-0.07, -0.012);
    shape.quadraticCurveTo(-0.04, -0.04, 0.01, -0.045); // Belly
    shape.quadraticCurveTo(0.05, -0.035, 0.08, 0); // Chin
  }

  const extrudeSettings = {
    depth: 0.022,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.008,
    bevelThickness: 0.008,
  };

  const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geo.center();
  return geo;
}

// Forked tail fin geometry
function createTailFinGeometry(): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.01);
  shape.lineTo(-0.045, 0.04);
  shape.lineTo(-0.035, 0);
  shape.lineTo(-0.045, -0.04);
  shape.lineTo(0, -0.01);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.004,
    bevelEnabled: false,
  });
  geo.center();
  return geo;
}

// -----------------------------------------------------------------------------
// SCHOOL OF 20 REALISTIC REEF FISHES (PROPORTIONALLY SCALED FOR REFINED TANK)
// -----------------------------------------------------------------------------
interface FishData {
  species: 'clownfish' | 'blueTang' | 'yellowTang' | 'angel';
  bodyColor: string;
  finColor: string;
  tailColor: string;
  hasStripes: boolean;
  scale: number;
  radiusX: number;
  radiusZ: number;
  baseY: number;
  speed: number;
  phase: number;
}

const FISH_SCHOOL: FishData[] = [
  // 5 Clownfishes (Orange with White Bands)
  { species: 'clownfish', bodyColor: '#f97316', finColor: '#ea580c', tailColor: '#f97316', hasStripes: true, scale: 0.88, radiusX: 0.32, radiusZ: 1.15, baseY: -0.1, speed: 0.85, phase: 0 },
  { species: 'clownfish', bodyColor: '#f97316', finColor: '#ea580c', tailColor: '#f97316', hasStripes: true, scale: 0.75, radiusX: 0.28, radiusZ: 0.95, baseY: -0.25, speed: 0.92, phase: 1.5 },
  { species: 'clownfish', bodyColor: '#f97316', finColor: '#ea580c', tailColor: '#f97316', hasStripes: true, scale: 0.82, radiusX: 0.25, radiusZ: 0.80, baseY: -0.40, speed: 0.8, phase: 3.1 },
  { species: 'clownfish', bodyColor: '#f97316', finColor: '#ea580c', tailColor: '#f97316', hasStripes: true, scale: 0.92, radiusX: 0.35, radiusZ: 1.05, baseY: 0.05, speed: 0.88, phase: 4.6 },
  { species: 'clownfish', bodyColor: '#f97316', finColor: '#ea580c', tailColor: '#f97316', hasStripes: true, scale: 0.70, radiusX: 0.22, radiusZ: 0.70, baseY: -0.15, speed: 0.95, phase: 5.8 },

  // 5 Regal Blue Tangs (Royal Blue with Yellow Tail)
  { species: 'blueTang', bodyColor: '#1d4ed8', finColor: '#1e40af', tailColor: '#facc15', hasStripes: false, scale: 0.95, radiusX: 0.36, radiusZ: 1.25, baseY: 0.20, speed: 1.05, phase: 2.8 },
  { species: 'blueTang', bodyColor: '#1d4ed8', finColor: '#1e40af', tailColor: '#facc15', hasStripes: false, scale: 0.80, radiusX: 0.26, radiusZ: 0.90, baseY: 0.35, speed: 1.12, phase: 4.2 },
  { species: 'blueTang', bodyColor: '#1d4ed8', finColor: '#1e40af', tailColor: '#facc15', hasStripes: false, scale: 0.88, radiusX: 0.32, radiusZ: 1.20, baseY: 0.48, speed: 1.0, phase: 0.9 },
  { species: 'blueTang', bodyColor: '#1d4ed8', finColor: '#1e40af', tailColor: '#facc15', hasStripes: false, scale: 0.76, radiusX: 0.25, radiusZ: 0.82, baseY: 0.12, speed: 1.15, phase: 5.3 },
  { species: 'blueTang', bodyColor: '#1d4ed8', finColor: '#1e40af', tailColor: '#facc15', hasStripes: false, scale: 0.92, radiusX: 0.38, radiusZ: 1.18, baseY: 0.28, speed: 1.08, phase: 3.7 },

  // 5 Yellow Tangs (Pure Lemon Yellow Disc with Sail Fin)
  { species: 'yellowTang', bodyColor: '#eab308', finColor: '#ca8a04', tailColor: '#facc15', hasStripes: false, scale: 0.92, radiusX: 0.34, radiusZ: 1.10, baseY: 0.08, speed: 0.95, phase: 3.5 },
  { species: 'yellowTang', bodyColor: '#eab308', finColor: '#ca8a04', tailColor: '#facc15', hasStripes: false, scale: 0.78, radiusX: 0.30, radiusZ: 0.95, baseY: -0.12, speed: 0.9, phase: 1.8 },
  { species: 'yellowTang', bodyColor: '#eab308', finColor: '#ca8a04', tailColor: '#facc15', hasStripes: false, scale: 0.88, radiusX: 0.32, radiusZ: 1.15, baseY: 0.40, speed: 0.98, phase: 0.3 },
  { species: 'yellowTang', bodyColor: '#eab308', finColor: '#ca8a04', tailColor: '#facc15', hasStripes: false, scale: 0.72, radiusX: 0.24, radiusZ: 0.75, baseY: -0.28, speed: 1.02, phase: 4.9 },
  { species: 'yellowTang', bodyColor: '#eab308', finColor: '#ca8a04', tailColor: '#facc15', hasStripes: false, scale: 0.84, radiusX: 0.30, radiusZ: 1.00, baseY: 0.22, speed: 0.92, phase: 2.2 },

  // 5 Flame Angelfish / Moorish Idols (Red-Orange with Electric Blue Accent)
  { species: 'angel', bodyColor: '#dc2626', finColor: '#b91c1c', tailColor: '#38bdf8', hasStripes: true, scale: 0.85, radiusX: 0.30, radiusZ: 1.05, baseY: -0.38, speed: 0.9, phase: 5.1 },
  { species: 'angel', bodyColor: '#ea580c', finColor: '#c2410c', tailColor: '#0ea5e9', hasStripes: true, scale: 0.76, radiusX: 0.26, radiusZ: 0.88, baseY: -0.48, speed: 0.96, phase: 2.6 },
  { species: 'angel', bodyColor: '#dc2626', finColor: '#b91c1c', tailColor: '#38bdf8', hasStripes: true, scale: 0.90, radiusX: 0.32, radiusZ: 1.12, baseY: -0.20, speed: 0.88, phase: 0.7 },
  { species: 'angel', bodyColor: '#ea580c', finColor: '#c2410c', tailColor: '#0ea5e9', hasStripes: true, scale: 0.80, radiusX: 0.25, radiusZ: 0.80, baseY: -0.32, speed: 0.94, phase: 4.4 },
  { species: 'angel', bodyColor: '#dc2626', finColor: '#b91c1c', tailColor: '#38bdf8', hasStripes: true, scale: 0.86, radiusX: 0.30, radiusZ: 0.98, baseY: -0.42, speed: 0.91, phase: 1.2 },
];

// Individual Realistic Fish
const RealisticFish: React.FC<{ data: FishData }> = ({ data }) => {
  const groupRef = useRef<THREE.Group>(null);
  const tailRef = useRef<THREE.Group>(null);

  const bodyGeo = useMemo(() => createFishBodyGeometry(data.species), [data.species]);
  const tailGeo = useMemo(() => createTailFinGeometry(), []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime() * data.speed + data.phase;

    const x = Math.sin(t) * data.radiusX;
    const z = Math.cos(t) * data.radiusZ;
    const y = data.baseY + Math.sin(t * 1.5) * 0.08;

    groupRef.current.position.set(x, y, z);

    // Tangent heading
    const dx = Math.cos(t) * data.radiusX;
    const dz = -Math.sin(t) * data.radiusZ;
    const heading = Math.atan2(dx, dz);

    groupRef.current.rotation.y = heading;
    groupRef.current.rotation.z = Math.sin(t) * 0.08;

    // Tail swish
    if (tailRef.current) {
      tailRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * (data.speed * 8) + data.phase) * 0.45;
    }
  });

  return (
    <group ref={groupRef} scale={[data.scale, data.scale, data.scale]}>
      {/* Real Tapered Fish Body Mesh */}
      <mesh geometry={bodyGeo}>
        <meshStandardMaterial
          color={data.bodyColor}
          roughness={0.3}
          metalness={0.15}
        />
      </mesh>

      {/* Clownfish White Stripes */}
      {data.hasStripes && (
        <group>
          <mesh position={[0.02, 0, 0]}>
            <boxGeometry args={[0.014, 0.082, 0.028]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
          </mesh>
          <mesh position={[-0.03, 0, 0]}>
            <boxGeometry args={[0.012, 0.065, 0.026]} />
            <meshStandardMaterial color="#ffffff" roughness={0.4} />
          </mesh>
        </group>
      )}

      {/* Glossy Black Fish Eyes */}
      <mesh position={[0.062, 0.014, 0.014]}>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshStandardMaterial color="#000000" roughness={0.1} />
      </mesh>
      <mesh position={[0.062, 0.014, -0.014]}>
        <sphereGeometry args={[0.008, 8, 8]} />
        <meshStandardMaterial color="#000000" roughness={0.1} />
      </mesh>

      {/* Translucent Dorsal Top Fin */}
      <mesh position={[-0.01, 0.052, 0]}>
        <boxGeometry args={[0.06, 0.022, 0.003]} />
        <meshStandardMaterial color={data.finColor} transparent opacity={0.8} />
      </mesh>

      {/* Translucent Ventral Bottom Fin */}
      <mesh position={[-0.015, -0.048, 0]}>
        <boxGeometry args={[0.04, 0.018, 0.003]} />
        <meshStandardMaterial color={data.finColor} transparent opacity={0.8} />
      </mesh>

      {/* Pectoral Left and Right Fins */}
      <mesh position={[0.01, -0.01, 0.018]} rotation={[0, 0.35, 0.2]}>
        <boxGeometry args={[0.03, 0.018, 0.003]} />
        <meshStandardMaterial color={data.finColor} transparent opacity={0.8} />
      </mesh>
      <mesh position={[0.01, -0.01, -0.018]} rotation={[0, -0.35, -0.2]}>
        <boxGeometry args={[0.03, 0.018, 0.003]} />
        <meshStandardMaterial color={data.finColor} transparent opacity={0.8} />
      </mesh>

      {/* Articulated Swishing Caudal (Tail) Fin */}
      <group ref={tailRef} position={[-0.075, 0, 0]}>
        <mesh geometry={tailGeo} position={[-0.02, 0, 0]}>
          <meshStandardMaterial color={data.tailColor} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
};

// -----------------------------------------------------------------------------
// REFINED LUXURY RESORT AQUARIUM (PROPORTIONALLY SIZED & SLEEK)
// -----------------------------------------------------------------------------
interface LuxuryAquariumProps {
  position: [number, number, number];
  onInteract: (objectId: string) => void;
  hoveredObject: string | null;
}

export const LuxuryAquarium: React.FC<LuxuryAquariumProps> = ({
  position,
  onInteract,
  hoveredObject,
}) => {
  const bubblesRef = useRef<THREE.Points>(null);

  // Optimized bubble particles (30 count for high FPS)
  const bubbleParticles = useMemo(() => {
    const count = 30;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.15 + 0.35;
      pos[i * 3 + 1] = Math.random() * 1.6 - 0.8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.15 - 0.6;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (bubblesRef.current) {
      const posAttr = bubblesRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;
      for (let i = 1; i < arr.length; i += 3) {
        arr[i] += delta * 1.1;
        if (arr[i] > 0.85) {
          arr[i] = -0.8;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group position={position}>
      {/* Heavy Mahogany & Brass Trim Cabinet Base (Proportionally Scaled) */}
      <mesh position={[0, -1.05, 0]}>
        <boxGeometry args={[1.35, 0.35, 3.4]} />
        <meshStandardMaterial color="#1e0c06" roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.86, 0]}>
        <boxGeometry args={[1.40, 0.03, 3.45]} />
        <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Canopy Hood with Recessed Trim */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[1.35, 0.35, 3.4]} />
        <meshStandardMaterial color="#1e0c06" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.86, 0]}>
        <boxGeometry args={[1.40, 0.03, 3.45]} />
        <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* High-Performance Ultra-Clear Acrylic Tank Glass (3.2m x 1.9m x 1.2m) */}
      <mesh>
        <boxGeometry args={[1.2, 1.85, 3.2]} />
        <meshStandardMaterial
          color="#a5f3fc"
          transparent
          opacity={0.22}
          roughness={0.05}
          metalness={0.2}
        />
      </mesh>

      {/* Soft Aqua Water Volume */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.14, 1.78, 3.14]} />
        <meshStandardMaterial
          color="#0284c7"
          transparent
          opacity={0.09}
        />
      </mesh>

      {/* White Fine Coral Sand Bed */}
      <mesh position={[0, -0.85, 0]}>
        <boxGeometry args={[1.12, 0.10, 3.12]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.9} />
      </mesh>

      {/* Natural Low-Profile Live Rock Formations */}
      <group position={[0, -0.74, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.55, 0.16, 1.6]} />
          <meshStandardMaterial color="#334155" roughness={0.9} />
        </mesh>
        <mesh position={[0.08, 0.10, -0.4]}>
          <boxGeometry args={[0.32, 0.16, 0.55]} />
          <meshStandardMaterial color="#475569" roughness={0.85} />
        </mesh>
        <mesh position={[-0.08, 0.10, 0.45]}>
          <boxGeometry args={[0.32, 0.16, 0.6]} />
          <meshStandardMaterial color="#334155" roughness={0.9} />
        </mesh>

        {/* Small Living Corals */}
        <mesh position={[-0.08, 0.22, -0.3]}>
          <coneGeometry args={[0.08, 0.18, 6]} />
          <meshStandardMaterial color="#f43f5e" roughness={0.4} />
        </mesh>
        <mesh position={[0.10, 0.19, 0.38]}>
          <coneGeometry args={[0.09, 0.16, 6]} />
          <meshStandardMaterial color="#10b981" roughness={0.4} />
        </mesh>
      </group>

      {/* Aerator Ceramic Airstone at bottom corner */}
      <mesh position={[0.35, -0.85, -0.6]}>
        <cylinderGeometry args={[0.03, 0.03, 0.025, 12]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>

      {/* Stream of Rising Micro-Air Bubbles */}
      <points ref={bubblesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={30}
            array={bubbleParticles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.022} color="#e0f2fe" transparent opacity={0.8} />
      </points>

      {/* SCHOOL OF 20 REAL STREAMLINED FISHES (NO BALLS/SPHERES) */}
      {FISH_SCHOOL.map((fish, idx) => (
        <RealisticFish key={`real-fish-${idx}`} data={fish} />
      ))}

      {/* Aqua Lighting (Single optimized spotlight + fill) */}
      <pointLight position={[0, 0.6, 0]} intensity={2.0} distance={5} color="#38bdf8" />

      {/* Interactive Flush-Mounted Touchscreen Controller [HYDRA-AQUA IoT v2.4] */}
      <group
        position={[-0.62, 0.05, 0.6]}
        rotation={[0, -Math.PI / 2, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onInteract('TERM-LOBBY-AQUARIUM');
        }}
      >
        <mesh>
          <boxGeometry args={[0.55, 0.40, 0.06]} />
          <meshStandardMaterial
            color="#090d16"
            emissive={hoveredObject === 'TERM-LOBBY-AQUARIUM' ? '#00f0ff' : '#0369a1'}
            emissiveIntensity={hoveredObject === 'TERM-LOBBY-AQUARIUM' ? 1.0 : 0.6}
          />
        </mesh>
        <Text position={[0, 0.08, 0.035]} fontSize={0.05} color="#38bdf8" anchorX="center" anchorY="middle">
          HYDRA-AQUA IoT v2.4
        </Text>
        <Text position={[0, -0.01, 0.035]} fontSize={0.034} color="#fef08a" anchorX="center" anchorY="middle">
          TELEMETRY: 24.8°C | 34.2 PSU
        </Text>
        <Text position={[0, -0.09, 0.035]} fontSize={0.03} color="#94a3b8" anchorX="center" anchorY="middle">
          DIAGNOSTIC PORT: 192.168.40.15
        </Text>
      </group>
    </group>
  );
};
