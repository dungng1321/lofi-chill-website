import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const volumeSlice = createSlice({
  name: 'volume',
  initialState: { volume: 50 },
  reducers: {
    changeVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload;
    },
  },
});

export const { changeVolume } = volumeSlice.actions;

export default volumeSlice.reducer;
