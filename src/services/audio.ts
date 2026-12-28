import type { ProfileSettings } from '../types';

export class AudioService {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private ambientOscs: OscillatorNode[] = [];
  private ambientStarted = false;
  private settings: ProfileSettings;

  constructor(settings: ProfileSettings) {
    this.settings = settings;
  }

  public updateSettings(settings: ProfileSettings): void {
    this.settings = settings;
    if (!this.ctx || !this.masterGain || !this.sfxGain || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const master = settings.muted ? 0 : settings.masterVolume;
    this.masterGain.gain.setTargetAtTime(master, now, 0.04);
    this.sfxGain.gain.setTargetAtTime(settings.sfxVolume, now, 0.04);
    this.musicGain.gain.setTargetAtTime(settings.musicVolume * 0.14, now, 0.08);
  }

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain.connect(this.masterGain);
      this.musicGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
      this.updateSettings(this.settings);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.ambientStarted) {
      this.startAmbient();
    }
  }

  private startAmbient(): void {
    if (!this.ctx || !this.musicGain || this.ambientStarted) return;
    this.ambientStarted = true;
    const freqs = [110, 164.81, 220];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.musicGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      filter.type = 'lowpass';
      filter.frequency.value = 340 + idx * 120;
      g.gain.value = idx === 0 ? 0.35 : 0.14;
      osc.connect(filter);
      filter.connect(g);
      g.connect(this.musicGain);
      osc.start();
      this.ambientOscs.push(osc);
    });
  }

  private tone(
    freqStart: number,
    freqEnd: number,
    duration: number,
    type: OscillatorType = 'sine',
    gainPeak = 0.16,
    delay = 0
  ): void {
    if (!this.ctx || !this.sfxGain || this.settings.muted) return;
    if (this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick(): void { this.tone(520, 680, 0.06, 'triangle', 0.08); }
  public playJump(): void { this.tone(240, 520, 0.14, 'triangle', 0.12); }
  public playLand(): void { this.tone(130, 65, 0.08, 'sine', 0.1); }
  public playDash(): void { this.tone(620, 190, 0.16, 'sawtooth', 0.09); }
  public playStep(): void { this.tone(190, 130, 0.04, 'triangle', 0.04); }
  public playPortal(): void {
    this.tone(330, 660, 0.28, 'sine', 0.12);
    this.tone(495, 990, 0.34, 'triangle', 0.08, 0.06);
  }
  public playPhase(): void {
    this.tone(420, 630, 0.12, 'square', 0.05);
    this.tone(280, 560, 0.16, 'sine', 0.08, 0.04);
  }
  public playPickup(): void {
    this.tone(660, 880, 0.1, 'triangle', 0.12);
    this.tone(990, 1320, 0.18, 'sine', 0.1, 0.06);
  }
  public playSwitch(): void { this.tone(392, 587, 0.12, 'triangle', 0.1); }
  public playGate(): void { this.tone(220, 330, 0.22, 'sawtooth', 0.06); }
  public playInvalid(): void { this.tone(160, 110, 0.12, 'sawtooth', 0.07); }
  public playDrop(): void { this.tone(180, 90, 0.09, 'triangle', 0.1); }
  public playClear(count: number): void {
    const base = 440 + Math.min(count, 4) * 60;
    this.tone(base, base * 1.25, 0.14, 'triangle', 0.14);
    this.tone(base * 1.5, base * 2, 0.24, 'sine', 0.12, 0.08);
  }
  public playVictory(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.tone(n, n, 0.26, 'triangle', 0.12, i * 0.09));
  }
  public playRestore(): void {
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.tone(n, n * 1.01, 0.45, 'sine', 0.11, i * 0.08));
  }
}
