export class Task {
  #title;
  #priority;
  #isCompleted;

  constructor(title = "Без названия", priority = 1, isCompleted = false) {
    this.#title = title;
    this.#priority = priority;
    this.#isCompleted = isCompleted;
  }

  get title() {
    return this.#title;
  }
  set title(value) {
    this.#title = value;
  }

  get priority() {
    return this.#priority;
  }
  set priority(value) {
    this.#priority = value;
  }

  get isCompleted() {
    return this.#isCompleted;
  }
  set isCompleted(value) {
    this.#isCompleted = value;
  }

  show() {
    console.log("Название:", this.#title);
    console.log("Приоритет:", this.#priority);
    console.log("Выполнена:", this.#isCompleted);
  }

  delete() {
    this.#title = null;
    this.#priority = null;
    this.#isCompleted = null;
    Object.freeze(this);
  }

  copy() {
    return this;
  }

  #completeTask() {
    this.#isCompleted = true;
  }

  markAsDone() {
    this.#completeTask();
  }

  static clone(task) {
    return new Task(task.title, task.priority, task.isCompleted);
  }
}
