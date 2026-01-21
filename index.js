const showProjects = document.getElementById('show-projects')
const showTasks = document.getElementById('show-tasks')

const addProjects = document.getElementById('add-projects')
const blurWindowProject = document.getElementById('blur-window-project')
const projectExitButton = document.getElementById('close-project-but')
const projectAddButton = document.getElementById('add-project-but')

const addTask = document.getElementById('add-task')
const blurWindowTask = document.getElementById('blur-window-task')
const exitTaskButton = document.getElementById('close-task-but')
const addTaskButton = document.getElementById('add-task-but')

const blurWindowTaskEdit = document.getElementById('blur-window-task-edit')
const deleteTaskButton = document.getElementById('delete-task-but')
const editTaskButton = document.getElementById('edit-task-but')

const titleEdit = document.getElementById('input-title-edit')
const priorityEdit = document.getElementById('input-priority-edit')
const dateEdit = document.getElementById('input-date-edit')
const hourEdit = document.getElementById('input-hour-edit')

const title = document.getElementById('input-title')
const priority = document.getElementById('input-priority')
const date = document.getElementById('input-date')
const hour = document.getElementById('input-hour')

const allProjects = []
const allTasks = []

let projectSelect
let taskSelect
let titleTaskSelect

let Project = class {
    constructor(name) {
        this.name = name
        this.tasks = []
        this.completes = []
        this.id = crypto.randomUUID()
        this.progressStore = '0%'
    }

    addTask(task) {
        this.tasks.push(task)
    }

    deleteTask(title) {
        let index = this.tasks.findIndex(task => task.title === title)
        if (index !== -1) {
            this.tasks.splice(index, 1)
        }
    }

    completeTask() {
        this.tasks.forEach((element) => {
            if (element.checked === 'checked') {
                if (!this.completes.includes(element)) {
                    this.completes.push(element)
                }
            } else {
                if (this.completes.includes(element)) {
                    this.completes.pop(element)
                }
            }
        })
    }

    get progress() {
        let progress = this.completes.length * 100 / this.tasks.length

        if (!progress) {
            this.progressStore = '0%'
        } else {
            this.progressStore = `${progress}%`
        }
    }

    get htmlHook() {
        let progress = this.progress
        return `
            <div class="project" id="${this.id}">
                <div class="progress-container" style="--progress:${this.progressStore}">
                    <img src="./imagenes/tasks.svg" alt="">
                </div>
                <p>${this.name}</p>
            </div>
        `
    }
}

let Task = class {
    constructor(title, priority, date, hour) {
        let dateCreate = Date().split(' ')

        this.id = crypto.randomUUID()
        this.title = title
        this.priority = priority
        this.date = date
        this.hour = hour
        this.color = 'red'
        this.checked = ''
        this.crossOff = ''
        this.dateCreate = {
            hour: dateCreate[4],
            week: dateCreate[0],
            day: dateCreate[2],
            month: dateCreate[1],
            year: dateCreate[3]
        }
        this.taskList = []
    }

    set editTask(object) {
        this.title = object.title
        this.priority = object.priority
        this.date = object.date
        this.hour = object.hour
    }

    createSubTask(title, priority, date, hour) {
        this.taskList.push(new Task(title, priority, date, hour))
    }

    get htmlHook() {
        return `
            <div class="content-task">
                <div class="description">
                    <input type="checkbox" ${this.checked}>
                    <p ${this.crossOff}>${this.title}</p>
                    <p class="show-date">${this.date}</p>
                </div>
                <div class="date">
                    <div class="horary">
                        <img src="./imagenes/history.svg">
                        <p class="green">${this.hour}</p>
                        <img src="./imagenes/nottification.svg">
                        <img id="${this.id}" src="./imagenes/pencil-box.svg">
                    </div>
                    <div class="priority">
                        <p>${this.priority}<strong style='color:${this.color};'>#</strong></p>
                    </div>
                </div>
            </div>
        `
    }
}

addProjects.addEventListener('click', () => { blurWindowProject.style.visibility = 'visible' })
blurWindowProject.addEventListener('click', (event) => {
    let container = event.target.closest('#blur-window-project')
    if (event.target === container) { blurWindowProject.style.visibility = 'hidden' }
})
projectAddButton.addEventListener('click', addProjectToScreen)
projectExitButton.addEventListener('click', () => { blurWindowProject.style.visibility = 'hidden' })

addTask.addEventListener('click', showWindowAddTask)
blurWindowTask.addEventListener('click', (event) => {
    let container = event.target.closest('#blur-window-task')
    if (event.target === container) { blurWindowTask.style.visibility = 'hidden' }
})
addTaskButton.addEventListener('click', addTaskToScreen)
exitTaskButton.addEventListener('click', () => { blurWindowTask.style.visibility = 'hidden' })

blurWindowTaskEdit.addEventListener('click', (event) => {
    let container = event.target.closest('#blur-window-task-edit')
    if (event.target === container) { blurWindowTaskEdit.style.visibility = 'hidden' }
})
editTaskButton.addEventListener('click', editTask)
deleteTaskButton.addEventListener('click', deleteTask)

showTasks.addEventListener('click', crossOff)
showProjects.addEventListener('click', showProjectAtScreen)

