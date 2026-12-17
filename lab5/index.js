import { SubTask } from './SubTask.js';

const tasks = [
  new SubTask("Сделать верстку", 2, false, 4),
  new SubTask("Сдать лабораторную", 1, true, 1)
];

tasks[0].show();
console.log("---");
tasks[1].show();
