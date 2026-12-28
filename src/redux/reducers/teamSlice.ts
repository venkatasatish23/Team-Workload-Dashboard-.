import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { TeamMember, Task } from "../../types";
import { loadTasks } from "../../utils/storage";

interface TeamState {
  members: TeamMember[];
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

const initialState: TeamState = {
  members: [],
  tasks: loadTasks() ?? [],
  loading: false,
  error: null
};

const teamSlice = createSlice({
  name: "team",

  initialState,

  reducers: {
    fetchTeamData: () => {
  // This action triggers the Saga.
},
    setMembers: (state, action: PayloadAction<TeamMember[]>) => {
      state.members = action.payload;
    },

    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.tasks = action.payload;
    },

    addTask: (state, action: PayloadAction<Task>) => {
      state.tasks.push(action.payload);
    },

    toggleTask: (state, action: PayloadAction<number>) => {
      const task = state.tasks.find(
        (task) => task.id === action.payload
      );

      if (task) {
        task.completed = !task.completed;
      }
    },

    deleteTask: (state, action: PayloadAction<number>) => {
      state.tasks = state.tasks.filter(
        (task) => task.id !== action.payload
      );
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    }
  }
});

export const {
  fetchTeamData,
  setMembers,
  setTasks,
  addTask,
  toggleTask,
  deleteTask,
  setLoading,
  setError
} = teamSlice.actions;

export default teamSlice.reducer;
