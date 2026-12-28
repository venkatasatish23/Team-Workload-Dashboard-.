import { useAppSelector } from "../redux/hooks";
import { selectTasks } from "../redux/selectors/teamSelectors";

export const useTodos = (userId: number | null) => {
  const tasks = useAppSelector(selectTasks);

  if (userId === null) {
    return [];
  }

  return tasks.filter((task) => task.userId === userId);
};