import todoListReducer from './slice/todoListSlice';
import rainReducer from './slice/rainSlice';
import moodReducer from './slice/moodSlice';
import modeReducer from './slice/modeSlice';
import changgeVolumeReducer from './slice/changeVolumeSlice';
import noiseReducer from './slice/noiseSlice';
import sceneReducer from './slice/sceneSlice';
import focusModeReducer from './slice/focusModeSlice';
import mixReducer from './slice/mixSlice';
import { loadSettings, saveSettings } from './settings';
import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

export type RootState = ReturnType<typeof rootReducer>;

export const useAppDispatch = () => useDispatch<typeof store.dispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;


const rootReducer = combineReducers({
    todoList: todoListReducer,
    rain: rainReducer,
    mood: moodReducer,
    mode: modeReducer,
    volume: changgeVolumeReducer,
    noise: noiseReducer,
    mix: mixReducer,
    scene: sceneReducer,
    focusMode: focusModeReducer,
});

// Starts from the settings saved in this browser and keeps them up to date
export const createStore = () => {
    const store = configureStore({
        reducer: rootReducer,
        preloadedState: loadSettings(),
        middleware: (getDefaultMiddleware) => getDefaultMiddleware({
            serializableCheck: false,
        }),
    });
    store.subscribe(() => saveSettings(store.getState()));
    return store;
};

const store = createStore();

export default store;
