import { createSlice } from '@reduxjs/toolkit';

export type Mode = 'day' | 'night';

const initialState: { mode: Mode } = {
  mode: 'day',
};

const modeSlice = createSlice({
  name: 'mode',
  initialState,
  reducers: {
    toggleDayNight: (state) => {
      state.mode = state.mode === 'day' ? 'night' : 'day';
    },
  },
});

export const { toggleDayNight } = modeSlice.actions;

export default modeSlice.reducer;
