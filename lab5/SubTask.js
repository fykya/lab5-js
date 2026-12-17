import { Task } from './Task.js';

export class SubTask extends Task {
  #estimatedHours;

  constructor(title = "Подзадача", priority = 1, isCompleted = false, estimatedHours = 2) {
    super(title, priority, isCompleted);
    this.#estimatedHours = estimatedHours;
  }

  get estimatedHours() {
    return this.#estimatedHours;
  }
  set estimatedHours(value) {
    this.#estimatedHours = value;
  }

  show() {
    super.show();
    console.log("Часов на выполнение:", this.#estimatedHours);
  }

  delete() {
    super.delete();
  }

  copy() {
    return this;
  }

  static clone(subTask) {
    return new SubTask(
      subTask.title,
      subTask.priority,
      subTask.isCompleted,
      subTask.estimatedHours
    );
  }
}
