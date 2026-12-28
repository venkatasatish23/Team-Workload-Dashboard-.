
import type { RootState } from "../store";

// Get all team members
export const selectMembers = (state: RootState) =>
  state.team.members;

// Get all tasks
export const selectTasks = (state: RootState) =>
  state.team.tasks;

// Get loading status
export const selectLoading = (state: RootState) =>
  state.team.loading;

// Get error message
export const selectError = (state: RootState) =>
  state.team.error;
