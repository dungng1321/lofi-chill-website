import { IMix, noises, RAIN_ID } from '../data/noiseData';
import { Scene } from './slice/sceneSlice';

const KEY = 'settings';

export interface ISettings {
  mood: { moodMode: string };
  mode: { mode: string };
  volume: { volumeValue: number };
  rain: { rainMode: string | undefined; rainValue: number };
  noise: { volumes: Record<string, number> };
  mix: { saved: IMix[] };
  scene: { scene: Scene };
  focusMode: { enabled: boolean };
}

const isVolume = (value: unknown): value is number =>
  typeof value === 'number' && value >= 0 && value <= 100;

const noiseIds = noises.map(({ id }) => id);

const pickVolumes = (saved: any, ids: string[]) => {
  const volumes: Record<string, number> = {};
  ids.forEach((id) => {
    if (isVolume(saved?.[id])) volumes[id] = saved[id];
  });
  return volumes;
};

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
    if (['room', 'camping'].includes(saved.scene)) {
      settings.scene = { scene: saved.scene };
    }
    settings.focusMode = { enabled: saved.focusMode === true };
    if (isVolume(saved.volume)) {
      settings.volume = { volumeValue: saved.volume };
    }
    if (isVolume(saved.rain)) {
      settings.rain = {
        rainMode: saved.rain > 0 ? 'rain' : 'clear',
        rainValue: saved.rain,
      };
    }
    settings.noise = { volumes: pickVolumes(saved.noise, noiseIds) };
    if (Array.isArray(saved.mixes)) {
      settings.mix = {
        saved: saved.mixes
          .filter((mix: any) => typeof mix?.name === 'string')
          .map((mix: any) => ({
            name: mix.name,
            volumes: pickVolumes(mix.volumes, [RAIN_ID, ...noiseIds]),
          })),
      };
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
        mixes: state.mix.saved,
        scene: state.scene.scene,
        focusMode: state.focusMode.enabled,
      })
    );
  } catch {
    // Storage is blocked or full: the app still works, it just won't remember
  }
};
