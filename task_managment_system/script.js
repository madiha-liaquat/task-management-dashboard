const newTaskBtn = document.querySelector('.new-task-btn');
const taskModal = document.getElementById('task-modal');
const closeBtn = document.getElementById('modal-close-btn');
const addBtn = document.getElementById('modal-add-btn');
const modalTaskInput = document.getElementById('modal-task-input');

const myTaskWidget = document.querySelector('.top-right-widget');

function openModal () {
    taskModal.classList.remove('modal-hidden'); 
    modalTaskInput.focus();
}

function closeModal () {
    taskModal.classList.add('modal-hidden'); 
    modalTaskInput.value = "";
}

function handleAddTask () {
    const taskText = modalTaskInput.value.trim();

    if (taskText === ""){
        alert("Please enter a valid task name!");
        return;
    }

    const taskItem = document.createElement('div');
    taskItem.style.padding = "10px";
    taskItem.style.marginTop = "10px";
    taskItem.style.borderBottom = "1px solid #eee";
    taskItem.style.display = "flex";
    taskItem.style.justifyContent = "space-between";

    taskItem.innerHTML = `
    <span>${taskText}</span>
    <button style=
    "color:red; 
    border:none; 
    background:none; 
    cursor:pointer;" 
    onclick="this.parentElement.remove()">Done</button>
    `;

    myTaskWidget.appendChild(taskItem);
    closeModal ();

}

newTaskBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
addBtn.addEventListener('click', handleAddTask);
