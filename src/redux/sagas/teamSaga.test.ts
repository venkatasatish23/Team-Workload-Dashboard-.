
import { describe, test, expect } from "vitest";
import { call, put, takeLatest } from "redux-saga/effects";

import {
  fetchTeamDataSaga,
  watchTeamSaga
} from "./teamSaga";

import {
  fetchTeamData,
  setLoading,
  setError,
  setMembers,
  setTasks
} from "../actions";

import { getMembers, getTasks } from "../../services/api";
import type { TeamMember, Task } from "../../types";

const sampleMembers: TeamMember[] = [
  {
    id: 1,
    name: "John",
    username: "john",
    email: "john@example.com",
    company: { name: "ABC Company" }
  }
];

const sampleTasks: Task[] = [
  {
    id: 1,
    userId: 1,
    title: "Learn Redux",
    completed: false
  }
];

describe("Team Saga", () => {
  test("fetches team members and tasks successfully", () => {
    const saga = fetchTeamDataSaga();

    expect(saga.next().value).toEqual(put(setLoading(true)));
    expect(saga.next().value).toEqual(put(setError(null)));
    expect(saga.next().value).toEqual(call(getMembers));

    expect(saga.next(sampleMembers).value).toEqual(call(getTasks));
    expect(saga.next(sampleTasks).value).toEqual(put(setMembers(sampleMembers)));
    expect(saga.next().value).toEqual(put(setTasks(sampleTasks)));
    expect(saga.next().value).toEqual(put(setLoading(false)));
    expect(saga.next().done).toBe(true);
  });

  test("handles API errors", () => {
    const saga = fetchTeamDataSaga();

    saga.next();
    saga.next();
    saga.next();

    expect(
      saga.throw(new Error("API failed")).value
    ).toEqual(
      put(setError("Unable to load team data. Please try again."))
    );

    expect(saga.next().value).toEqual(put(setLoading(false)));
    expect(saga.next().done).toBe(true);
  });

  test("watcher listens for fetchTeamData action", () => {
    const saga = watchTeamSaga();

    expect(saga.next().value).toEqual(
      takeLatest(fetchTeamData.type, fetchTeamDataSaga)
    );
  });
});