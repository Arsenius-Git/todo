class newTodo {
    constructor(title, description, dueDate, priority){
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.isDone = false;
    }
}
let allTodos = []

function saveTodos(){
    localStorage.setItem('todos', JSON.stringify(allTodos))
}
function createEl(tag, id, text, className){
    const el = document.createElement(tag)
    el.id = id
    el.className = className
    el.innerText = text
    return el
}

function renderTodo(todo){
    const newTodoDiv = createEl('div', `todo-${Date.now()}`, '', 'todo-item')

    const deleteButton = createEl('button','', 'Delete', 'todo-delete')
    deleteButton.addEventListener('click', () => {
        newTodoDiv.remove()
        allTodos.splice(allTodos.indexOf(todo), 1)
        saveTodos()
    })
    const doneButton = createEl('button', '', 'Done','todo-done')
    doneButton.addEventListener('click', () => {
        todo.isDone = true
        const doneDiv = document.getElementById('done')
        doneDiv.appendChild(newTodoDiv)
        deleteButton.remove()
        doneButton.remove()
        saveTodos()
    })

    newTodoDiv.append(
        createEl('h2',`title-${Date.now()}`, todo.title, 'todo-title'),
        createEl('p', `todo-${Date.now()}`, todo.description, 'todo-desc'),
        createEl('p', `todo-${Date.now()}`, todo.priority, 'todo-priority'),
        createEl('p', `date-${Date.now()}`, todo.dueDate, 'todo-date'),
        deleteButton,
        doneButton,
    )
    const todoDiv = document.getElementById('todo-div')
    todoDiv.appendChild(newTodoDiv)

    if (todo.isDone == true){
        deleteButton.remove()
        doneButton.remove()
        document.getElementById('done').appendChild(newTodoDiv)
    } else {
        todoDiv.appendChild(newTodoDiv)
    }
}

const saved = JSON.parse(localStorage.getItem('todos')) || []
allTodos = saved
allTodos.forEach(todo => renderTodo(todo))

const submitButton = document.getElementById('submitButton');
submitButton.addEventListener('click',(e) => {
    const title = document.getElementById('todo-title')
    const description = document.getElementById('todo-description')
    const dueDate = document.getElementById('due-datetime')
    const priority = document.getElementById('todo-priority')

    fields = [title, description, dueDate]

    const todo = new newTodo(title.value, description.value, dueDate.value, priority.value)
    allTodos.push(todo)
    renderTodo(todo)
    saveTodos();

    fields.forEach(element => {
        element.value = "";
    });
})
