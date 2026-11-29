import { TerminalContext } from '../types/game';

export const FINAL_FLAG = 'CTF{bl4cks1te_ph4nt0m_k3rn3l_byp4ss_99}';

export const TERMINALS: Record<string, TerminalContext> = {
  'TERM-EXT-JUNCTION': {
    id: 'TERM-EXT-JUNCTION',
    name: 'FACILITY POWER & AUXILIARY JUNCTION [ELEC-AUX-01]',
    networkHost: 'aux-pwr-edge.onyx.internal',
    systemType: 'Micro-RTU Embedded RTOS v4.1',
    ipAddress: '10.10.1.42',
    securityLevel: 'LOW / PERIMETER FIELD',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  ONYX RESORT & ENTERTAINMENT — PERIMETER POWER SUB-JUNCTION      ║
║  AUTHORIZED MAINTENANCE PERSONNEL ONLY — TAMPER SENSORS ACTIVE   ║
╚═════════════════════════════════════════════════════════════════╝
Type 'help' for available diagnostic commands.
`,
    availableFiles: [
      {
        name: 'transformer_log.txt',
        content: `[LOG] 22:15:04 Grid sync: 60.01 Hz - NORMAL\n[LOG] 22:40:12 Routine perimeter inspection by contractor (ID: C-409)\n[LOG] 22:41:00 Note left: Front glass entry keypad reset to standard shift code: 4821\n[LOG] 23:00:00 Tamper circuit arming: STATUS OK`
      },
      {
        name: 'network_edge.conf',
        content: `GATEWAY: 10.10.1.1\nSUBNET: 255.255.255.0\nDNS: 10.10.1.2\nPORT_SCAN_POLICY: STRICT-DROP\nSTATUS: ISOLATED-VLAN-1`
      }
    ]
  },

  'TERM-LOBBY-RECEPTION': {
    id: 'TERM-LOBBY-RECEPTION',
    name: 'GUEST SERVICES & VIP CONCIERGE TERMINAL [LOBBY-DESK-01]',
    networkHost: 'front-desk-node3.onyx.internal',
    systemType: 'Onyx ConciergeOS Enterprise v11.4',
    ipAddress: '192.168.10.24',
    securityLevel: 'TIER-1 / COMMERCIAL GUEST SUITE',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  ONYX HORIZON CASINO RESORT — CONCIERGE SYSTEM NODE 3          ║
║  SESSION ID: CONC-88241  |  OPERATOR: GUEST_DESK_NIGHT        ║
╚═════════════════════════════════════════════════════════════════╝
Type 'records' or 'ls' to inspect facility records.
`,
    availableFiles: [
      {
        name: 'guest_wifi_leases.log',
        content: `Active DHCP Leases (VLAN 40 - Guest/IoT Devices):\n- 192.168.40.10  VIP_Lounge_SmartTV\n- 192.168.40.15  HydraAqua_Marine_Tank_Controller (Port 8080)\n- 192.168.40.88  Floor2_Cocktail_Kiosk\n* Notice from IT: IoT subnet isolation pending maintenance window.`
      },
      {
        name: 'facility_memo.txt',
        content: `MEMO TO NIGHT STAFF:\nThe Staff-Only Service Corridor door has been locked due to ongoing mechanical retrofits. Facilities engineering is managing the lock from their maintenance controller.`
      }
    ]
  },

  'TERM-LOBBY-AQUARIUM': {
    id: 'TERM-LOBBY-AQUARIUM',
    name: 'HYDRA-AQUA MARINE ECOSYSTEM CONTROLLER [AQUA-IOT-V2]',
    networkHost: 'hydra-tank-ctl.iot.onyx.internal',
    systemType: 'Aquatic Automation Firmware v2.4 (BusyBox Linux 3.14)',
    ipAddress: '192.168.40.15',
    securityLevel: 'LOW / COMMERCIAL IOT',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  HYDRA-AQUA SMART MARINE BIOSPHERE CONTROLLER                   ║
║  STATUS: PUMP #1 ACTIVE | SALINITY 34.2 PSU | TEMP 24.8 C        ║
║  MICROCONTROLLER BRIDGE: ARDUINO MEGA 2560 & ESP32-WROOM-32D    ║
╚═════════════════════════════════════════════════════════════════╝
* UNENCRYPTED TELNET SESSION DETECTED
Default credentials active. Use 'ls' and 'cd' to inspect controller subsystems.
`,
    availableFiles: [
      {
        name: 'water_telemetry.log',
        content: `00:01:14 Filter cycle normal. pH: 8.2\n00:03:00 Service door interlock bridge pinged: SVC-7749 cached.`
      },
      {
        name: 'readme_firmware.txt',
        content: `HYDRA-AQUA BIOS-FW v2.4\nDual MCU Subsystem Hierarchy:\n  /arduino  -> Sensor Acquisition & Salinity Analog Front-End\n  /esp32    -> WiFi Telemetry & Building Automation Bridge\nConfiguration and operational parameters stored in /arduino/esp32/`
      },
      // Decoy files in esp32/
      {
        name: 'esp32/bootloader.bin',
        content: `[BINARY FIRMWARE BLOB: ESP32-WROOM-32D / FLASH OFFSET 0x1000 / CRC32 OK]`
      },
      {
        name: 'esp32/wifi_network.conf',
        content: `SSID=ONYX_GUEST_IOT_VLAN40\nGATEWAY=192.168.40.1\nDHCP=ENABLED`
      },
      // Decoy folder esp32/arduino/
      {
        name: 'esp32/arduino/pins_matrix.h',
        content: `// Decoy Pinout Table\n#define SENSOR_PH_PIN A0\n#define VALVE_RELAY_PIN 14\n// NOTICE: Production config relocated to: /arduino/esp32/hydra_config.json`
      },
      // Decoy file in arduino/
      {
        name: 'arduino/sensor_loop.ino',
        content: `// Arduino Sensor Acquisition Routine\nvoid setup() { Serial.begin(115200); }\nvoid loop() { readSalinity(); delay(1000); }`
      },
      // TARGET FILE inside 2 folders: arduino/esp32/
      {
        name: 'arduino/esp32/hydra_config.json',
        content: `{\n  "device": "HydraAqua Marine Controller",\n  "version": "2.4.1",\n  "subsystem": "Arduino-ESP32-Bridge",\n  "auth": { "admin_user": "admin", "admin_pass": "aqu4m4r1n3!" },\n  "telemetry_interval_sec": 30,\n  "building_automation_bridge": {\n    "enabled": true,\n    "assigned_relay": "RELAY_LOBBY_SVC_DOOR",\n    "interlock_keypad_bypass_code": "SVC-7749"\n  }\n}`
      },
      {
        name: 'arduino/esp32/telemetry_daemon.conf',
        content: `DAEMON=hydra_bridge_d\nINTERVAL_SEC=30\nLOG_LEVEL=VERBOSE`
      }
    ]
  },

  'TERM-SERVICE-WORKBENCH': {
    id: 'TERM-SERVICE-WORKBENCH',
    name: 'FACILITIES INDUSTRIAL SCADA WORKBENCH [SCADA-ENG-02]',
    networkHost: 'facility-scada-core.internal',
    systemType: 'OpenPLC / Modbus-MQTT Supervisory Gateway v5.2',
    ipAddress: '10.10.30.5',
    securityLevel: 'TIER-2 / RESTRICTED INDUSTRIAL CONTROL',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  RESTRICTED FACILITIES & INDUSTRIAL AUTOMATION WORKBENCH       ║
║  CRITICAL INFRASTRUCTURE: HVAC / POWER DISTRIBUTION / DOORS   ║
╚═════════════════════════════════════════════════════════════════╝
Type 'status', 'ls', or 'override' to manage industrial relays.
`,
    availableFiles: [
      {
        name: 'scada_relays.conf',
        content: `ACTIVE INDUSTRIAL RELAYS:\n[01] RELAY_HVAC_PRIMARY      -> [STATE: RUNNING,  PORT: 502]\n[02] RELAY_SUB_TRANSFORMER   -> [STATE: ONLINE,   PORT: 502]\n[09] RELAY_SOC_MAGLOCK_09    -> [STATE: LOCKED,   TYPE: NC-FAILSAFE]\n\nNOTE: To disengage RELAY_SOC_MAGLOCK_09, issue command:\n'override RELAY_SOC_MAGLOCK_09 OPEN' or 'mqtt pub facility/relays/soc_door OPEN'`
      },
      {
        name: 'incident_report.txt',
        content: `INCIDENT #2948-B:\nSecurity Operations Center (SOC) migrated to isolated VLAN 30.\nThe magnetic blast door lock remains connected to SCADA Relay 09 for fire safety compliance.`
      }
    ]
  },

  'TERM-SOC-CONSOLE': {
    id: 'TERM-SOC-CONSOLE',
    name: 'SECURITY OPERATIONS CENTER — MAIN COMMAND NODE [SOC-SRV-01]',
    networkHost: 'soc-master.sec.onyx.internal',
    systemType: 'Hardened SecOS v4.19 / Arch-Security-LTS',
    ipAddress: '10.10.30.1',
    securityLevel: 'TIER-3 / RESTRICTED SECURITY COMMAND',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  SECURITY OPERATIONS CENTER — ACTIVE MONITORING STATION         ║
║  SURVEILLANCE CAMERAS 1-16 ONLINE | INTRUSION DETECTION: ARMED  ║
╚═════════════════════════════════════════════════════════════════╝
Type 'map' for network topology, 'records' for authorization credentials.
`,
    availableFiles: [
      {
        name: 'network_topology.map',
        content: `=========================================================\nONYX HORIZON CASINO — INTERNAL SEGMENTED INFRASTRUCTURE\n=========================================================\n[PERIMETER]  10.10.1.0/24  -> Public Entrance & Power Grid\n[COMMERCIAL] 192.168.10.0/24 -> Gaming Floor & VIP Concierge\n[FACILITIES] 10.10.30.0/24 -> Industrial Relays & SCADA Gateway\n[SECURITY]   10.10.30.1/32 -> Security Operations Command\n[VAULT ZONE] 10.10.99.100  -> AIR-GAPPED CORE MAINFRAME VAULT (PORT 2222)\n                             PROTECTION: HARDWARE HSM KEY & FIREWALL ACL #99`
      },
      {
        name: 'auth_tokens.db',
        content: `EMERGENCY ACCESS CREDENTIAL STORE:\n- Record #1: GUARD_PATROL_STANDARD (REVOKED)\n- Record #2: VAULT_EMERGENCY_RECOVERY_KEY:\n  Key ID: id_rsa_vault_emerg\n  Fingerprint: SHA256:v4uLt_K3y_99_ph4nt0m\n  Command to disengage airlock: 'connect 10.10.99.100 --key id_rsa_vault_emerg' or 'bypass-firewall --rule 99'`
      }
    ]
  },

  'TERM-VAULT-MAINFRAME': {
    id: 'TERM-VAULT-MAINFRAME',
    name: 'BLACKSITE PRIMARY ARCHIVE MAINFRAME [CORE-VAULT-01]',
    networkHost: 'vault-core-01.black.onyx.internal',
    systemType: 'Isolated Cold-Storage Quantum Kernel v9.9.4',
    ipAddress: '10.10.99.100',
    securityLevel: 'TIER-4 / BLACKSITE VAULT CLASSIFIED',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  BLACKSITE: 20 — ISOLATED SECURE DATA VAULT CORE               ║
║  CLASSIFIED SHADOW SYNDICATE LEDGER & OPERATIONAL PAYLOADS      ║
╚═════════════════════════════════════════════════════════════════╝
MISSION OBJECTIVE REACHED.
Run 'decrypt memory' or 'cat flag.enc' to extract final proof token.
`,
    availableFiles: [
      {
        name: 'flag.enc',
        content: `ENCRYPTED TARGET BLOB:\n[HEX: 43 54 46 7b 62 6c 34 63 6b 73 31 74 65 5f 70 68 34 6e 74 30 6d 5f 6b 33 72 6e 33 6c 5f 62 79 70 34 73 73 5f 39 39 7d]\n\nDECRYPTED CONTENT:\nFLAG: CTF{bl4cks1te_ph4nt0m_k3rn3l_byp4ss_99}\n\nExecute command 'submit CTF{bl4cks1te_ph4nt0m_k3rn3l_byp4ss_99}' to conclude mission!`
      },
      {
        name: 'vault_manifest.txt',
        content: `BLACKSITE ARCHIVE METRICS:\n- Syndicate transaction hashes: 4,198,201\n- Covert ops ledger: ENCRYPTED (AES-256-GCM)\n- Extraction token verified: CTF{bl4cks1te_ph4nt0m_k3rn3l_byp4ss_99}`
      }
    ]
  },

  'TERM-TELLER-01': {
    id: 'TERM-TELLER-01',
    name: 'CASINO FLOOR TELLER KIOSK 01 [SLOT-NEON-DREAMS]',
    networkHost: 'teller-pos-01.floor.onyx.internal',
    systemType: 'Onyx Retail Cashier OS v9.4 (PCI-DSS Isolated)',
    ipAddress: '192.168.40.101',
    securityLevel: 'COMMERCIAL RETAIL / AIRGAPPED DECOY',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  ONYX HORIZON CASINO — COMMERCIAL TELLER NODE #01               ║
║  STATUS: ISOLATED COMMERCIAL VLAN 40 | RETAIL AIRGAP ACTIVE     ║
╚═════════════════════════════════════════════════════════════════╝
Type 'status' or 'ls' for local cashier telemetry.
`,
    availableFiles: [
      {
        name: 'audit_payout.log',
        content: `CASHIER AUDIT LEDGER - NODE 01:\n[PAYOUT] Ticket #88412 redeemed: $150.00\n[SECURITY] PCI-DSS Isolation active. Zero routing to facility SCADA or Vault networks.\n[NOTICE] To access facility automation, use engineering terminal in service corridor.`
      },
      {
        name: 'retail_diagnostics.txt',
        content: `DIAGNOSTIC TEST: LOCAL PERIPHERALS OK.\nBILL ACCEPTOR: READY\nTHERMAL PRINTER: ONLINE\nREMOTE ROUTING: BLOCKED BY EDGE FIREWALL`
      }
    ]
  },

  'TERM-TELLER-02': {
    id: 'TERM-TELLER-02',
    name: 'CASINO FLOOR TELLER KIOSK 02 [SLOT-GOLDEN-DRAGON]',
    networkHost: 'teller-pos-02.floor.onyx.internal',
    systemType: 'Onyx Retail Cashier OS v9.4 (PCI-DSS Isolated)',
    ipAddress: '192.168.40.102',
    securityLevel: 'COMMERCIAL RETAIL / AIRGAPPED DECOY',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  ONYX HORIZON CASINO — COMMERCIAL TELLER NODE #02               ║
║  STATUS: ISOLATED COMMERCIAL VLAN 40 | RETAIL AIRGAP ACTIVE     ║
╚═════════════════════════════════════════════════════════════════╝
`,
    availableFiles: [
      {
        name: 'audit_payout.log',
        content: `CASHIER AUDIT LEDGER - NODE 02:\n[PAYOUT] Ticket #90124 redeemed: $420.00\n[FIREWALL] Direct access to 10.10.99.100 rejected by edge ACL.`
      }
    ]
  },

  'TERM-TELLER-03': {
    id: 'TERM-TELLER-03',
    name: 'CASINO FLOOR TELLER KIOSK 03 [SLOT-SAPPHIRE-VEGAS]',
    networkHost: 'teller-pos-03.floor.onyx.internal',
    systemType: 'Onyx Retail Cashier OS v9.4 (PCI-DSS Isolated)',
    ipAddress: '192.168.40.103',
    securityLevel: 'COMMERCIAL RETAIL / AIRGAPPED DECOY',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  ONYX HORIZON CASINO — COMMERCIAL TELLER NODE #03               ║
║  STATUS: ISOLATED COMMERCIAL VLAN 40 | RETAIL AIRGAP ACTIVE     ║
╚═════════════════════════════════════════════════════════════════╝
`,
    availableFiles: [
      {
        name: 'audit_payout.log',
        content: `CASHIER AUDIT LEDGER - NODE 03:\n[PAYOUT] Ticket #91002 redeemed: $85.00\n[NOTICE] Commercial teller units cannot actuate building relays.`
      }
    ]
  },

  'TERM-TELLER-04': {
    id: 'TERM-TELLER-04',
    name: 'CASINO FLOOR TELLER KIOSK 04 [SLOT-ROYAL-AMETHYST]',
    networkHost: 'teller-pos-04.floor.onyx.internal',
    systemType: 'Onyx Retail Cashier OS v9.4 (PCI-DSS Isolated)',
    ipAddress: '192.168.40.104',
    securityLevel: 'COMMERCIAL RETAIL / AIRGAPPED DECOY',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  ONYX HORIZON CASINO — COMMERCIAL TELLER NODE #04               ║
║  STATUS: ISOLATED COMMERCIAL VLAN 40 | RETAIL AIRGAP ACTIVE     ║
╚═════════════════════════════════════════════════════════════════╝
`,
    availableFiles: [
      {
        name: 'audit_payout.log',
        content: `CASHIER AUDIT LEDGER - NODE 04:\n[SECURITY] PCI-DSS Rule 4.1.2: Terminal cannot traverse internal VLAN boundaries.`
      }
    ]
  },

  'TERM-TELLER-05': {
    id: 'TERM-TELLER-05',
    name: 'CASINO FLOOR TELLER KIOSK 05 [SLOT-FLAMING-CHERRY]',
    networkHost: 'teller-pos-05.floor.onyx.internal',
    systemType: 'Onyx Retail Cashier OS v9.4 (PCI-DSS Isolated)',
    ipAddress: '192.168.40.105',
    securityLevel: 'COMMERCIAL RETAIL / AIRGAPPED DECOY',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  ONYX HORIZON CASINO — COMMERCIAL TELLER NODE #05               ║
║  STATUS: ISOLATED COMMERCIAL VLAN 40 | RETAIL AIRGAP ACTIVE     ║
╚═════════════════════════════════════════════════════════════════╝
`,
    availableFiles: [
      {
        name: 'audit_payout.log',
        content: `CASHIER AUDIT LEDGER - NODE 05:\n[NOTICE] No administrator shell access configured on cashier endpoints.`
      }
    ]
  },

  'TERM-TELLER-06': {
    id: 'TERM-TELLER-06',
    name: 'CASINO FLOOR TELLER KIOSK 06 [SLOT-EMERALD-OASIS]',
    networkHost: 'teller-pos-06.floor.onyx.internal',
    systemType: 'Onyx Retail Cashier OS v9.4 (PCI-DSS Isolated)',
    ipAddress: '192.168.40.106',
    securityLevel: 'COMMERCIAL RETAIL / AIRGAPPED DECOY',
    welcomeBanner: `
╔═════════════════════════════════════════════════════════════════╗
║  ONYX HORIZON CASINO — COMMERCIAL TELLER NODE #06               ║
║  STATUS: ISOLATED COMMERCIAL VLAN 40 | RETAIL AIRGAP ACTIVE     ║
╚═════════════════════════════════════════════════════════════════╝
`,
    availableFiles: [
      {
        name: 'audit_payout.log',
        content: `CASHIER AUDIT LEDGER - NODE 06:\n[NOTICE] Vault 0 access is not routed through commercial gaming floor devices.`
      }
    ]
  }
};

export const HINTS = [
  {
    id: 1,
    cost: 150,
    title: 'Perimeter Entry Analysis',
    text: 'Inspect the exterior electrical junction box to your left near the perimeter wall. Maintenance technicians frequently record emergency codes in system logs.',
  },
  {
    id: 2,
    cost: 150,
    title: 'Lobby Subsystem Pivot',
    text: 'Commercial IoT devices inside the casino often share networks with building automation. Check the reception terminal logs and inspect the decorative aquarium smart controller for default credentials.',
  },
  {
    id: 3,
    cost: 150,
    title: 'Security Operations & Vault Airlock',
    text: 'The SOC console has authority over the server vault blast doors. Check the emergency authentication database for the vault recovery key and issue the bypass command.',
  }
];
