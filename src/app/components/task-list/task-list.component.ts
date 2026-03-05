import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task';

import { CompletedDirective } from '../../directives/completed.directive';
import { TruncatePipe } from '../../pipes/truncate.pipe';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, CompletedDirective, TruncatePipe],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent {

  tasks$: Observable<Task[]>;

  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.tasks$;
  }

  toggle(id: number) {
    this.taskService.toggleTask(id);
  }

}