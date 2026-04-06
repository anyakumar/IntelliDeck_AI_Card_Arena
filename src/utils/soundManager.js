class SoundManager {
  constructor() {
    this.enabled = true;
    this.audioContext = null;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    try {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
    } catch (e) {
      console.warn('Web Audio API not supported');
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  play(type) {
    if (!this.enabled || !this.audioContext) return;
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }

    const now = this.audioContext.currentTime;

    switch (type) {
      case 'hover':
        // Soft tick — high, short, gentle
        this.playTone(1200, 0.04, 'sine', 0.025, now);
        break;
      case 'pickup':
        // Light pick-up sound
        this.playSweep(400, 800, 0.08, 'sine', 0.06, now);
        break;
      case 'play':
      case 'cardDrop':
        // Crisp snap — satisfying card placement
        this.playTone(600, 0.06, 'triangle', 0.1, now);
        this.playTone(800, 0.06, 'triangle', 0.07, now + 0.04);
        this.playNoise(0.06, 0.03, now);
        break;
      case 'invalid':
      case 'invalidMove':
        // Soft buzz — gentle disapproval
        this.playTone(180, 0.12, 'sine', 0.06, now);
        this.playTone(160, 0.12, 'sine', 0.05, now + 0.08);
        break;
      case 'draw':
        // Card draw — light whoosh
        this.playSweep(600, 300, 0.12, 'sine', 0.04, now);
        this.playNoise(0.1, 0.03, now);
        break;
      case 'cardDrag':
        // Light whoosh
        this.playSweep(300, 600, 0.15, 'sine', 0.03, now);
        break;
      case 'special':
        // Playful ascending tones
        this.playTone(523, 0.08, 'sine', 0.08, now);
        this.playTone(659, 0.08, 'sine', 0.07, now + 0.08);
        this.playTone(784, 0.12, 'sine', 0.06, now + 0.16);
        break;
      case 'skip':
        // Quick descending
        this.playTone(800, 0.06, 'sine', 0.08, now);
        this.playTone(500, 0.1, 'sine', 0.06, now + 0.06);
        break;
      case 'aiThinking':
        // Gentle pondering tones
        this.playTone(350, 0.06, 'sine', 0.03, now);
        this.playTone(420, 0.06, 'sine', 0.03, now + 0.1);
        this.playTone(350, 0.06, 'sine', 0.03, now + 0.2);
        break;
      case 'aiPlay':
        // AI plays — distinct but not jarring
        this.playTone(440, 0.06, 'triangle', 0.06, now);
        this.playTone(550, 0.06, 'triangle', 0.05, now + 0.05);
        break;
      case 'win':
        // Celebration melody — warm, ascending
        this.playMelody([523, 659, 784, 1047], 0.12, now);
        break;
      case 'lose':
        // Gentle defeat — descending
        this.playMelody([400, 350, 300, 250], 0.14, now);
        break;
      case 'colorChange':
        // Ascending chime
        this.playTone(440, 0.08, 'sine', 0.06, now);
        this.playTone(550, 0.08, 'sine', 0.06, now + 0.08);
        this.playTone(660, 0.08, 'sine', 0.06, now + 0.16);
        this.playTone(880, 0.12, 'sine', 0.06, now + 0.24);
        break;
      case 'shield':
        // Protective hum
        this.playTone(500, 0.12, 'sine', 0.05, now);
        this.playTone(700, 0.12, 'sine', 0.05, now + 0.08);
        break;
      case 'peek':
        // Quick curious notes
        this.playTone(900, 0.04, 'sine', 0.04, now);
        this.playTone(1100, 0.04, 'sine', 0.04, now + 0.06);
        break;
      case 'buttonClick':
        // Pop/click
        this.playTone(700, 0.04, 'sine', 0.08, now);
        this.playTone(900, 0.03, 'sine', 0.05, now + 0.03);
        break;
      case 'panelOpen':
        // Soft slide
        this.playSweep(300, 500, 0.15, 'sine', 0.03, now);
        break;
      case 'panelClose':
        // Reverse slide
        this.playSweep(500, 300, 0.15, 'sine', 0.03, now);
        break;
      default:
        break;
    }
  }

  playTone(frequency, duration, type = 'sine', volume = 0.1, startTime = 0) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = type;

    gainNode.gain.setValueAtTime(volume, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  }

  playSweep(startFreq, endFreq, duration, type = 'sine', volume = 0.1, startTime = 0) {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.frequency.setValueAtTime(startFreq, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
    oscillator.type = type;

    gainNode.gain.setValueAtTime(volume, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    oscillator.start(startTime);
    oscillator.stop(startTime + duration);
  }

  playNoise(duration, volume = 0.05, startTime = 0) {
    const bufferSize = this.audioContext.sampleRate * duration;
    const buffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = this.audioContext.createBufferSource();
    source.buffer = buffer;

    const gainNode = this.audioContext.createGain();
    const filter = this.audioContext.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1200;

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    gainNode.gain.setValueAtTime(volume, startTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    source.start(startTime);
    source.stop(startTime + duration);
  }

  playMelody(notes, noteDuration, startTime = 0) {
    notes.forEach((freq, i) => {
      this.playTone(freq, noteDuration, 'sine', 0.06, startTime + i * noteDuration * 1.4);
      this.playTone(freq * 0.5, noteDuration, 'sine', 0.03, startTime + i * noteDuration * 1.4);
    });
  }
}

export const soundManager = new SoundManager();
