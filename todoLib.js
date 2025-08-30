/*
{
    "task": "Buy groceries",
    "completed": false,
    "dueDate": "2025-08-30"
}
    */


// Write similar 
// functions (addOne, getAll, findById, updateOneById, deleteOneById) 
// for the todosArray as you did for the carArray.

let todoArray = [];
let nextId = 1;

function addOne(task, completed, dueDate) {
    if (!task || completed === undefined || !dueDate) {
        return false;
    }

    const newTodo = {
        id: nextId++,
        task,
        completed,
        dueDate
    };

    todoArray.push(newTodo);
    return newTodo;
}

function getAll(){
    return todoArray;
}


function findById(id) {
    const numericId = Number(id);
    const todo = todoArray.find(item => item.id === numericId);
    if (todo) {
        return todo;
    }
    return false;
}

function updateOneById(id, updatedData) {
    const todo = findById(id);
    if (todo) {
        if (updatedData.task) todo.task = updatedData.task;
        if (updatedData.completed) todo.completed = updatedData.completed;
        if (updatedData.dueDate) todo.dueDate = updatedData.dueDate;
        return todo;
    }

    return false; // returns false if the todo with the prvided ID is not found

}

function deleteOneById(id) {
    const todo = findById(id);
    if(todo) {
        const initialArrayLength = todoArray.length;
        todoArray = todoArray.filter(todo => todo.id !== Number(id));
        return todoArray.length < initialArrayLength;
    }
    return false;
}


if (require.main === module){

    let result = addOne('Study javaScript', false, '18-8-2025')
    console.log(result);

    console.log(addOne('Study react', false, '28-8-2025'))
    console.log('getAll called:', getAll());

    console.log('findById called:', findById(2));
    
    console.log("updateOneById called:", updateOneById(1, { task: 'study html', completed: true }));

    console.log('findById called after item updated:', findById(1));

    /*
    console.log("deleteOneById called:", deleteOneById(1));
    console.log("findById called after item deleted:", findById(1));
*/
    }


const ToDos = {
    getAll,
    addOne,
    findById,
    updateOneById,
    deleteOneById
};

module.exports = ToDos;
