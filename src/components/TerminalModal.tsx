import React, { useState, useEffect, useRef } from 'react';
import { TerminalContext } from '../types/game';
import { TERMINALS, FINAL_FLAG } from '../game/puzzleData';
import { sound } from '../audio/soundEngine';
import { Terminal as TerminalIcon, X, CornerDownLeft, Shield, Cpu, Network } from 'lucide-react';

interface TerminalModalProps {
  terminalId: string;
  onClose: () => void;
  onAddEvidence: (item: any) => void;
  onUnlockDoor: (door: 'exterior' | 'service' | 'soc' | 'vault') => void;
  onSubmitFlag: (flag: string) => { success: boolean; message: string };
}

export const TerminalModal: React.FC<TerminalModalProps> = ({
  terminalId,
  onClose,
  onAddEvidence,
  onUnlockDoor,
  onSubmitFlag,
}) => {
  const terminal: TerminalContext = TERMINALS[terminalId] || TERMINALS['TERM-EXT-JUNCTION'];

  const [inputVal, setInputVal] = useState('');
  const [currentDir, setCurrentDir] = useState<string>('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [outputLines, setOutputLines] = useState<Array<{ text: string; type: 'info' | 'error' | 'success' | 'warn' | 'dim' }>>([
    { text: terminal.welcomeBanner, type: 'dim' },
    { text: `System initialized. Connected to ${terminal.networkHost} [${terminal.ipAddress}]`, type: 'info' },
    { text: `Security Level: ${terminal.securityLevel} | Type 'help' for command list.`, type: 'warn' }
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus terminal input
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [outputLines]);

  const appendOutput = (text: string, type: 'info' | 'error' | 'success' | 'warn' | 'dim' = 'info') => {
    setOutputLines((prev) => [...prev, { text, type }]);
  };

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    sound.playTerminalSuccess();
    appendOutput(`blacksite@terminal:${currentDir ? `/${currentDir}` : '~'}$ ${trimmed}`, 'dim');

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    const parts = trimmed.split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (cmd) {
      case 'help':
        appendOutput(`
AVAILABLE DIAGNOSTIC & TELEMETRY COMMANDS:
  help                    - Display this command manual
  status                  - Report active node and link telemetry
  ls / dir                - List accessible records and subdirectories
  cd <dir>                - Change working directory (e.g., cd arduino, cd .., cd /)
  pwd                     - Print current working directory
  tree                    - Show entire directory hierarchy
  cat / view <file>       - Inspect contents of specified record or file path
  inspect <target>        - Query specific hardware or network component
  map                     - Display facility network topology
  records                 - Query access credentials and security database
  scan / ping <ip>        - Query network endpoint connectivity
  override <relay> OPEN   - Issue SCADA industrial relay actuation
  connect <ip> [args]     - Initiate secure shell or bypass link
  decrypt [target]        - Execute cryptographic memory buffer decryption
  submit <flag>           - Verify and submit final mission proof token
  evidence                - Synchronize and log discoveries to HUD
  clear                   - Clear current terminal screen
  exit                    - Terminate session and close terminal
`, 'info');
        break;

      case 'pwd':
        appendOutput(`/${currentDir || ''}`, 'info');
        break;

      case 'cd': {
        const target = args[0] ? args[0].trim() : '';
        if (!target || target === '/' || target === '~') {
          setCurrentDir('');
          appendOutput('Changed working directory: /', 'info');
          break;
        }
        if (target === '..') {
          const segs = currentDir.split('/').filter(Boolean);
          segs.pop();
          const newDir = segs.join('/');
          setCurrentDir(newDir);
          appendOutput(`Changed working directory: /${newDir || ''}`, 'info');
          break;
        }

        const cleanTarget = target.startsWith('/')
          ? target.slice(1)
          : (currentDir ? `${currentDir}/${target}` : target);
        const normalized = cleanTarget.replace(/\/+/g, '/').toLowerCase();

        const matchingDir = terminal.availableFiles.some((f) => {
          const lower = f.name.toLowerCase();
          return lower.startsWith(normalized + '/') || lower === normalized;
        });

        if (matchingDir) {
          const sample = terminal.availableFiles.find((f) =>
            f.name.toLowerCase().startsWith(normalized + '/')
          );
          const originalCased = sample
            ? sample.name.slice(0, normalized.length)
            : normalized;
          setCurrentDir(originalCased);
          appendOutput(`Changed working directory: /${originalCased}`, 'info');
        } else {
          appendOutput(`cd: no such file or directory: ${target}`, 'error');
          sound.playAccessDenied();
        }
        break;
      }

      case 'tree':
        appendOutput(
          `Directory hierarchy of /:\n` +
            terminal.availableFiles
              .map((f) => `├── ${f.name} (${f.content.length}B)`)
              .join('\n'),
          'info'
        );
        break;

      case 'status':
        appendOutput(`
--- NODE TELEMETRY [${terminal.name}] ---
HOST:           ${terminal.networkHost}
IP ADDR:        ${terminal.ipAddress}
OS / KERNEL:    ${terminal.systemType}
INTEGRITY:      ENCRYPTED CHANNEL SECURED
LINK STATUS:    10.0 Gbps FIBER (VLAN SEGMENTED)
CLOCK SYNC:     STRATUM 1 UTC ACTIVE
`, 'info');
        break;

      case 'ls':
      case 'dir': {
        const prefix = currentDir ? `${currentDir.toLowerCase()}/` : '';
        const dirs = new Set<string>();
        const files: Array<{ name: string; size: number }> = [];

        terminal.availableFiles.forEach((f) => {
          const lower = f.name.toLowerCase();
          if (prefix) {
            if (lower.startsWith(prefix)) {
              const rel = f.name.slice(prefix.length);
              const slashIdx = rel.indexOf('/');
              if (slashIdx !== -1) {
                dirs.add(rel.slice(0, slashIdx));
              } else {
                files.push({ name: rel, size: f.content.length });
              }
            }
          } else {
            const slashIdx = f.name.indexOf('/');
            if (slashIdx !== -1) {
              dirs.add(f.name.slice(0, slashIdx));
            } else {
              files.push({ name: f.name, size: f.content.length });
            }
          }
        });

        const lines: string[] = [];
        lines.push(`Directory contents of /${currentDir || ''}:`);
        Array.from(dirs)
          .sort()
          .forEach((d) => {
            lines.push(`  drwxr-xr-x 2 root sys       4096B  ${d}/`);
          });
        files
          .sort((a, b) => a.name.localeCompare(b.name))
          .forEach((f) => {
            lines.push(`  -rw-r--r-- 1 root sys  ${f.size.toString().padStart(6, ' ')}B  ${f.name}`);
          });

        if (dirs.size === 0 && files.length === 0) {
          lines.push(`  (empty directory)`);
        }
        appendOutput(lines.join('\n'), 'info');
        break;
      }

      case 'cat':
      case 'view':
      case 'read': {
        if (!args[0]) {
          appendOutput('Usage: cat <filename>. Example: cat ' + (terminal.availableFiles[0]?.name || 'log.txt'), 'error');
          sound.playAccessDenied();
          break;
        }

        const req = args[0].trim().replace(/^\//, '');
        const reqLower = req.toLowerCase();

        // 1. Check relative to currentDir
        const targetPath = currentDir ? `${currentDir}/${req}` : req;
        let file = terminal.availableFiles.find(
          (f) => f.name.toLowerCase() === targetPath.toLowerCase()
        );

        // 2. If not found, check direct path match
        if (!file) {
          file = terminal.availableFiles.find(
            (f) => f.name.toLowerCase() === reqLower
          );
        }

        // 3. If still not found, check if filename matches any nested file
        if (!file) {
          const nestedMatch = terminal.availableFiles.find((f) =>
            f.name.toLowerCase().endsWith('/' + reqLower)
          );
          if (nestedMatch) {
            appendOutput(
              `cat: ${req}: No such file in current directory '/${currentDir || ''}'.\n[DECOY SECURITY NOTICE] File is nested inside subdirectories.\nUse 'cd' to navigate or specify full path: 'cat ${nestedMatch.name}'`,
              'warn'
            );
            sound.playAccessDenied();
            break;
          }
        }

        if (file) {
          appendOutput(`--- BEGIN [${file.name}] ---\n${file.content}\n--- END [${file.name}] ---`, 'info');

          // Trigger contextual discoveries & evidence logging
          if (file.name === 'transformer_log.txt') {
            onAddEvidence({
              id: 'EV-EXT-01',
              title: 'Perimeter Shift Access PIN',
              source: 'ELEC-AUX-01 Electrical Junction',
              category: 'CREDENTIAL',
              timestamp: '22:41:00',
              summary: 'Front entrance glass door shift keypad passcode: 4821',
              data: 'PIN: 4821'
            });
            appendOutput('[EVIDENCE ACQUIRED] Front entrance access code 4821 recorded in HUD log.', 'success');
          } else if (file.name === 'guest_wifi_leases.log') {
            onAddEvidence({
              id: 'EV-LOBBY-01',
              title: 'Exposed IoT Subnet Target',
              source: 'Lobby Reception Concierge Terminal',
              category: 'NETWORK',
              timestamp: '00:01:20',
              summary: 'Discovered unisolated aquarium smart controller on 192.168.40.15:8080.',
              data: 'IP: 192.168.40.15'
            });
            appendOutput('[EVIDENCE ACQUIRED] Suspicious IoT controller identified on internal subnet.', 'success');
          } else if (file.name.endsWith('hydra_config.json')) {
            onAddEvidence({
              id: 'EV-LOBBY-02',
              title: 'Service Corridor Interlock Code',
              source: 'HydraAqua Marine Tank Controller',
              category: 'CREDENTIAL',
              timestamp: '00:03:00',
              summary: 'Default credentials admin/aqu4m4r1n3! revealed Service Door code: SVC-7749 (nested in /arduino/esp32/)',
              data: 'CODE: SVC-7749'
            });
            appendOutput('[EVIDENCE ACQUIRED] Staff Service Corridor bypass code SVC-7749 recorded.', 'success');
          } else if (file.name === 'scada_relays.conf') {
            onAddEvidence({
              id: 'EV-SVC-01',
              title: 'SCADA Relay Mapping for SOC Blast Door',
              source: 'Facilities Workbench SCADA-ENG-02',
              category: 'SCADA',
              timestamp: '00:04:15',
              summary: 'Security Operations Center magnetic door controlled by RELAY_SOC_MAGLOCK_09.',
              data: 'RELAY: RELAY_SOC_MAGLOCK_09'
            });
            appendOutput('[EVIDENCE ACQUIRED] SCADA relay trigger command identified.', 'success');
          } else if (file.name === 'auth_tokens.db') {
            onAddEvidence({
              id: 'EV-SOC-01',
              title: 'Vault Emergency Recovery Key',
              source: 'Security Operations Center Master Console',
              category: 'CRYPTOGRAPHIC',
              timestamp: '00:07:44',
              summary: 'Emergency recovery key id_rsa_vault_emerg authorized to bypass Vault blast door.',
              data: 'KEY: id_rsa_vault_emerg'
            });
            appendOutput('[EVIDENCE ACQUIRED] Cryptographic vault recovery key acquired.', 'success');
          } else if (file.name === 'flag.enc') {
            appendOutput(`[FINAL TARGET EXTRACTED] Token: ${FINAL_FLAG}`, 'success');
          } else if (file.name === 'audit_payout.log') {
            onAddEvidence({
              id: 'EV-TELLER-01',
              title: 'Floor Teller Terminal Airgap Audit',
              source: terminal.name,
              category: 'NETWORK',
              timestamp: '00:02:10',
              summary: 'Audit confirms floor teller kiosks are strictly airgapped on commercial VLAN 40. Direct access to vault/SCADA is rejected by firewall.',
              data: 'STATUS: AIRGAPPED DECOY'
            });
            appendOutput('[EVIDENCE ACQUIRED] Kiosk isolation confirmed. Floor machines cannot access the vault.', 'warn');
          }
        } else {
          appendOutput(`cat: ${args[0]}: No such file or directory. Type 'ls' to view records.`, 'error');
          sound.playAccessDenied();
        }
        break;
      }

      case 'inspect':
        if (!args[0]) {
          appendOutput('Usage: inspect <component/ip>. Example: inspect aquarium or inspect 192.168.40.15', 'warn');
          break;
        }
        const target = args.join(' ').toLowerCase();
        if (target.includes('aquarium') || target.includes('192.168.40.15') || target.includes('tank')) {
          appendOutput(`
[INSPECTION RESULT]
Device: HydraAqua Marine Tank Controller v2.4
IP: 192.168.40.15 | Port 8080 (HTTP) & Port 23 (Telnet)
Vulnerability: Exposed unauthenticated configuration file 'hydra_config.json'
Access: Default credentials admin / aqu4m4r1n3!
`, 'success');
        } else if (target.includes('door') || target.includes('service')) {
          appendOutput('Magnetic interlock engaged. Requires maintenance PIN or building automation relay bypass.', 'warn');
        } else if (target.includes('core') || target.includes('vault') || target.includes('server')) {
          appendOutput('Vault Mainframe Core online. Quantum cryptographic storage active. Memory dump accessible.', 'info');
        } else {
          appendOutput(`inspect: Query returned normal status for ${args[0]}. No abnormal faults detected.`, 'info');
        }
        break;

      case 'map':
        appendOutput(`
========================================================================
ONYX HORIZON CASINO RESORT — CLASSIFIED NETWORK ARCHITECTURE
========================================================================
   [EXTERIOR PERIMETER]
       │ 10.10.1.0/24 (Junction RTU & Keypads)
       ▼
   [COMMERCIAL LOBBY]
       │ 192.168.10.0/24 (Guest WiFi, Concierge Desks)
       │ 192.168.40.0/24 (IoT Biosphere / Aquarium Subnet)
       ▼
   [RESTRICTED SERVICE CORRIDOR]
       │ 10.10.30.0/24 (Industrial Modbus / SCADA Relays)
       ▼
   [SECURITY OPERATIONS CENTER]
       │ 10.10.30.1 (Surveillance Grid & Firewall ACLs)
       ▼
   [AIR-GAPPED SERVER VAULT]
       • 10.10.99.100:2222 (BLACKSITE PRIMARY CORE MAINFRAME)
========================================================================
`, 'info');
        break;

      case 'records':
        const authFile = terminal.availableFiles.find(f => f.name.includes('log') || f.name.includes('db') || f.name.includes('conf'));
        if (authFile) {
          appendOutput(`--- QUERYING LOCAL AUDIT LEDGER ---\n${authFile.content}`, 'info');
        } else {
          appendOutput('No unencrypted audit records stored on this local node.', 'warn');
        }
        break;

      case 'scan':
      case 'ping':
        if (!args[0]) {
          appendOutput('Usage: scan <ip_address>. Example: scan 192.168.40.15', 'warn');
          break;
        }
        appendOutput(`Pinging ${args[0]} with 32 bytes of diagnostic telemetry:`, 'dim');
        appendOutput(`Reply from ${args[0]}: bytes=32 time=0.8ms TTL=64 [PORT 80, 502, 2222 OPEN]`, 'success');
        break;

      case 'override':
        if (terminal.id.startsWith('TERM-TELLER-')) {
          appendOutput(`
[ACCESS DENIED - PCI-DSS ISOLATION POLICY]
Source: ${terminal.name} [${terminal.ipAddress}]
Target: SCADA Relay Controller
REASON: Floor teller kiosks are completely airgapped from facilities engineering.
You cannot actuate building relays from this commercial kiosk.
`, 'error');
          sound.playAccessDenied();
          break;
        }
        // SCADA relay override
        const relayTarget = args[0]?.toUpperCase();
        const action = args[1]?.toUpperCase();
        if (relayTarget === 'RELAY_SOC_MAGLOCK_09' && action === 'OPEN') {
          appendOutput(`
[SCADA COMMAND EXECUTED]
ACTUATING: RELAY_SOC_MAGLOCK_09 -> STATE: OPEN (DISENGAGED)
HYDRAULIC PRESSURE DUMPED.
MAGNETIC INTERLOCK RELEASED: SECURITY OPERATIONS CENTER DOOR UNLOCKED.
`, 'success');
          onUnlockDoor('soc');
        } else {
          appendOutput(`Usage: override RELAY_SOC_MAGLOCK_09 OPEN. Invalid relay target or action.`, 'error');
          sound.playAccessDenied();
        }
        break;

      case 'mqtt':
        if (terminal.id.startsWith('TERM-TELLER-')) {
          appendOutput('[FIREWALL DROP] MQTT Broker connection denied from commercial floor kiosk.', 'error');
          sound.playAccessDenied();
          break;
        }
        if (trimmed.toLowerCase().includes('facility/relays/soc_door') && trimmed.toUpperCase().includes('OPEN')) {
          appendOutput(`[MQTT PUBLISH SUCCESS] facility/relays/soc_door -> OPEN. SOC Door Unlocked!`, 'success');
          onUnlockDoor('soc');
        } else {
          appendOutput('MQTT Broker: message syntax error. Check topic and payload.', 'error');
        }
        break;

      case 'connect':
      case 'ssh':
      case 'bypass-firewall':
        if (terminal.id.startsWith('TERM-TELLER-')) {
          appendOutput(`
[FIREWALL REJECT - PCI-DSS SECURITY FILTER]
Source: ${terminal.name} [${terminal.ipAddress}]
Destination: 10.10.99.100 (Restricted Server Vault)
RESULT: CONNECTION DROPPED (NO ROUTE TO HOST).
Commercial floor teller machines cannot access internal blacksite servers.
Seek an authorized physical administration terminal.
`, 'error');
          sound.playAccessDenied();
          break;
        }
        if (trimmed.includes('10.10.99.100') || trimmed.includes('rule 99') || trimmed.includes('id_rsa_vault_emerg')) {
          appendOutput(`
[CRYPTOGRAPHIC AUTHENTICATION VERIFIED]
KEY: id_rsa_vault_emerg (SHA256:v4uLt_K3y_99)
FIREWALL ACL #99: TRAFFIC PERMITTED
VAULT BLAST SHIELDS: DISENGAGING...
MAGNETIC AIRLOCK DEPRESSURIZED: SERVER VAULT DOOR UNLOCKED.
`, 'success');
          onUnlockDoor('vault');
        } else {
          appendOutput('Connection failed. Host unreachable or missing authorization key.', 'error');
          sound.playAccessDenied();
        }
        break;

      case 'decrypt':
        appendOutput(`
[QUANTUM DECRYPTION ENGINE]
TARGET: Cold-Storage Memory Buffer
ALGORITHM: AES-256-GCM / SHA-512
DECRYPTING... [████████████████████] 100%
RESULT:
${FINAL_FLAG}
`, 'success');
        break;

      case 'submit':
        if (!args[0]) {
          appendOutput('Usage: submit <flag_token>. Example: submit CTF{...}', 'error');
          break;
        }
        const res = onSubmitFlag(args[0]);
        if (res.success) {
          appendOutput(`[SYSTEM NOTIFICATION] ${res.message}`, 'success');
        } else {
          appendOutput(`[SYSTEM REJECTION] ${res.message}`, 'error');
        }
        break;

      case 'clear':
        setOutputLines([]);
        break;

      case 'exit':
      case 'quit':
        onClose();
        break;

      default:
        appendOutput(`Command '${cmd}' not recognized. Type 'help' for available commands.`, 'error');
        sound.playAccessDenied();
        break;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    sound.playKeyClick();
    if (e.key === 'Enter') {
      handleCommand(inputVal);
      setInputVal('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIdx);
        setInputVal(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIdx = historyIndex + 1;
        if (nextIdx >= history.length) {
          setHistoryIndex(-1);
          setInputVal('');
        } else {
          setHistoryIndex(nextIdx);
          setInputVal(history[nextIdx]);
        }
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl h-[85vh] max-h-[750px] bg-[#0c121e] border border-cyan-500/40 rounded-lg shadow-2xl flex flex-col overflow-hidden font-mono text-sm">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#080d16] border-b border-cyan-500/30 text-slate-200 select-none">
          <div className="flex items-center space-x-2">
            <TerminalIcon className="w-4 h-4 text-cyan-400" />
            <span className="font-semibold text-xs tracking-wider text-cyan-300">
              {terminal.name}
            </span>
          </div>
          <div className="flex items-center space-x-4 text-xs">
            <span className="hidden sm:inline text-slate-400 flex items-center gap-1">
              <Network className="w-3.5 h-3.5 text-cyan-500" /> {terminal.ipAddress}
            </span>
            <span className="hidden md:inline px-2 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/30 text-cyan-400 text-[10px]">
              {terminal.securityLevel}
            </span>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-red-400 hover:bg-red-950/40 p-1 rounded transition-colors"
              title="Close terminal (ESC)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Screen with Scanlines */}
        <div className="relative flex-1 p-4 overflow-y-auto space-y-2 bg-[#090e18] text-slate-300">
          <div className="absolute inset-0 scanlines pointer-events-none" />

          {outputLines.map((line, idx) => {
            let color = 'text-slate-300';
            if (line.type === 'error') color = 'text-red-400 font-semibold';
            if (line.type === 'success') color = 'text-emerald-400 font-semibold';
            if (line.type === 'warn') color = 'text-amber-400';
            if (line.type === 'dim') color = 'text-cyan-500/80';

            return (
              <pre
                key={idx}
                className={`whitespace-pre-wrap leading-relaxed font-mono text-xs sm:text-sm ${color}`}
              >
                {line.text}
              </pre>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Bar */}
        <div className="p-3 bg-[#080d16] border-t border-cyan-500/30 flex items-center space-x-2">
          <span className="text-cyan-400 font-bold select-none text-xs sm:text-sm flex items-center">
            blacksite@sys:{currentDir ? `/${currentDir}` : '~'}$&nbsp;
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type command ('help', 'ls', 'cat <file>', 'status')..."
            className="flex-1 bg-transparent border-none outline-none text-cyan-200 placeholder-slate-600 font-mono text-xs sm:text-sm"
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
          <button
            onClick={() => {
              handleCommand(inputVal);
              setInputVal('');
            }}
            className="px-3 py-1 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 rounded text-xs flex items-center gap-1 transition-all"
          >
            <span>SEND</span>
            <CornerDownLeft className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
