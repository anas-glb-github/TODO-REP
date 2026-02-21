let taskdata = {};
const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done = document.querySelector("#done");
let dragElement = null;
const columns = [todo, progress, done];

if(localStorage.getItem("tasks")){
    const data = JSON.parse(localStorage.getItem("tasks"));
    for(const col in data){
       const column = document.querySelector(`#${col}`);
       data[col].forEach(task=>{
         let div = document.createElement("div");
         div.classList.add("task");
         div.setAttribute("draggable",true);
         div.innerHTML =
           `<h2>${task.title}</h2>
            <p>${task.desc}</p>
            <button>Delete</button>
            `
         column.appendChild(div);

         div.addEventListener("dragstart",(e)=>{
            dragElement = div;
         });

         // Delete button fix
         div.querySelector("button").addEventListener("click",()=>{
            div.remove();
            saveTasks();
         });
       })
    }
}

console.log(todo,progress,done);

const tasks = document.querySelectorAll(".task");
tasks.forEach(task =>{
    task.addEventListener("dragstart",(e)=>{
        dragElement = task;
    })
})

// SAVE FUNCTION (same structure, just separated)
function saveTasks(){
    columns.forEach(col=>{
        const tasks = col.querySelectorAll(".task");
        taskdata[col.id] = Array.from(tasks).map(t=>{
            return{
                title : t.querySelector("h2").innerText,
                desc : t.querySelector("p").innerText
            }
        })
        const count = col.querySelector(".right");
        count.textContent = `Count : ${tasks.length}`;
    });
    localStorage.setItem("tasks",JSON.stringify(taskdata));
}

// ADDED DRAGGING EFFECT 
function addeffect(column){
    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        column.classList.remove("hover-over");
    })
    column.addEventListener("dragover",(e)=>{
        e.preventDefault();
    })
    column.addEventListener("drop",(e)=>{
        e.preventDefault();
        column.appendChild(dragElement);
        column.classList.remove("hover-over");
        saveTasks();
    })
}

addeffect(todo);
addeffect(progress);
addeffect(done);

// MODAL
const modaltoggle = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const bg = document.querySelector(".bg");

modaltoggle.addEventListener("click",()=>{
   modal.classList.toggle("active");
})

bg.addEventListener("click",()=>{
    modal.classList.remove("active");
})

const addnewtask  = document.querySelector("#add-new-task");

addnewtask.addEventListener("click",()=>{
    let tasktitle = document.querySelector("#task-title").value;
    let taskdesc = document.querySelector("#task-desc").value;

    if(tasktitle !== "" && taskdesc !== ""){
        let div = document.createElement("div");
        div.classList.add("task");
        div.setAttribute("draggable",true);
        div.innerHTML =
           `<h2>${tasktitle}</h2>
            <p>${taskdesc}</p>
            <button>Delete</button>
            `

        div.addEventListener("dragstart",()=>{
            dragElement = div;
        })

        div.querySelector("button").addEventListener("click",()=>{
            div.remove();
            saveTasks();
        });

        todo.appendChild(div);
        modal.classList.remove("active");

        saveTasks(); // important fix
    }
})