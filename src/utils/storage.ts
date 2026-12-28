
import type { Task } from "../types";

const TASK_STORAGE_KEY = "team_dashboard_tasks";

export const saveTasks = (tasks: Task[]): void => {
  localStorage.setItem(
    TASK_STORAGE_KEY,
    JSON.stringify(tasks)
  );
};

export const loadTasks = (): Task[] | null => {
  const savedTasks = localStorage.getItem(TASK_STORAGE_KEY);

  if (!savedTasks) {
    return null;
  }

  try {
    return JSON.parse(savedTasks) as Task[];
  } catch {
    return null;
  }
};
