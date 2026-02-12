const inputTitle = document.querySelector("#title");
const inputDesc = document.querySelector("#desc");
const inputBtn = document.querySelector("form");

const list = document.querySelector("#todo-list");
const template = document.querySelector("template");

let todoList = localStorage.getItem("todoList")
  ? JSON.parse(localStorage.getItem("todoList"))
  : [];

function setObjects() {
  let obj = {
    id: Math.floor(Math.random() * 100000),
    title: inputTitle.value,
    desc: inputDesc.value,
    line: false,
  };
  todoList.push(obj);
  localStorage.setItem("todoList", JSON.stringify(todoList));

  inputTitle.value = "";
  inputDesc.value = "";
}

inputBtn.addEventListener("submit", () => {
  setObjects();
  displayObjects();
});

function displayObjects() {
  todoList.map((item) => {
    let clone = template.content.cloneNode(true);
    let title = clone.querySelector("#todo-title");
    let desc = clone.querySelector("#todo-desc");
    let deleteBtn = clone.querySelector("#delete-btn");
    let check = clone.querySelector("#todo-check");

    title.textContent = item.title;
    desc.textContent = item.desc;

    deleteBtn.addEventListener("click", () => {
      todoList = todoList.filter((obj) => obj.id !== item.id);
      localStorage.setItem("todoList", JSON.stringify(todoList));
      list.innerHTML = "";
      displayObjects();
    });

    check.checked = item.line;
    checkLine(item.line, item, title, desc, check);
    check.addEventListener("change", () => {
      checkLine(check.checked, item, title, desc, check);
    });

    list.appendChild(clone);
  });
}

displayObjects();

function checkLine(condition, item, title, desc, check) {
  if (condition) {
    title.style.textDecoration = "line-through";
    desc.style.textDecoration = "line-through";
    item.line = true;
    localStorage.setItem("todoList", JSON.stringify(todoList));
    check.checked = true;
  } else {
    title.style.textDecoration = "none";
    desc.style.textDecoration = "none";
    item.line = false;
    localStorage.setItem("todoList", JSON.stringify(todoList));
  }
}


