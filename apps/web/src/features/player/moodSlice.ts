import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Mood } from './songs';

const initialState: { mood: Mood } = {
  mood: 'chill',
};

const moodSlice = createSlice({
  name: 'mood',
  initialState,
  reducers: {
    changeMood: (state, action: PayloadAction<Mood>) => {
      state.mood = action.payload;
    },
  },
});

export const { changeMood } = moodSlice.actions;

export default moodSlice.reducer;
