export const TASKS_KEY = "tasks";

export enum TaskState {
  Creating = "creating",
  Created = "criated",
}

export interface Task {
  id: string;
  title: string;
  concluded?: boolean;
  state?: TaskState;
}
