
import { call, put, takeLatest } from "redux-saga/effects";
import type { SagaIterator } from "redux-saga";

import { getMembers, getTasks } from "../../services/api";
import { loadTasks } from "../../utils/storage";

import {
  fetchTeamData,
  setMembers,
  setTasks,
  setLoading,
  setError
} from "../actions";

import type { TeamMember, Task } from "../../types";

export function* fetchTeamDataSaga(): SagaIterator {
  try {
    yield put(setLoading(true));
    yield put(setError(null));

    const members = (yield call(getMembers)) as TeamMember[];

    const savedTasks = loadTasks();

    const tasks = (yield call(getTasks)) as Task[];

    yield put(setMembers(members));

    if (savedTasks === null) {
      yield put(setTasks(tasks));
    }

  } catch {
    yield put(
      setError("Unable to load team data. Please try again.")
    );
  } finally {
    yield put(setLoading(false));
  }
}

export function* watchTeamSaga(): SagaIterator {
  yield takeLatest(fetchTeamData.type, fetchTeamDataSaga);
}
