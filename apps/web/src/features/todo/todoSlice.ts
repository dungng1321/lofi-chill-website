import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ITodo {
  // Unique: also identifies the task
  name: string;
  complete: boolean;
}

export interface ITodoState {
  todos: ITodo[];
  // The last task added was already in the list
  isDuplicate: boolean;
}

const initialState: ITodoState = {
  todos: [],
  isDuplicate: false,
};

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const name = action.payload;
      state.isDuplicate = state.todos.some((todo) => todo.name === name);
      if (!state.isDuplicate) state.todos.push({ name, complete: false });
    },
    removeTodo: (state, action: PayloadAction<string>) => {
      state.todos = state.todos.filter(({ name }) => name !== action.payload);
    },
    toggleTodo: (state, action: PayloadAction<string>) => {
      const todo = state.todos.find(({ name }) => name === action.payload);
      if (todo) todo.complete = !todo.complete;
    },
  },
});

export const { addTodo, removeTodo, toggleTodo } = todoSlice.actions;

export default todoSlice.reducer;
