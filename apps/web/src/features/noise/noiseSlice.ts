import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface INoiseState {
  // Volume (0-100) by noise id; a missing id means the noise is off
  volumes: Record<string, number>;
}

const initialState: INoiseState = {
  volumes: {},
};

const noiseSlice = createSlice({
  name: 'noise',
  initialState,
  reducers: {
    changeNoiseVolume: (
      state,
      action: PayloadAction<{ id: string; value: number }>
    ) => {
      state.volumes[action.payload.id] = action.payload.value;
    },
    setNoiseVolumes: (state, action: PayloadAction<Record<string, number>>) => {
      state.volumes = action.payload;
    },
  },
});

export const { changeNoiseVolume, setNoiseVolumes } = noiseSlice.actions;

export default noiseSlice.reducer;
