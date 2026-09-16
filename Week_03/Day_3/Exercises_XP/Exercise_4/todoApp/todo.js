
export class TodoList {
    constructor() {
        this.tasks = [];
    }

    addTask(task) {
        this.tasks.push({
            task: task,
            completed: false
        });
    }

    completeTask(title) {
        this.tasks.forEach((element)=>{
            if(element.task === title){
                element.completed = true;}


        })
    }

    listTasks() {
        return this.tasks;
    }
}