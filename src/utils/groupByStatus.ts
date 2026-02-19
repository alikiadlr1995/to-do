import type { Task, GroupedTasks } from "../types";

export function groupByStatus(tasks: Task[]): GroupedTasks {
  return tasks.reduce<GroupedTasks>(
    (acc, task) => {
      if (task.completed) {
        acc.completed.push(task);
      } else {
        acc.pending.push(task);
      }
      return acc;
    },
    { completed: [], pending: [] },
  );
}
