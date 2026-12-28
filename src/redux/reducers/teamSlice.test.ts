
import { describe, test, expect } from "vitest";

import teamReducer, {
  addTask,
  toggleTask,
  deleteTask,
  setMembers,
  setTasks
} from "./teamSlice";

import type { TeamMember, Task } from "../../types";

const initialState = {
  members: [] as TeamMember[],
  tasks: [] as Task[],
  loading: false,
  error: null as string | null
};

const sampleTask: Task = {
  id: 1,
  userId: 1,
  title: "Learn Redux",
  completed: false
};

describe("Team Redux Slice", () => {

  test("adds a new task", () => {
    const newState = teamReducer(
      initialState,
      addTask(sampleTask)
    );

    expect(newState.tasks).toHaveLength(1);
    expect(newState.tasks[0].title).toBe("Learn Redux");
  });

  test("toggles task completion", () => {
    const stateWithTask = {
      ...initialState,
      tasks: [sampleTask]
    };

    const newState = teamReducer(
      stateWithTask,
      toggleTask(1)
    );

    expect(newState.tasks[0].completed).toBe(true);
  });

  test("deletes a task", () => {
    const stateWithTask = {
      ...initialState,
      tasks: [sampleTask]
    };

    const newState = teamReducer(
      stateWithTask,
      deleteTask(1)
    );

    expect(newState.tasks).toHaveLength(0);
  });

  test("updates team members", () => {
    const members: TeamMember[] = [
      {
        id: 1,
        name: "John",
        username: "john",
        email: "john@example.com",
        company: { name: "ABC Company" }
      }
    ];

    const newState = teamReducer(
      initialState,
      setMembers(members)
    );

    expect(newState.members).toHaveLength(1);
    expect(newState.members[0].name).toBe("John");
  });

  test("updates tasks", () => {
    const newState = teamReducer(
      initialState,
      setTasks([sampleTask])
    );

    expect(newState.tasks).toHaveLength(1);
    expect(newState.tasks[0].title).toBe("Learn Redux");
  });

});
