
export enum TaskStatus {
  Upcoming = 'UPCOMING',
  Overdue = 'OVERDUE',
  Completed = 'COMPLETED',
}

export interface Task {
  id: string;
  title: string;
  deadline: Date;
  status: TaskStatus;
}
