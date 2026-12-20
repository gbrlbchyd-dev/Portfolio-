/**
 * Zero-dependency Web Audio API engine for an original cozy retro starting-town
 * chiptune loop (F major, 96 BPM, 8 bars). Also supports an optional drop-in
 * user-supplied audio file via BGM_SRC in src/data/projects.ts.
 */

// Equal-temperament frequencies (Hz) for F major palette
const NOTE_HZ = {
  _: 0,
  // Bass (octave 2-3)
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  // Harmony / Arpeggio (octave 3-4)
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  // Lead melody (octave 4-5)
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
} as const;

type NoteName = keyof typeof NOTE_HZ;

const BPM = 96;
const EIGHTH_SEC = 60 / BPM / 2; // 0.3125s per step
const TOTAL_STEPS = 64; // 8 bars * 8 eighth-notes
const LOOKAHEAD_SEC = 0.28;
const SCHEDULER_INTERVAL_MS = 110;
const MASTER_VOLUME = 0.085;

// Original 8-bar cozy hometown melody (64 eighth-note steps)
// Chord progression: Fmaj7 | C/E | Dm7 | Am7 | Bbmaj7 | F/A | Gm7 | C7
const LEAD_NOTES: readonly NoteName[] = [
  // Bar 1 (Fmaj7)
  'A4', 'C5', 'F5', '_', 'E5', 'C5', 'A4', '_',
  // Bar 2 (C/E)
  'G4', 'C5', 'E5', '_', 'D5', 'C5', 'G4', '_',
  // Bar 3 (Dm7)
  'F4', 'A4', 'D5', '_', 'C5', 'A4', 'F4', '_',
  // Bar 4 (Am7)
  'E4', 'G4', 'C5', '_', 'A4', '_', 'G4', '_',
  // Bar 5 (Bbmaj7)
  'F4', 'Bb4', 'D5', '_', 'F5', 'D5', 'Bb4', '_',
  // Bar 6 (F/A)
  'A4', 'C5', 'F5', '_', 'C5', 'A4', 'F4', '_',
  // Bar 7 (Gm7)
  'G4', 'Bb4', 'D5', '_', 'F5', 'D5', 'C5', 'Bb4',
  // Bar 8 (C7)
  'C5', 'E5', 'G5', '_', 'E5', 'D5', 'C5', '_',
];

// Gentle rolling chord arpeggio (64 eighth-note steps)
const ARP_NOTES: readonly NoteName[] = [
  // Bar 1 (Fmaj7)
  'F3', 'A3', 'C4', 'E4', 'C4', 'A3', 'F3', 'A3',
  // Bar 2 (C/E)
  'E3', 'G3', 'C4', 'E4', 'C4', 'G3', 'E3', 'G3',
  // Bar 3 (Dm7)
  'D3', 'F3', 'A3', 'C4', 'A3', 'F3', 'D3', 'F3',
  // Bar 4 (Am7)
  'A3', 'C4', 'E4', 'G4', 'E4', 'C4', 'A3', 'C4',
  // Bar 5 (Bbmaj7)
  'Bb3', 'D4', 'F4', 'A4', 'F4', 'D4', 'Bb3', 'D4',
  // Bar 6 (F/A)
  'A3', 'C4', 'F4', 'A4', 'F4', 'C4', 'A3', 'C4',
  // Bar 7 (Gm7)
  'G3', 'Bb3', 'D4', 'F4', 'D4', 'Bb3', 'G3', 'Bb3',
  // Bar 8 (C7)
  'C4', 'E4', 'G4', 'Bb4', 'G4', 'E4', 'C4', 'E4',
];

// Root bassline (changes on beat 1 & beat 3 of each bar)
const BASS_NOTES: readonly NoteName[] = [
  'F2', '_', '_', '_', 'C3', '_', '_', '_',
  'E3', '_', '_', '_', 'C3', '_', '_', '_',
  'D3', '_', '_', '_', 'A2', '_', '_', '_',
  'A2', '_', '_', '_', 'E3', '_', '_', '_',
  'Bb2', '_', '_', '_', 'F2', '_', '_', '_',
  'A2', '_', '_', '_', 'F2', '_', '_', '_',
  'G2', '_', '_', '_', 'D3', '_', '_', '_',
  'C3', '_', '_', '_', 'G2', '_', '_', '_',
];

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  const win = window as Window & { webkitAudioContext?: typeof AudioContext };
  return window.AudioContext ?? win.webkitAudioContext ?? null;
}

