// Gentle Web Audio API sound engine designed to avoid shrill or startling frequencies

class GentleSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private ambientTimer: number | null = null;
  private ambientActive = false;
  private sfxMuted = false;
  private volume = 0.35;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  public setSfxMuted(muted: boolean) {
    this.sfxMuted = muted;
  }

  public playTone(freq: number, duration = 0.45, type: OscillatorType = 'sine', gainScale = 0.25) {
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    // Smooth soft attack & release to prevent any clicks or harshness
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(gainScale, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  public playSoftClick() {
    this.playTone(392, 0.16, 'sine', 0.16);
  }

  public playMatch() {
    this.playTone(523.25, 0.28, 'sine', 0.18);
    setTimeout(() => this.playTone(659.25, 0.38, 'sine', 0.18), 110);
  }

  public playSuccess() {
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.45, 'triangle', 0.16), idx * 130);
    });
  }

  public playGentleCue(high = true) {
    this.playTone(high ? 440 : 293.66, 0.4, 'sine', 0.18);
  }

  // Calm pentatonic C-major notes for Rhythm & Sound Studio
  public playKalimbaNote(index: number) {
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const freq = scale[index % scale.length];
    this.playTone(freq, 0.55, 'sine', 0.24);
  }

  public playTrainWhistle() {
    // Soft flute-like "piuí!" steam train whistle (two gentle harmonies, never shrill)
    this.playTone(392.0, 0.26, 'triangle', 0.14);
    this.playTone(493.88, 0.26, 'sine', 0.1);
    setTimeout(() => {
      this.playTone(392.0, 0.42, 'triangle', 0.14);
      this.playTone(523.25, 0.42, 'sine', 0.12);
    }, 240);
  }

  public playNatureHarp() {
    // Soft harp arpeggio + gentle bird song
    const harp = [329.63, 392.0, 493.88, 659.25];
    harp.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.55, 'sine', 0.14), idx * 95);
    });
    setTimeout(() => this.playTone(783.99, 0.18, 'sine', 0.09), 460);
    setTimeout(() => this.playTone(880.0, 0.24, 'sine', 0.09), 610);
  }

  public playOrbitalChime() {
    const cosmic = [293.66, 440.0, 587.33, 659.25];
    cosmic.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.65, 'sine', 0.13), idx * 120);
    });
  }

  public playMusicChord() {
    const chord = [261.63, 329.63, 392.0, 523.25];
    chord.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.7, 'triangle', 0.12), idx * 75);
    });
  }

  public playCarRaceCue() {
    // Playful smooth low engine glide + soft checkered-flag chime (never used if sound-sensitive!)
    if (this.sfxMuted) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(195, now + 0.38);
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.5);
    setTimeout(() => this.playTone(523.25, 0.25, 'sine', 0.15), 260);
    setTimeout(() => this.playTone(659.25, 0.35, 'sine', 0.16), 390);
  }

  public playThemeSound(themeId: string, isSoundSensitive = false) {
    // Strictly respect sound sensitivity — especially for Carros racing sounds
    if (isSoundSensitive) return;
    switch (themeId) {
      case 'trem':
        this.playTrainWhistle();
        break;
      case 'floresta':
      case 'plantas':
      case 'flores':
        this.playNatureHarp();
        break;
      case 'espaco':
      case 'planetas':
        this.playOrbitalChime();
        break;
      case 'musicas':
        this.playMusicChord();
        break;
      case 'carros':
        this.playCarRaceCue();
        break;
      default:
        this.playSuccess();
        break;
    }
  }

  public startAmbientMusic() {
    if (this.ambientActive) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.ambientActive = true;

    const lullabyChords = [
      [261.63, 329.63, 392.0], // Cmaj
      [220.0, 261.63, 329.63], // Am
      [174.61, 220.0, 261.63], // Fmaj
      [196.0, 246.94, 293.66], // G
    ];
    let step = 0;

    const playChord = () => {
      if (!this.ambientActive) return;
      const c = this.ensureContext();
      if (!c || !this.masterGain) return;
      const chord = lullabyChords[step % lullabyChords.length];
      step += 1;

      chord.forEach((freq, i) => {
        const now = c.currentTime + i * 0.28;
        const osc = c.createOscillator();
        const env = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        env.gain.setValueAtTime(0.001, now);
        env.gain.linearRampToValueAtTime(0.065, now + 0.8);
        env.gain.exponentialRampToValueAtTime(0.001, now + 3.4);
        osc.connect(env);
        env.connect(this.masterGain!);
        osc.start(now);
        osc.stop(now + 3.5);
      });
    };

    playChord();
    this.ambientTimer = window.setInterval(playChord, 3800);
  }

  public stopAmbientMusic() {
    this.ambientActive = false;
    if (this.ambientTimer !== null) {
      window.clearInterval(this.ambientTimer);
      this.ambientTimer = null;
    }
  }
}

export const soundEngine = new GentleSoundEngine();