function showProjectAtScreen(event) {
    let project = event.target.closest('.project')
    let title = document.getElementById('project-title')

    allProjects.forEach((element) => {
        if (element.id === project.id) {
            projectSelect = element
        }
    })

    title.textContent = projectSelect.name
    refreshInterface()
}

function addProjectToScreen() {
    let projectName = document.getElementById('project-name').value
    let newProject = new Project(projectName)

    allProjects.push(newProject)
    showProjects.insertAdjacentHTML('beforeend', newProject.htmlHook)
    blurWindowProject.style.visibility = 'hidden'
}

function showWindowAddTask() {
    title.value = ''
    priority.value = ''
    date.value = ''
    hour.value = ''
    blurWindowTask.style.visibility = 'visible'
}

function addTaskToScreen() {
    let task = new Task(title.value, priority.value, date.value, hour.value)
    allTasks.push(task)
    projectSelect.addTask(task)

    blurWindowTask.style.visibility = 'hidden'
    refreshInterface()
    progress()
}

function crossOff(event) {
    let taskContainer = event.target.closest('.content-task')
    let title = taskContainer.querySelector('.description p')
    let checkbox = taskContainer.querySelector('input[type=checkbox]')
    let editIcon = taskContainer.querySelector('img:last-child')

    if (event.target === editIcon) {
        projectSelect.tasks.forEach((task) => {
            if (task.id === editIcon.id) {
                taskSelect = task
            }
        })
        showWindowEditTask()
    } else {
        if (!title.classList.contains('crossOff')) {
            title.classList.add('crossOff')
            checkbox.checked = true
            projectSelect.tasks.forEach((task) => {
                if (task.title === title.textContent) {
                    task.checked = 'checked'
                    task.crossOff = 'class="crossOff"'
                    projectSelect.completeTask()
                }
            })
        } else {
            title.classList.remove('crossOff')
            checkbox.checked = false
            projectSelect.tasks.forEach((task) => {
                if (task.title === title.textContent) {
                    task.crossOff = ''
                    task.checked = ''
                    projectSelect.completeTask()
                }
            })
        }
    }
    progress()
}

function showWindowEditTask() {
    blurWindowTaskEdit.style.visibility = 'visible'

    projectSelect.tasks.forEach((task) => {
        if (task.id === taskSelect.id) {
            titleEdit.value = task.title
            priorityEdit.value = task.priority
            console.log(task.date)
            dateEdit.value = task.date
            hourEdit.value = task.hour
        }
    })

    titleTaskSelect = titleEdit.value
}

function editTask() {
    projectSelect.tasks.forEach((task) => {
        if (task.id === taskSelect.id) {
            task.editTask = {
                title: titleEdit.value,
                priority: priorityEdit.value,
                date: dateEdit.value,
                hour: hourEdit.value
            }
        }
    })

    blurWindowTaskEdit.style.visibility = 'hidden'
    refreshInterface()
}

function deleteTask() {
    allProjects.forEach((project) => {
        if (project.id === projectSelect.id) {
            project.deleteTask(titleTaskSelect)
        }
    })

    refreshInterface()
    blurWindowTaskEdit.style.visibility = 'hidden'
}

function refreshInterface() {
    showTasks.textContent = ''

    for (let i = 0; i < projectSelect.tasks.length; i++) {
        showTasks.insertAdjacentHTML('beforeend', projectSelect.tasks[i].htmlHook)
    }
}

function progress() {
    let project = document.getElementById(projectSelect.id)
    let projectCircle = project.querySelector('.progress-container')

    projectSelect.progress
    projectCircle.style.background = `conic-gradient(#076d61 ${projectSelect.progressStore}, #e0e0e0 0deg)`
}

function defaultInterface() {
    let defaultProject = new Project('My Projects')
    defaultProject.addTask(new Task('Titulo', 'Prioridad 1', '2026-01-20', '23:30'))
    defaultProject.addTask(new Task('Otro titulo', 'Prioridad 2', '2026-01-20', '23:30'))
    defaultProject.addTask(new Task('Otro titulo mas', 'Prioridad 3', '2026-01-20', '23:30'))
    defaultProject.addTask(new Task('4to titulo', 'Prioridad 4', '2026-01-20', '2330'))

    let defaultProject2 = new Project('My Project 2')
    defaultProject2.addTask(new Task('Titulo 1', 'Prioridad 1', '2026-01-20', '23:30'))
    defaultProject2.addTask(new Task('Titulo 2', 'Prioridad 2', '2026-01-20', '23:30'))
    defaultProject2.addTask(new Task('Titulo 3', 'Prioridad 3', '2026-01-20', '23:30'))
    defaultProject2.addTask(new Task('Titulo 4', 'Prioridad 4', '2026-01-20', '23:30'))

    allProjects.push(defaultProject)
    allProjects.push(defaultProject2)
    showProjects.insertAdjacentHTML('beforeend', defaultProject.htmlHook)
    showProjects.insertAdjacentHTML('beforeend', defaultProject2.htmlHook)

    projectSelect = allProjects[0]
    let element = document.getElementById(String(projectSelect.id))
    element.click()
}

defaultInterface()
