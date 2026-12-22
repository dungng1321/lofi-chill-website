let context: AudioContext | undefined;

// Browsers only allow sound after a click, so call this from a click handler
export const unlockChime = () => {
  if (!window.AudioContext) return;
  context = context || new AudioContext();
  context.resume();
};

// Three soft rising notes
export const playChime = () => {
  if (!context) return;
  const { currentTime, destination } = context;

  [523.25, 659.25, 783.99].forEach((frequency, i) => {
    const startTime = currentTime + i * 0.25;
    const note = context!.createOscillator();
    const gain = context!.createGain();
    note.frequency.value = frequency;
    gain.gain.setValueAtTime(0, startTime);
    gain.gain.linearRampToValueAtTime(0.25, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.2);
    note.connect(gain).connect(destination);
    note.start(startTime);
    note.stop(startTime + 1.2);
  });
};
