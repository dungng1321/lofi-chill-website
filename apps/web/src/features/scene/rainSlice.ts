import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Rain is a background as well as a noise: any volume shows the rainy scene
const rainSlice = createSlice({
  name: 'rain',
  initialState: { volume: 0 },
  reducers: {
    changeRainVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload;
    },
  },
});

export const { changeRainVolume } = rainSlice.actions;

export default rainSlice.reducer;
