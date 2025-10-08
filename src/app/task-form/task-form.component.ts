import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskserviceService } from '../services/taskservice.service';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent {
  taskTitle: string = '';

  constructor(private TaskserviceService: TaskserviceService) {}

  addTask() {     
    if (this.taskTitle.trim()) {
      this.TaskserviceService.addTask(this.taskTitle);
      this.taskTitle = '';
    }
  }
}
