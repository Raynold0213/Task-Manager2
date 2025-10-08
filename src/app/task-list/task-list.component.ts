import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TaskserviceService } from '../services/taskservice.service';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {
TaskserviceService: any;
  constructor(public taskService: TaskserviceService ) {}
}
