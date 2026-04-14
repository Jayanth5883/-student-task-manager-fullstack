import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];
  newTask: any = {
    title: '',
    description: ''
  };

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (data: any) => {
        this.tasks = data;
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

  addTask(): void {
    this.taskService.addTask(this.newTask).subscribe({
      next: () => {
        this.newTask = {
          title: '',
          description: ''
        };
        this.loadTasks();
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
}