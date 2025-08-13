
const box = document.getElementById("ipbox");
const listcontent = document.getElementById("uolist");
fetch('/tasks')
    .then(res => res.json())
    .then(data => {
        data.forEach(task => createTaskElement(task));
    })

function createTaskElement(task) {
    
        let li = document.createElement('li');
        li.innerText = task.text;
        li.style.fontWeight = "bold";
        li.style.fontSize = "19px";
        li.style.cursor = "pointer";
        li.style.position = "relative";
        
        let trashIcon = document.createElement('i');
        trashIcon.className = 'fa-solid fa-trash';
        li.appendChild(trashIcon);
        trashIcon.style.textDecoration = "none";

        li.addEventListener('click', () => {
            if (li.style.textDecoration === "line-through") {
                li.style.textDecoration = "none";
                li.classList.remove("element");
            }
            else {
                li.style.textDecoration = "line-through";  
                li.classList.add("element");
            }
        })
        listcontent.appendChild(li);

            trashIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        fetch(`/tasks/${task.id}`, { method: 'DELETE' })
            .then(res => res.json())
            .then(() => {
                li.remove();
            });
    });
};
function addtask() {
    if (box.value === '') {
        alert("You must write some task!");
    } else {
        fetch('/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ task: box.value })
        })
        .then(res => res.json())
        .then(newTask => {
            createTaskElement(newTask);
            box.value = "";
        });
    }
}

