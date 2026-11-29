import React, { useEffect, useRef, useCallback } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sound } from '../audio/soundEngine';
import { GameScreen } from '../types/game';

interface PlayerControllerProps {
  screen: GameScreen;
  doors: {
    exterior: boolean;
    service: boolean;
    soc: boolean;
    vault: boolean;
  };
  onInteract: (objectId: string) => void;
  setHoveredObject: (obj: string | null) => void;
  hoveredObject: string | null;
  isLockedUI: boolean;
  missionResetKey?: number;
}

// Positions of all interactable target objects in the world
const INTERACTABLES = [
  { id: 'TERM-EXT-JUNCTION', pos: new THREE.Vector3(-3.5, 1.2, 7.5), name: 'Inspect Auxiliary Power RTU [ELEC-AUX-01]' },
  { id: 'DOOR-EXT-KEYPAD', pos: new THREE.Vector3(1.8, 1.4, 6.2), name: 'Enter Exterior Keypad PIN' },
  { id: 'TERM-LOBBY-RECEPTION', pos: new THREE.Vector3(0, 1.25, 2.8), name: 'Access Concierge Terminal [LOBBY-DESK-01]' },
  { id: 'TERM-LOBBY-AQUARIUM', pos: new THREE.Vector3(7.05, 1.4, 2.2), name: 'Inspect HydraAqua IoT Controller' },
  { id: 'DOOR-LOBBY-KEYPAD', pos: new THREE.Vector3(2.9, 1.4, -5.85), name: 'Enter Staff Service Keypad Code' },
  { id: 'TERM-SERVICE-WORKBENCH', pos: new THREE.Vector3(9.1, 1.15, -14), name: 'Access SCADA Industrial Workbench' },
  { id: 'TERM-SOC-CONSOLE', pos: new THREE.Vector3(-5.5, 1.15, -14), name: 'Access SOC Security Master Console' },
  { id: 'TERM-VAULT-MAINFRAME', pos: new THREE.Vector3(0, 1.25, -25), name: 'Access Blacksite Core Mainframe Terminal' },
  // 6 Interactive Floor Teller Kiosks (Commercial Honeypot Decoys)
  { id: 'TERM-TELLER-01', pos: new THREE.Vector3(-9.0, 1.25, -3.5), name: 'Access Floor Teller Kiosk #01 [NEON DREAMS]' },
  { id: 'TERM-TELLER-02', pos: new THREE.Vector3(-9.0, 1.25, -2.2), name: 'Access Floor Teller Kiosk #02 [GOLDEN DRAGON]' },
  { id: 'TERM-TELLER-03', pos: new THREE.Vector3(-9.0, 1.25, -0.9), name: 'Access Floor Teller Kiosk #03 [SAPPHIRE VEGAS]' },
  { id: 'TERM-TELLER-04', pos: new THREE.Vector3(-9.0, 1.25, 0.4), name: 'Access Floor Teller Kiosk #04 [ROYAL AMETHYST]' },
  { id: 'TERM-TELLER-05', pos: new THREE.Vector3(-9.0, 1.25, 1.7), name: 'Access Floor Teller Kiosk #05 [FLAMING CHERRY]' },
  { id: 'TERM-TELLER-06', pos: new THREE.Vector3(-9.0, 1.25, 3.0), name: 'Access Floor Teller Kiosk #06 [EMERALD OASIS]' },
  // 4 Commercial High-Definition CCTV Monitors in SOC Surveillance Wall
  { id: 'CCTV-EXTERIOR', pos: new THREE.Vector3(-7.98, 2.2, -17.75), name: 'Inspect CAM-01 [EXTERIOR COURTYARD] Live CCTV Feed' },
  { id: 'CCTV-LOBBY', pos: new THREE.Vector3(-6.33, 2.2, -17.75), name: 'Inspect CAM-02 [CASINO MAIN FLOOR] Live CCTV Feed' },
  { id: 'CCTV-SERVICE', pos: new THREE.Vector3(-4.67, 2.2, -17.75), name: 'Inspect CAM-03 [SERVICE CORRIDOR] Live CCTV Feed' },
  { id: 'CCTV-VAULT', pos: new THREE.Vector3(-3.02, 2.2, -17.75), name: 'Inspect CAM-04 [SERVER VAULT] Live CCTV Feed' },
];

