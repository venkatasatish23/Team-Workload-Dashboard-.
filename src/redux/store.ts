
import { configureStore, createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";

import teamReducer from "./reducers/teamSlice";

import {
  addTask,
  toggleTask,
  deleteTask,
  setTasks
} from "./actions";

import { watchTeamSaga } from "./sagas/teamSaga";
import { saveTasks } from "../utils/storage";
import type { Task } from "../types";

// Create Saga middleware
const sagaMiddleware = createSagaMiddleware();

// Create listener middleware
const listenerMiddleware = createListenerMiddleware();

// Automatically save tasks whenever they change
listenerMiddleware.startListening({
  matcher: isAnyOf(addTask, toggleTask, deleteTask, setTasks),
  effect: (_action, listenerApi) => {
    const state = listenerApi.getState() as {
      team: { tasks: Task[] };
    };

    saveTasks(state.team.tasks);
  }
});

// Create Redux store
export const store = configureStore({
  reducer: {
    team: teamReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(sagaMiddleware)
      .prepend(listenerMiddleware.middleware)
});

// Start Redux Saga
sagaMiddleware.run(watchTeamSaga);

// Export TypeScript types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
