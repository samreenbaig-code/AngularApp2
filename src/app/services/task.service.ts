import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})

export class TaskService {

  private tasks: Task[] = [
    { id: 1, title: 'Study Angular', description: 'Read chapter 4', completed: false },
    { id: 2, title: 'Finish Assignment', description: 'Complete task tracker', completed: false }
  ];

  private taskSubject = new BehaviorSubject<Task[]>(this.tasks);

  tasks$ = this.taskSubject.asObservable();

  constructor() { }

  addTask(title: string, description: string) {

    const newTask: Task = {
      id: Date.now(),
      title: title,
      description: description,
      completed: false
    };

    this.tasks.push(newTask);
    this.taskSubject.next(this.tasks);
  }

  toggleTask(id: number) {

    const task = this.tasks.find(t => t.id === id);

    if (task) {
      task.completed = !task.completed;
      this.taskSubject.next(this.tasks);
    }

  }

}