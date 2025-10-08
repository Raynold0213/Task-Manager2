import { Injectable, signal, computed } from '@angular/core';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class TaskserviceService {

  private tasks = signal<Task[]>([]);
  readonly tasksSignal = this.tasks.asReadonly();

  readonly totalTasks = computed(() => this.tasks().length);

  addTask(title: string) {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false
    };
    this.tasks.update(tasks => [...tasks, newTask]);
  }

  toggleTask(id: number) {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  readonly completedTasks = computed(() =>
  this.tasks().filter(task => task.completed).length
);

  deleteTask(id: number) {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
  }

  readonly remainingTasks = computed(() =>
  this.tasks().filter(task => !task.completed).length
);

}
