const inputbox = document.getElementById("inputbox");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");


let editTodo = null;
//funtion to add the task
const addTodo = () => {
    const inputText = inputbox.value.trim();
    if (inputText == "") { // (input.lenght ==0) aisa bhi likh sakte
        alert("pleae enter the tast");
        return;//if return not added the empty task is created
    }

    if (addBtn.textContent == "Edit") {
        const oldTask = editTodo.target.previousElementSibling.textContent;
        const newTask = inputbox.value.trim();

        editTodo.target.previousElementSibling.textContent = newTask;
        editLocalTodo(oldTask, newTask);
        addBtn.textContent = "Add";
        inputbox.value = "";
        return;
    }

    createTodoElement(inputText); //created p,li element and delete update button
    saveLocalTodo(inputText);

}
//fujtion to update/delete the todo
//check if this can be written without using innerHTML
const updateTodo = (e) => {
    // console.log(e.target.innerHTML);
    if (e.target.innerHTML.includes("Edit")) {

        inputbox.value = e.target.previousElementSibling.innerHTML;
        inputbox.focus();
        addBtn.textContent = "Edit";
        editTodo = e;
    }

    else if (e.target.innerHTML.includes("Remove")) {
        // console.log(e.target.parentElement);
        // todoList.removeChild(e.target.parentElement);
        const li = e.target.parentElement;
        const tasktext = li.querySelector("p").textContent;
        li.remove();
        deleteLocalTodo(tasktext);
    }
}

//local storage
let todos = [];
const saveLocalTodo = (task) => {
    todos.push(task);
    localStorage.setItem("todos", JSON.stringify(todos));
}
//get local storage
const getlocalTodo = () => {
    let todos;
    if (localStorage.getItem("todos") === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem("todos"));
        todos.forEach(task => createTodoElement(task));
        return todos;

    }
}

// delete local storage
const deleteLocalTodo = (tasktoDelete) => {
    //load todos from Local storage
    let todos = JSON.parse(localStorage.getItem("todos")) || [];

    //remove the task
    todos = todos.filter(task => task !== tasktoDelete);

    //save bask to local storage
    localStorage.setItem("todos", JSON.stringify(todos));

}

const editLocalTodo = (oldTask, newTask) => {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];

    let index = todos.findIndex(t => t === oldTask);

    if (index !== -1) {
        todos[index] = newTask;
    }
    localStorage.setItem("todos", JSON.stringify(todos));

}
//creating helper funtionm to create todo element li,p, delete and edit buttons
const createTodoElement = (task) => {
    const li = document.createElement("li");
    const p = document.createElement("p");
    //createElement is to used to create DOM elementt which are not in the document yet
    //they are invisible untill you insert(append) then somewherer in the DOM
    //for adding element in document we use append method of element
    p.textContent = task;
    //never use innerHTML to add text to DOM it created XSS(Cross-Site Scripting.)
    // p.innerHTML = inputText; this is stupid way to add text to DOM
    //It’s a type of security vulnerability in web applications that lets attackers inject malicious code (usually JavaScript) into your page.
    li.append(p);
    todoList.append(li);
    inputbox.value = ""; //clear the input so its empty for the next task
    inputbox.focus(); // put the cursor back in the input so the user can type imimediately


    //edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("btn", "editButton");
    li.append(editBtn);

    //delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Remove";
    deleteBtn.classList.add("btn", "deleteButton");
    li.append(deleteBtn);

}
document.addEventListener("DOMContentLoaded", getlocalTodo);
addBtn.addEventListener('click', addTodo);
todoList.addEventListener('click', updateTodo);

inputbox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