export class ChiptuneBgmEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private arpFilter: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private nextNoteTime = 0;
  private step = 0;
  private running = false;
  private audioEl: HTMLAudioElement | null = null;
  private readonly customSrc: string;

  constructor(customSrc: string) {
    this.customSrc = customSrc.trim();
  }

  private isUsingCustomAudio(): boolean {
    return this.customSrc.length > 0;
  }

  private ensureSynthGraph(): AudioContext | null {
    const AudioCtx = getAudioContextConstructor();
    if (!AudioCtx) return null;

    if (!this.ctx || this.ctx.state === 'closed') {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Gentle low-pass filter softens the pulse arpeggio for cozy warmth
      this.arpFilter = this.ctx.createBiquadFilter();
      this.arpFilter.type = 'lowpass';
      this.arpFilter.frequency.setValueAtTime(1150, this.ctx.currentTime);
      this.arpFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);
      this.arpFilter.connect(this.masterGain);
    }

    return this.ctx;
  }

  private scheduleTone(
    ctx: AudioContext,
    target: AudioNode,
    type: OscillatorType,
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
  ): void {
    if (freq <= 0) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(target);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private scheduleStep(stepIndex: number, startTime: number): void {
    if (!this.ctx || !this.masterGain || !this.arpFilter) return;

    const lead = NOTE_HZ[LEAD_NOTES[stepIndex]];
    const arp = NOTE_HZ[ARP_NOTES[stepIndex]];
    const bass = NOTE_HZ[BASS_NOTES[stepIndex]];

    if (lead > 0) {
      this.scheduleTone(
        this.ctx,
        this.masterGain,
        'triangle',
        lead,
        startTime,
        EIGHTH_SEC * 1.45,
        0.55,
      );
    }

    if (arp > 0) {
      this.scheduleTone(
        this.ctx,
        this.arpFilter,
        'square',
        arp,
        startTime,
        EIGHTH_SEC * 0.9,
        0.14,
      );
    }

    if (bass > 0) {
      this.scheduleTone(
        this.ctx,
        this.masterGain,
        'triangle',
        bass,
        startTime,
        EIGHTH_SEC * 3.4,
        0.52,
      );
    }
  }

  private tick = (): void => {
    if (!this.running || !this.ctx) return;
    while (this.nextNoteTime < this.ctx.currentTime + LOOKAHEAD_SEC) {
      this.scheduleStep(this.step, this.nextNoteTime);
      this.nextNoteTime += EIGHTH_SEC;
      this.step = (this.step + 1) % TOTAL_STEPS;
    }
  };

  start(): void {
    if (this.running) return;
    this.running = true;

    try {
      if (this.isUsingCustomAudio()) {
        if (!this.audioEl) {
          this.audioEl = new Audio(this.customSrc);
          this.audioEl.loop = true;
          this.audioEl.preload = 'none';
          this.audioEl.volume = 0.25;
        }
        void this.audioEl.play().catch(() => {
          // Ignore autoplay rejections cleanly
        });
        return;
      }

      const ctx = this.ensureSynthGraph();
      if (!ctx || !this.masterGain) {
        this.running = false;
        return;
      }

      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.0001),
        now,
      );
      this.masterGain.gain.linearRampToValueAtTime(MASTER_VOLUME, now + 0.18);

      this.nextNoteTime = now + 0.04;
      this.tick();
      this.timerId = window.setInterval(this.tick, SCHEDULER_INTERVAL_MS);
    } catch {
      this.running = false;
    }
  }

  pause(): void {
    if (!this.running) return;
    this.running = false;

    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }

    if (this.audioEl) {
      this.audioEl.pause();
    }

    if (this.ctx && this.masterGain && this.ctx.state !== 'closed') {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(
        Math.max(this.masterGain.gain.value, 0.0001),
        now,
      );
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.08);
    }
  }

  stop(): void {
    this.pause();
    this.step = 0;
    if (this.audioEl) {
      this.audioEl.currentTime = 0;
    }
  }

  dispose(): void {
    this.stop();
    if (this.audioEl) {
      this.audioEl.src = '';
      this.audioEl = null;
    }
    if (this.ctx && this.ctx.state !== 'closed') {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.arpFilter = null;
    }
  }
}
