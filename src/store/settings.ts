import { noises } from '../data/noiseData';

const KEY = 'settings';

export interface ISettings {
  mood: { moodMode: string };
  mode: { mode: string };
  volume: { volumeValue: number };
  rain: { rainMode: string | undefined; rainValue: number };
  noise: { volumes: Record<string, number> };
}

const isVolume = (value: unknown): value is number =>
  typeof value === 'number' && value >= 0 && value <= 100;

// Anything missing or invalid is skipped, so the slice default is used instead
export const loadSettings = (): Partial<ISettings> => {
  const settings: Partial<ISettings> = {};
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');

    if (['chill', 'jazzy', 'sleep'].includes(saved.mood)) {
      settings.mood = { moodMode: saved.mood };
    }
    if (['day', 'night'].includes(saved.mode)) {
      settings.mode = { mode: saved.mode };
    }
    if (isVolume(saved.volume)) {
      settings.volume = { volumeValue: saved.volume };
    }
    if (isVolume(saved.rain)) {
      settings.rain = {
        rainMode: saved.rain > 0 ? 'rain' : 'clear',
        rainValue: saved.rain,
      };
    }
    if (saved.noise && typeof saved.noise === 'object') {
      const volumes: Record<string, number> = {};
      noises.forEach(({ id }) => {
        if (isVolume(saved.noise[id])) volumes[id] = saved.noise[id];
      });
      settings.noise = { volumes };
    }
  } catch {
    // Storage is blocked or corrupted: start with the defaults
  }
  return settings;
};

export const saveSettings = (state: ISettings) => {
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({
        mood: state.mood.moodMode,
        mode: state.mode.mode,
        volume: state.volume.volumeValue,
        rain: state.rain.rainValue,
        noise: state.noise.volumes,
      })
    );
  } catch {
    // Storage is blocked or full: the app still works, it just won't remember
  }
};
