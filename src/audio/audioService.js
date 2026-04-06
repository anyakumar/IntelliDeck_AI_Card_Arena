import * as Tone from 'tone';

class AudioService {
  constructor() {
    this.synth = null;
    this.noise = null;
    this.initialized = false;
    this.isMuted = false;
  }

  async init() {
    if (this.initialized) return;
    await Tone.start();
    
    // Melodic Synth for UI and Plays
    this.synth = new Tone.PolySynth(Tone.Synth).toDestination();
    this.synth.set({
      envelope: { attack: 0.01, decay: 0.1, sustain: 0.1, release: 0.5 },
      oscillator: { type: 'sine' } // Soft pastel sound
    });

    // Noise Synth for Drags/Whooshes
    this.noise = new Tone.NoiseSynth({
        noise: { type: 'pink' },
        envelope: { attack: 0.05, decay: 0.1, sustain: 0 }
    }).toDestination();
    this.noise.volume.value = -15;

    // AI Beep Synth
    this.beepSynth = new Tone.Synth({
        oscillator: { type: 'square' },
        envelope: { attack: 0.01, decay: 0.05, sustain: 0, release: 0.05}
    }).toDestination();
    this.beepSynth.volume.value = -20;

    this.initialized = true;
  }

  toggleMute() {
      this.isMuted = !this.isMuted;
      Tone.Destination.mute = this.isMuted;
      return this.isMuted;
  }

  playHover() {
    if (!this.initialized || this.isMuted) return;
    this.synth.triggerAttackRelease("C6", "32n", undefined, 0.2);
  }

  playDragStart() {
    if (!this.initialized || this.isMuted) return;
    this.noise.triggerAttackRelease("16n");
  }

  playDropSnap() {
    if (!this.initialized || this.isMuted) return;
    this.synth.triggerAttackRelease(["E5", "G5"], "16n", undefined, 0.4);
  }

  playInvalid() {
    if (!this.initialized || this.isMuted) return;
    this.synth.triggerAttackRelease(["C3", "D#3"], "8n", undefined, 0.5);
  }

  playDraw() {
      if (!this.initialized || this.isMuted) return;
      this.noise.triggerAttackRelease("8n");
      setTimeout(() => this.synth.triggerAttackRelease("C5", "16n"), 50);
  }

  playSpecial() {
    if (!this.initialized || this.isMuted) return;
    const now = Tone.now();
    this.synth.triggerAttackRelease("C5", "16n", now);
    this.synth.triggerAttackRelease("E5", "16n", now + 0.1);
    this.synth.triggerAttackRelease("G5", "8n", now + 0.2);
  }

  playAIThinking() {
      if (!this.initialized || this.isMuted) return;
      this.beepSynth.triggerAttackRelease("C6", "64n");
  }

  playWin() {
      if (!this.initialized || this.isMuted) return;
      const now = Tone.now();
      ['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'C6'].forEach((note, i) => {
          this.synth.triggerAttackRelease(note, "8n", now + i * 0.1);
      });
  }
}

export const audioService = new AudioService();
