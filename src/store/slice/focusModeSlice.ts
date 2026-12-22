import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // Hide the controls when the user is idle
  enabled: false,
};

const focusModeSlice = createSlice({
  name: 'focusMode',
  initialState,
  reducers: {
    toggleFocusMode: (state) => {
      state.enabled = !state.enabled;
    },
  },
});

export const { toggleFocusMode } = focusModeSlice.actions;

export default focusModeSlice.reducer;
