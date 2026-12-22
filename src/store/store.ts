import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import focusMode from '@/features/focus/focusModeSlice';
import mix from '@/features/noise/mixSlice';
import noise from '@/features/noise/noiseSlice';
import mood from '@/features/player/moodSlice';
import volume from '@/features/player/volumeSlice';
import mode from '@/features/scene/modeSlice';
import rain from '@/features/scene/rainSlice';
import scene from '@/features/scene/sceneSlice';
import todo from '@/features/todo/todoSlice';
import { loadState, saveState } from './persistence';

const rootReducer = combineReducers({
  focusMode,
  mix,
  mode,
  mood,
  noise,
  rain,
  scene,
  todo,
  volume,
});

export type RootState = ReturnType<typeof rootReducer>;

// Starts from the state saved in this browser and keeps it up to date
export const createStore = () => {
  const store = configureStore({
    reducer: rootReducer,
    preloadedState: loadState(),
  });
  store.subscribe(() => saveState(store.getState()));
  return store;
};

export type AppDispatch = ReturnType<typeof createStore>['dispatch'];

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