// Physical obstacles that the player CANNOT walk through
interface CylinderObstacle {
  type: 'cylinder';
  x: number;
  z: number;
  radius: number;
}

interface BoxObstacle {
  type: 'box';
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

type Obstacle = CylinderObstacle | BoxObstacle;

const WORLD_OBSTACLES: Obstacle[] = [
  // --- EXTERIOR OBSTACLES ---
  { type: 'cylinder', x: -5.5, z: 8.5, radius: 0.95 }, // Left Planter
  { type: 'cylinder', x: 5.5, z: 8.5, radius: 0.95 },  // Right Planter
  { type: 'box', minX: -4.15, maxX: -2.85, minZ: 7.05, maxZ: 7.95 }, // 3D Aux Power RTU Plinth & Cabinet
  { type: 'cylinder', x: -2.3, z: 6.25, radius: 0.48 }, // Left Fluted Entrance Column
  { type: 'cylinder', x: 2.3, z: 6.25, radius: 0.48 },  // Right Fluted Entrance Column

  // --- LOBBY CASINO OBSTACLES ---
  // Grand Reception Desk
  { type: 'box', minX: -2.65, maxX: 2.65, minZ: 2.1, maxZ: 4.8 },

  // Classical Marble Pillars (x: -5, 5, z: -3, 3)
  { type: 'cylinder', x: -5, z: -3, radius: 0.65 },
  { type: 'cylinder', x: -5, z: 3, radius: 0.65 },
  { type: 'cylinder', x: 5, z: -3, radius: 0.65 },
  { type: 'cylinder', x: 5, z: 3, radius: 0.65 },

  // Gaming Table 1: Blackjack Table
  { type: 'box', minX: -5.3, maxX: -1.7, minZ: 0.1, maxZ: 2.3 },

  // Gaming Table 2: Roulette Table
  { type: 'box', minX: -4.8, maxX: -2.2, minZ: -3.9, maxZ: -1.1 },

  // Gaming Table 3: VIP Blackjack Table
  { type: 'box', minX: -1.8, maxX: 1.8, minZ: -4.3, maxZ: -2.1 },

  // Slot Machine Bank along Left Wall
  { type: 'box', minX: -10.8, maxX: -8.7, minZ: -4.5, maxZ: 4.2 },

  // VIP Cocktail Bar Counter & Back Shelves
  { type: 'box', minX: 5.0, maxX: 10.5, minZ: -4.2, maxZ: -2.2 },

  // Luxury Marine Biosphere Aquarium Centerpiece (Adjusted for 3.2m Tank)
  { type: 'box', minX: 7.05, maxX: 8.55, minZ: 0.45, maxZ: 3.95 },

  // --- SERVICE AREA OBSTACLES ---
  // Industrial Facilities SCADA Workbench
  { type: 'box', minX: 8.2, maxX: 10.4, minZ: -15.6, maxZ: -12.4 },
  // Staff Break Station Counter
  { type: 'box', minX: 6.0, maxX: 8.0, minZ: -7.1, maxZ: -6.0 },
  // Staff Vending Machine
  { type: 'box', minX: 8.7, maxX: 10.1, minZ: -7.1, maxZ: -6.0 },

  // --- SOC SECURITY ROOM OBSTACLES ---
  // Master Command Desk
  { type: 'box', minX: -7.6, maxX: -3.4, minZ: -15.2, maxZ: -12.8 },
  // Surveillance Wall Structure & Flanking Server Racks
  { type: 'box', minX: -10.6, maxX: -1.2, minZ: -18.0, maxZ: -16.7 },

  // --- SERVER VAULT OBSTACLES ---
  // Left Server Rack Cabinets
  { type: 'box', minX: -6.0, maxX: -4.0, minZ: -29.2, maxZ: -18.8 },
  // Right Server Rack Cabinets
  { type: 'box', minX: 4.0, maxX: 6.0, minZ: -29.2, maxZ: -18.8 },
  // Central Core Mainframe Pedestal
  { type: 'cylinder', x: 0, z: -25, radius: 1.35 },
];

const PLAYER_RADIUS = 0.35;

// Reusable cached vectors outside component to eliminate GC stutter during useFrame
const _moveDir = new THREE.Vector3();
const _forward = new THREE.Vector3();
const _right = new THREE.Vector3();
const _displacement = new THREE.Vector3();
const _camDir = new THREE.Vector3();
const _toObj = new THREE.Vector3();
const _axisY = new THREE.Vector3(0, 1, 0);

export const PlayerController: React.FC<PlayerControllerProps> = ({
  screen,
  doors,
  onInteract,
  setHoveredObject,
  hoveredObject,
  isLockedUI,
  missionResetKey,
}) => {
  const { camera, gl } = useThree();

  const moveState = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
  });

  const euler = useRef(new THREE.Euler(0, 0, 0, 'YXZ'));
  const velocity = useRef({ x: 0, z: 0 });
  const hoveredRef = useRef<string | null>(null);
  hoveredRef.current = hoveredObject;
  const lastReportedHoverRef = useRef<string | null>(null);
  const raycastTimer = useRef<number>(0);
  const footstepTimer = useRef<number>(0);

  // Authoritative function to reset player position outside the casino building
  const resetToExterior = useCallback(() => {
    if (document.pointerLockElement) {
      try {
        document.exitPointerLock();
      } catch {
        // safe
      }
    }
    camera.position.set(0, 1.6, 12);
    euler.current.set(0, 0, 0);
    camera.quaternion.setFromEuler(euler.current);
    velocity.current = { x: 0, z: 0 };
    moveState.current = {
      forward: false,
      backward: false,
      left: false,
      right: false,
      sprint: false,
    };
    lastReportedHoverRef.current = null;
    setHoveredObject(null);
  }, [camera, setHoveredObject]);

  // 1. Reset whenever mission is restarted or newly launched
  useEffect(() => {
    resetToExterior();
  }, [missionResetKey, resetToExterior]);

  // 2. Reset whenever game is not actively playing (LANDING, BRIEFING, FAILURE, VICTORY)
  useEffect(() => {
    if (screen !== 'PLAYING') {
      resetToExterior();
    }
  }, [screen, resetToExterior]);

  // 3. Reset when entering PLAYING if exterior doors are closed (start of new game)
  useEffect(() => {
    if (screen === 'PLAYING' && !doors.exterior) {
      resetToExterior();
    }
  }, [screen, doors.exterior, resetToExterior]);

  useEffect(() => {
    const canvas = gl.domElement;

    const handleMouseMove = (event: MouseEvent) => {
      if (document.pointerLockElement !== canvas || isLockedUI) return;

      const movementX = event.movementX || 0;
      const movementY = event.movementY || 0;

      euler.current.y -= movementX * 0.0022;
      euler.current.x -= movementY * 0.0022;
      euler.current.x = Math.max(-Math.PI / 2.2, Math.min(Math.PI / 2.2, euler.current.x));
      camera.quaternion.setFromEuler(euler.current);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (isLockedUI) return;

      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          moveState.current.forward = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          moveState.current.backward = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          moveState.current.left = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          moveState.current.right = true;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          moveState.current.sprint = true;
          break;
        case 'KeyE':
          if (hoveredRef.current) {
            onInteract(hoveredRef.current);
          }
          break;
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          moveState.current.forward = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          moveState.current.backward = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          moveState.current.left = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          moveState.current.right = false;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
          moveState.current.sprint = false;
          break;
      }
    };

    const handleClick = () => {
      if (document.pointerLockElement !== canvas && !isLockedUI) {
        canvas.requestPointerLock().catch(() => {});
      } else if (hoveredRef.current && !isLockedUI) {
        onInteract(hoveredRef.current);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    canvas.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      canvas.removeEventListener('click', handleClick);
    };
  }, [gl, camera, isLockedUI, onInteract]);

  useFrame((_, delta) => {
    if (isLockedUI) return;

    // Strict Safeguard: If exterior door is locked and player is inside (z < 5.8), force player back outside
    if (!doors.exterior && camera.position.z < 5.8) {
      camera.position.set(0, 1.6, 12);
      euler.current.set(0, 0, 0);
      camera.quaternion.setFromEuler(euler.current);
      velocity.current = { x: 0, z: 0 };
      moveState.current = {
        forward: false,
        backward: false,
        left: false,
        right: false,
        sprint: false,
      };
      return;
    }

    // 1. Movement Vector Calculation (zero garbage collection)
    const dt = Math.min(delta, 0.05);
    const speed = moveState.current.sprint ? 5.2 : 3.4;

    _moveDir.set(0, 0, 0);
    if (moveState.current.forward) _moveDir.z -= 1;
    if (moveState.current.backward) _moveDir.z += 1;
    if (moveState.current.left) _moveDir.x -= 1;
    if (moveState.current.right) _moveDir.x += 1;

    const isMoving = _moveDir.lengthSq() > 0;
    if (isMoving) {
      _moveDir.normalize();
      footstepTimer.current += dt * (moveState.current.sprint ? 1.5 : 1.0);
      if (footstepTimer.current >= 0.38) {
        footstepTimer.current = 0;
        sound.playFootstep();
      }
    } else {
      footstepTimer.current = 0.32;
    }

    _forward.set(0, 0, -1).applyAxisAngle(_axisY, euler.current.y);
    _right.set(1, 0, 0).applyAxisAngle(_axisY, euler.current.y);

    const targetVelX = (_forward.x * -_moveDir.z + _right.x * _moveDir.x) * speed;
    const targetVelZ = (_forward.z * -_moveDir.z + _right.z * _moveDir.x) * speed;

    // Responsive 24-factor damping for buttery smooth movement with zero stutter
    velocity.current.x = THREE.MathUtils.damp(velocity.current.x, targetVelX, 24, dt);
    velocity.current.z = THREE.MathUtils.damp(velocity.current.z, targetVelZ, 24, dt);

    // Initial proposed next position
    let nextX = camera.position.x + velocity.current.x * dt;
    let nextZ = camera.position.z + velocity.current.z * dt;

    // 2. Room Bounds & Door Portals Collision
    // Area A: Exterior Courtyard (z >= 5.8)
    if (camera.position.z >= 5.8) {
      nextX = Math.max(-10, Math.min(10, nextX));
      nextZ = Math.min(16, nextZ);

      // Glass front doors boundary
      if (!doors.exterior && nextZ < 6.4) {
        nextZ = 6.4;
      }
    }

    // Area B: Casino Lobby (z between -5.8 and 6)
    if (camera.position.z < 5.8 && camera.position.z > -6.0) {
      nextX = Math.max(-9.2, Math.min(9.2, nextX));

      // Wall to Service corridor at z = -6
      if (nextZ < -5.6) {
        if (nextX >= 3.2 && nextX <= 4.8 && doors.service) {
          // allowed through service door
        } else {
          nextZ = -5.6; // Blocked by staff only door/wall
        }
      }
    }

    // Area C & D: Service & SOC (z between -18.0 and -6.0)
    if (camera.position.z <= -6.0 && camera.position.z > -18.0) {
      // Outer side walls: SOC west wall at x = -10, Service east wall at x = 10
      nextX = Math.max(-9.5, Math.min(9.5, nextX));

      // Doorway between Service corridor and SOC room is at x = 0, z centered at -14 (spanning z: -15.2 to -12.8)
      const inSocDoorway = doors.soc && nextZ <= -12.8 && nextZ >= -15.2;

      // Partition wall between Service corridor and SOC (connected seamlessly to Vault door flank)
      if (!inSocDoorway) {
        if (camera.position.x > 0.35) {
          // In Service corridor: cannot cross partition wall into SOC unless doorway open
          if (nextZ > -16.6) {
            if (nextX < 0.40) nextX = 0.40;
          } else {
            // Near back wall jog at z = -16.8 (spanning x in [0, 1.3])
            // Player cannot cross north of z = -16.6 if x < 1.45, or cross west of x = 1.45 if z <= -16.6
            if (nextX < 1.45) {
              if (camera.position.z > -16.6) {
                nextZ = -16.6;
              } else {
                nextX = 1.45;
              }
            }
          }
        } else {
          // In SOC room / Vault vestibule:
          if (nextZ > -16.6) {
            // Main SOC room: cannot cross partition wall into Service corridor
            if (nextX > -0.40) nextX = -0.40;
          } else {
            // In Vault vestibule: East boundary wall is at x = 1.3
            if (nextX > 1.15) nextX = 1.15;
          }
        }
      }

      // South wall at z = -6 (wall to Casino Lobby)
      if (nextZ > -6.2) {
        if (camera.position.x > 0 && nextX >= 3.2 && nextX <= 4.8 && doors.service) {
          // Allowed through service door back into Lobby
        } else {
          nextZ = -6.2;
        }
      }

      // North wall at z = -18 (wall to Server Vault)
      if (nextZ < -17.5) {
        // Vault blast airlock portal is centered at x = 0 with width 2.0m (x in [-1.1, 1.1])
        if (Math.abs(nextX) <= 1.1 && doors.vault) {
          // Allowed through blast airlock into Server Vault!
        } else {
          nextZ = -17.5;
        }
      }
    }

    // Area E: Vault (z <= -18)
    if (camera.position.z <= -18) {
      nextX = Math.max(-6.5, Math.min(6.5, nextX));
      nextZ = Math.max(-28.5, nextZ);
      if (nextZ > -17.8) {
        if (Math.abs(nextX) <= 1.1 && doors.vault) {
          // Allowed back through blast airlock into SOC/Service
        } else {
          nextZ = -18.2;
        }
      }
    }

    // 3. PHYSICAL SOLID OBSTACLE COLLISION RESOLUTION (Spatial Proximity Filtered)
    for (let i = 0; i < WORLD_OBSTACLES.length; i++) {
      const obs = WORLD_OBSTACLES[i];
      if (obs.type === 'cylinder') {
        if (Math.abs(nextZ - obs.z) > 4.5) continue;
        const dx = nextX - obs.x;
        const dz = nextZ - obs.z;
        const distSq = dx * dx + dz * dz;
        const minDist = obs.radius + PLAYER_RADIUS;

        if (distSq < minDist * minDist && distSq > 0.000001) {
          const dist = Math.sqrt(distSq);
          const overlap = minDist - dist;
          nextX += (dx / dist) * overlap;
          nextZ += (dz / dist) * overlap;
        }
      } else if (obs.type === 'box') {
        if (nextZ < obs.minZ - 4.5 || nextZ > obs.maxZ + 4.5) continue;
        const minX = obs.minX - PLAYER_RADIUS;
        const maxX = obs.maxX + PLAYER_RADIUS;
        const minZ = obs.minZ - PLAYER_RADIUS;
        const maxZ = obs.maxZ + PLAYER_RADIUS;

        if (nextX > minX && nextX < maxX && nextZ > minZ && nextZ < maxZ) {
          const pushLeft = nextX - minX;
          const pushRight = maxX - nextX;
          const pushTop = nextZ - minZ;
          const pushBottom = maxZ - nextZ;

          const minPush = Math.min(pushLeft, pushRight, pushTop, pushBottom);
          if (minPush === pushLeft) nextX = minX;
          else if (minPush === pushRight) nextX = maxX;
          else if (minPush === pushTop) nextZ = minZ;
          else nextZ = maxZ;
        }
      }
    }

    camera.position.x = nextX;
    camera.position.z = nextZ;
    camera.position.y = 1.6;

    // 4. Interaction Raycast / Distance Check (Throttled to 20Hz and alloc-free)
    raycastTimer.current += dt;
    if (raycastTimer.current >= 0.05) {
      raycastTimer.current = 0;
      let closestObj: string | null = null;
      let closestDist = 3.6;

      _camDir.set(0, 0, -1).applyQuaternion(camera.quaternion);

      for (let i = 0; i < INTERACTABLES.length; i++) {
        const item = INTERACTABLES[i];
        const dist = camera.position.distanceTo(item.pos);
        if (dist < closestDist) {
          _toObj.copy(item.pos).sub(camera.position).normalize();
          const dot = _camDir.dot(_toObj);
          if (dot > 0.65) {
            closestDist = dist;
            closestObj = item.id;
          }
        }
      }

      if (closestObj !== lastReportedHoverRef.current) {
        lastReportedHoverRef.current = closestObj;
        setHoveredObject(closestObj);
      }
    }
  });

  return null;
};
