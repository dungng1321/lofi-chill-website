import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { IMix } from '../../data/noiseData';

export interface IMixState {
  saved: IMix[];
}

const initialState: IMixState = {
  saved: [],
};

const mixSlice = createSlice({
  name: 'mix',
  initialState,
  reducers: {
    // Saving under an existing name replaces that mix
    saveMix: (state, action: PayloadAction<IMix>) => {
      const index = state.saved.findIndex(
        ({ name }) => name === action.payload.name
      );
      if (index >= 0) state.saved[index] = action.payload;
      else state.saved.push(action.payload);
    },
    removeMix: (state, action: PayloadAction<string>) => {
      state.saved = state.saved.filter(({ name }) => name !== action.payload);
    },
  },
});

export const { saveMix, removeMix } = mixSlice.actions;

export default mixSlice.reducer;
