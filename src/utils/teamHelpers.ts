
// Calculate employee workload
export const getWorkload = (openTasks: number): string => {
  if (openTasks > 12) return "Overloaded";
  if (openTasks >= 6) return "Busy";
  return "Light";
};
// Calculate task completion percentage
export const getCompletionPercentage = (
  totalTasks: number,
  doneTasks: number
): number => {
  if (totalTasks === 0) {
    return 0;
  }

  return Math.round((doneTasks / totalTasks) * 100);
};
