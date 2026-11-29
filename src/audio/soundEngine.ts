// BLACKSITE: 20 — Synthesized Web Audio Engine
// Self-contained, zero-external-dependencies procedural sound generator

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private bgmAudio: HTMLAudioElement | null = null;
  private isAmbientPlaying: boolean = false;
  private lastFootstepTime: number = 0;

  constructor() {
    // Check localStorage for saved sound preference
    const saved = localStorage.getItem('blacksite_muted');
    if (saved !== null) {
      this.isMuted = saved === 'true';
    }
  }

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    localStorage.setItem('blacksite_muted', String(this.isMuted));
    if (this.bgmAudio) {
      this.bgmAudio.volume = this.isMuted ? 0 : 0.40;
      if (!this.isMuted && this.bgmAudio.paused) {
        this.bgmAudio.play().then(() => {
          this.isAmbientPlaying = true;
        }).catch(() => {});
      }
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    localStorage.setItem('blacksite_muted', String(this.isMuted));
    if (this.bgmAudio) {
      this.bgmAudio.volume = this.isMuted ? 0 : 0.40;
    }
  }

  // Background Soundtrack (Custom uploaded casino lounge track, replacing default drone)
  public startAmbient() {
    this.initContext();

    if (!this.bgmAudio) {
      this.bgmAudio = new Audio('/casino_bgm.mp3');
      this.bgmAudio.loop = true;
      this.bgmAudio.preload = 'auto';
    }

    this.bgmAudio.volume = this.isMuted ? 0 : 0.40;

    const playPromise = this.bgmAudio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.isAmbientPlaying = true;
        })
        .catch(() => {
          // If browser blocked autoplay before user interaction, resume on next click/key
          const onFirstInteraction = () => {
            if (this.bgmAudio) {
              this.bgmAudio.volume = this.isMuted ? 0 : 0.40;
              this.bgmAudio.play().then(() => {
                this.isAmbientPlaying = true;
              }).catch(() => {});
            }
            window.removeEventListener('click', onFirstInteraction);
            window.removeEventListener('keydown', onFirstInteraction);
          };
          window.addEventListener('click', onFirstInteraction, { once: true });
          window.addEventListener('keydown', onFirstInteraction, { once: true });
        });
    }
  }

  public stopAmbient() {
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.isAmbientPlaying = false;
    }
  }

  // Realistic footstep sound: soft filtered click & low tap
  public playFootstep() {
    if (this.isMuted) return;
    const now = Date.now();
    if (now - this.lastFootstepTime < 320) return; // Prevent spamming
    this.lastFootstepTime = now;

    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(80 + Math.random() * 20, t);
      osc.frequency.exponentialRampToValueAtTime(30, t + 0.08);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220, t);

      gain.gain.setValueAtTime(0.06, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.09);
    } catch {
      // safe fallback
    }
  }

  // Terminal keystroke click
  public playKeyClick() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(1400 + Math.random() * 300, t);
      osc.frequency.exponentialRampToValueAtTime(400, t + 0.02);

      gain.gain.setValueAtTime(0.025, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.02);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.025);
    } catch {
      // safe
    }
  }

  // Terminal command execution / success beep
  public playTerminalSuccess() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, t); // D5
      osc.frequency.setValueAtTime(880, t + 0.07); // A5

      gain.gain.setValueAtTime(0.05, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.23);
    } catch {
      // safe
    }
  }

  // Access denied / invalid input buzzer
  public playAccessDenied() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, t);
      osc.frequency.setValueAtTime(110, t + 0.1);

      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(t);
      osc.stop(t + 0.26);
    } catch {
      // safe
    }
  }

  // Door unlock / pneumatic hydraulic hiss
  public playDoorUnlock() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const t = this.ctx.currentTime;

      // Heavy magnetic solenoid thud
      const thudOsc = this.ctx.createOscillator();
      const thudGain = this.ctx.createGain();
      thudOsc.type = 'sine';
      thudOsc.frequency.setValueAtTime(140, t);
      thudOsc.frequency.exponentialRampToValueAtTime(45, t + 0.15);
      thudGain.gain.setValueAtTime(0.12, t);
      thudGain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      thudOsc.connect(thudGain);
      thudGain.connect(this.ctx.destination);
      thudOsc.start(t);
      thudOsc.stop(t + 0.2);

      // Pneumatic hiss
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.4);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1200, t);
      filter.frequency.exponentialRampToValueAtTime(400, t + 0.35);

      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, t);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.ctx.destination);
      noise.start(t);
    } catch {
      // safe
    }
  }

  // Evidence / Clue discovery notification chime
  public playDiscoveryChime() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        if (!this.ctx) return;
        const t = this.ctx.currentTime + i * 0.06;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.04, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + 0.26);
      });
    } catch {
      // safe
    }
  }

  // Mission Complete / Victory Fanfare
  public playVictoryFanfare() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      const chord = [
        { freq: 440.0, time: 0.0, dur: 0.4 },   // A4
        { freq: 554.37, time: 0.1, dur: 0.4 },  // C#5
        { freq: 659.25, time: 0.2, dur: 0.5 },  // E5
        { freq: 880.0, time: 0.35, dur: 1.2 },  // A5
        { freq: 1108.73, time: 0.4, dur: 1.2 }, // C#6
        { freq: 1318.51, time: 0.45, dur: 1.5 } // E6
      ];

      chord.forEach(({ freq, time, dur }) => {
        if (!this.ctx) return;
        const t = this.ctx.currentTime + time;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);

        gain.gain.setValueAtTime(0.08, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + dur + 0.05);
      });
    } catch {
      // safe
    }
  }

  // Time Expired / Mission Failure Alarm
  public playFailureAlarm() {
    if (this.isMuted) return;
    this.initContext();
    if (!this.ctx) return;

    try {
      for (let i = 0; i < 3; i++) {
        const t = this.ctx.currentTime + i * 0.35;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(320, t);
        osc.frequency.exponentialRampToValueAtTime(160, t + 0.28);

        gain.gain.setValueAtTime(0.1, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(t);
        osc.stop(t + 0.32);
      }
    } catch {
      // safe
    }
  }
}

export const sound = new SoundEngine();
