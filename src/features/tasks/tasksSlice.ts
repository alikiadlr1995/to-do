import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import type { Task, TasksState } from "../../types";

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const response = await fetch("http://localhost:3001/tasks");
  const data: Task[] = await response.json();
  return data;
});

const initialState: TasksState = {
  items: [],
  status: "idle",
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<string>) => {
      const newTask: Task = {
        id: Date.now(),
        title: action.payload,
        completed: false,
      };
      state.items.unshift(newTask);
    },
    toggleTask: (state, action: PayloadAction<number>) => {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) task.completed = !task.completed;
    },
    removeTask: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    editTask: (
      state,
      action: PayloadAction<{ id: number; title: string }>
    ) => {
      const task = state.items.find((t) => t.id === action.payload.id);
      if (task) task.title = action.payload.title;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = "idle";
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state) => {
        state.status = "error";
      });
  },
});

export const { addTask, toggleTask, removeTask, editTask } = tasksSlice.actions;
export default tasksSlice.reducer;
