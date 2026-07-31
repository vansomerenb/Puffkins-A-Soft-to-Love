/**
 * Soft procedural audio using Web Audio API.
 * No external assets required — whimsical tones for kids.
 */

type SfxName =
  | 'tap'
  | 'pop'
  | 'hatch'
  | 'merge'
  | 'feed'
  | 'happy'
  | 'coin'
  | 'star'
  | 'whoosh'
  | 'success'
  | 'sparkle'
  | 'dress'
  | 'soft'
  | 'bounce'
  | 'gift';

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicNodes: OscillatorNode[] = [];
  private musicInterval: number | null = null;
  private muted = false;
  private musicVol = 0.45;
  private sfxVol = 0.7;
  private musicPlaying = false;
  private areaTheme: string = 'main';

  private ensure() {
    if (this.ctx) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 1;
    this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = this.musicVol;
    this.musicGain.connect(this.master);
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = this.sfxVol;
    this.sfxGain.connect(this.master);
  }

  async unlock() {
    this.ensure();
    if (this.ctx?.state === 'suspended') {
      await this.ctx.resume();
    }
  }

  setMuted(m: boolean) {
    this.muted = m;
    this.ensure();
    if (this.master) this.master.gain.value = m ? 0 : 1;
  }

  setMusicVolume(v: number) {
    this.musicVol = v;
    if (this.musicGain) this.musicGain.gain.value = v;
  }

  setSfxVolume(v: number) {
    this.sfxVol = v;
    if (this.sfxGain) this.sfxGain.gain.value = v;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    gain = 0.15,
    dest: 'sfx' | 'music' = 'sfx',
    delay = 0,
  ) {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx || !this.sfxGain || !this.musicGain) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(g);
    g.connect(dest === 'music' ? this.musicGain : this.sfxGain);
    osc.start(t0);
    osc.stop(t0 + duration + 0.05);
  }

  play(name: SfxName) {
    if (this.muted) return;
    switch (name) {
      case 'tap':
        this.tone(520, 0.08, 'sine', 0.08);
        break;
      case 'pop':
        this.tone(400, 0.1, 'triangle', 0.12);
        this.tone(700, 0.08, 'sine', 0.08, 'sfx', 0.04);
        break;
      case 'hatch':
        [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.2, 'sine', 0.1, 'sfx', i * 0.1));
        break;
      case 'merge':
        [330, 392, 494, 587, 740, 880, 1046].forEach((f, i) =>
          this.tone(f, 0.28, 'triangle', 0.085, 'sfx', i * 0.14),
        );
        [523, 659, 784].forEach((f, i) => this.tone(f, 0.2, 'sine', 0.05, 'sfx', 0.9 + i * 0.1));
        break;
      case 'feed':
        this.tone(350, 0.12, 'sine', 0.1);
        this.tone(480, 0.15, 'sine', 0.08, 'sfx', 0.08);
        break;
      case 'happy':
        this.tone(659, 0.12, 'sine', 0.1);
        this.tone(880, 0.15, 'sine', 0.1, 'sfx', 0.1);
        break;
      case 'coin':
        this.tone(880, 0.08, 'square', 0.06);
        this.tone(1175, 0.12, 'square', 0.05, 'sfx', 0.06);
        break;
      case 'star':
        [784, 988, 1175].forEach((f, i) => this.tone(f, 0.18, 'sine', 0.08, 'sfx', i * 0.08));
        break;
      case 'whoosh':
        this.tone(200, 0.25, 'sawtooth', 0.04);
        this.tone(120, 0.3, 'sine', 0.05, 'sfx', 0.05);
        break;
      case 'success':
        [523, 659, 784, 1046].forEach((f, i) => this.tone(f, 0.22, 'triangle', 0.1, 'sfx', i * 0.09));
        break;
      case 'sparkle':
        this.tone(1200 + Math.random() * 400, 0.15, 'sine', 0.06);
        break;
      case 'dress':
        this.tone(600, 0.1, 'triangle', 0.08);
        this.tone(900, 0.12, 'sine', 0.07, 'sfx', 0.07);
        break;
      case 'soft':
        this.tone(300, 0.2, 'sine', 0.06);
        break;
      case 'bounce':
        this.tone(280, 0.1, 'triangle', 0.08);
        this.tone(420, 0.08, 'sine', 0.06, 'sfx', 0.05);
        break;
      case 'gift':
        [440, 554, 659, 880].forEach((f, i) => this.tone(f, 0.2, 'sine', 0.09, 'sfx', i * 0.1));
        break;
    }
  }

  /** Soft looping arpeggio music that changes by area */
  startMusic(area: string = 'main') {
    this.areaTheme = area;
    if (this.musicPlaying) {
      this.stopMusic();
    }
    this.ensure();
    this.musicPlaying = true;
    this.scheduleMusicLoop();
  }

  private scheduleMusicLoop() {
    if (!this.musicPlaying || this.muted) return;
    // Gentler, more lullaby-like arpeggios per area
    const themes: Record<string, number[]> = {
      main: [262, 330, 392, 494, 523, 494, 392, 330],
      beach: [294, 349, 440, 523, 587, 523, 440, 349],
      garden: [330, 392, 494, 587, 659, 587, 494, 392],
      cafe: [349, 415, 523, 622, 698, 622, 523, 415],
      night: [196, 247, 294, 370, 392, 370, 294, 247],
      play: [392, 494, 587, 698, 784, 698, 587, 494],
    };
    const notes = themes[this.areaTheme] ?? themes.main;
    let i = 0;
    const beat = () => {
      if (!this.musicPlaying || this.muted) return;
      const n = notes[i % notes.length];
      // Soft pad-like attack
      this.tone(n, 0.42, 'sine', 0.038, 'music');
      this.tone(n * 1.5, 0.36, 'triangle', 0.016, 'music', 0.03);
      // Occasional sparkle high note
      if (i % 4 === 3) {
        this.tone(n * 2, 0.2, 'sine', 0.018, 'music', 0.08);
      }
      i++;
    };
    beat();
    this.musicInterval = window.setInterval(beat, 520);
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    this.musicNodes.forEach((n) => {
      try {
        n.stop();
      } catch {
        /* ignore */
      }
    });
    this.musicNodes = [];
  }

  setAreaTheme(area: string) {
    const map: Record<string, string> = {
      'main-room': 'main',
      beach: 'beach',
      garden: 'garden',
      cafe: 'cafe',
      observatory: 'night',
      'toy-shop': 'play',
      'cat-playground': 'play',
    };
    const theme = map[area] ?? 'main';
    if (theme !== this.areaTheme) {
      this.startMusic(theme);
    }
  }
}

export const audio = new AudioEngine();
