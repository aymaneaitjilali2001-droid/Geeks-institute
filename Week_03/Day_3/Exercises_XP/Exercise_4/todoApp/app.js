import {TodoList} from "./todo.js";


let todoList = new TodoList();
todoList.addTask("Learn JavaScript");
todoList.addTask("Learn React");
todoList.addTask("Learn Redux");
todoList.completeTask("Learn JavaScript");
console.log(todoList.listTasks())