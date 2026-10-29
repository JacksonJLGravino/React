import React from "react";
import useLocalStorage from "use-local-storage-state";
import { TASKS_KEY, TaskState, type Task } from "../models/task";
import { delay } from "../helpers/utils";

export default function useTasks() {
  const [tasksData] = useLocalStorage<Task[]>(TASKS_KEY, { defaultValue: [] });
  const [tasks, setTasks] = React.useState<Task[]>(tasksData);
  const [isLoadingTasks, setIsLoadingTasks] = React.useState(true);

  async function fecthTasks() {
    console.time("Loading tasks...");
    if (isLoadingTasks) {
      await delay(2000);
      setIsLoadingTasks(false);
    }

    console.timeEnd("Loading tasks...");
    setTasks(tasksData);
  }

  React.useEffect(() => {
    fecthTasks();
  }, [tasksData]);

  return {
    tasks,
    tasksCount: tasks.filter((task) => task.state === TaskState.Created).length,
    concludedTasksCount: tasks.filter((task) => task.concluded).length,
    isLoadingTasks,
  };
}
