import { noises, RAIN_ID } from '@/features/noise/noises';
import { playlists } from '@/features/player/songs';
import type { RootState } from './store';

const SETTINGS_KEY = 'settings';
const TODOS_KEY = 'listItems';

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === 'object' && value !== null;

const isOneOf = <T extends string>(value: unknown, options: T[]): value is T =>
  options.includes(value as T);

const isVolume = (value: unknown): value is number =>
  typeof value === 'number' && value >= 0 && value <= 100;

const noiseIds = noises.map(({ id }) => id);

const pickVolumes = (saved: unknown, ids: string[]) => {
  const volumes: Record<string, number> = {};
  if (!isObject(saved)) return volumes;
  ids.forEach((id) => {
    const volume = saved[id];
    if (isVolume(volume)) volumes[id] = volume;
  });
  return volumes;
};

const read = (key: string): unknown => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null');
  } catch {
    // Storage is blocked or corrupted
    return null;
  }
};

const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is blocked or full: the app still works, it just won't remember
  }
};

const named = (value: unknown): (Json & { name: string })[] =>
  Array.isArray(value)
    ? value.filter((item) => isObject(item) && typeof item.name === 'string')
    : [];

// Anything missing or invalid is skipped, so the slice default is used instead
export const loadState = (): Partial<RootState> => {
  const state: Partial<RootState> = {
    todo: {
      todos: named(read(TODOS_KEY)).map(({ name, complete }) => ({
        name,
        complete: complete === true,
      })),
      isDuplicate: false,
    },
  };

  const saved = read(SETTINGS_KEY);
  if (!isObject(saved)) return state;

  const { mood, mode, scene, volume, rain } = saved;
  const moods = Object.keys(playlists) as (keyof typeof playlists)[];
  if (isOneOf(mood, moods)) state.mood = { mood };
  if (isOneOf(mode, ['day', 'night'])) state.mode = { mode };
  if (isOneOf(scene, ['room', 'camping'])) state.scene = { scene };
  if (isVolume(volume)) state.volume = { volume };
  if (isVolume(rain)) state.rain = { volume: rain };
  state.noise = { volumes: pickVolumes(saved.noise, noiseIds) };
  state.focusMode = { enabled: saved.focusMode === true };
  state.mix = {
    saved: named(saved.mixes).map(({ name, volumes }) => ({
      name,
      volumes: pickVolumes(volumes, [RAIN_ID, ...noiseIds]),
    })),
  };
  return state;
};

export const saveState = (state: RootState) => {
  write(TODOS_KEY, state.todo.todos);
  write(SETTINGS_KEY, {
    mood: state.mood.mood,
    mode: state.mode.mode,
    scene: state.scene.scene,
    volume: state.volume.volume,
    rain: state.rain.volume,
    noise: state.noise.volumes,
    mixes: state.mix.saved,
    focusMode: state.focusMode.enabled,
  });
};
