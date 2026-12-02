let audioContext;

const GAME_SOUNDS = {
  'love-exe': { frequency: 520, type: 'square' },
  runner: { frequency: 660, type: 'triangle' },
  'mystery-capsule': { frequency: 740, type: 'sine' },
  'typing-heist': { frequency: 440, type: 'square' },
  button: { frequency: 880, type: 'sine' },
  canvas: { frequency: 580, type: 'triangle' },
};

export function playGameSound(slug) {
  if (typeof window === 'undefined') return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  audioContext ??= new AudioContextClass();
  const sound = GAME_SOUNDS[slug] || { frequency: 600, type: 'sine' };

  const playTone = () => {
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = sound.type;
    oscillator.frequency.setValueAtTime(sound.frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(sound.frequency * 1.18, now + 0.06);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.15);
  };

  if (audioContext.state === 'suspended') {
    audioContext.resume().then(playTone).catch(error => {
      console.error('Tidak dapat mengaktifkan audio game:', error);
    });
    return;
  }

  playTone();
}
