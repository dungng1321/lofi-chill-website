import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Scene = 'room' | 'camping';

const initialState: { scene: Scene } = {
  scene: 'room',
};

const sceneSlice = createSlice({
  name: 'scene',
  initialState,
  reducers: {
    changeScene: (state, action: PayloadAction<Scene>) => {
      state.scene = action.payload;
    },
  },
});

export const { changeScene } = sceneSlice.actions;

export default sceneSlice.reducer;
