const exercises = ["คาร์ดิโอ", "เวทเทรนนิ่ง", "ยืดเหยียด"];

const form = document.getElementById("add-form");
const nameInput = document.getElementById("exercise-name");
const list = document.getElementById("exercise-list");

function saveEdit(index, li) {
  const input = li.querySelector("input");
  const name = input.value.trim();
  if (name === "") return;
  exercises[index] = name;
  render();
}

function startEdit(index, li) {
  li.innerHTML = "";

  const input = document.createElement("input");
  input.type = "text";
  input.value = exercises[index];
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") saveEdit(index, li);
  });

  const saveButton = document.createElement("button");
  saveButton.textContent = "บันทึก";
  saveButton.addEventListener("click", () => saveEdit(index, li));

  li.appendChild(input);
  li.appendChild(saveButton);
  input.focus();
}

function render() {
  list.innerHTML = "";
  exercises.forEach((name, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = name;

    const editButton = document.createElement("button");
    editButton.textContent = "แก้ไข";
    editButton.className = "edit-button";
    editButton.addEventListener("click", () => startEdit(index, li));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "ลบ";
    deleteButton.className = "delete-button";
    deleteButton.addEventListener("click", () => {
      exercises.splice(index, 1);
      render();
    });

    li.appendChild(text);
    li.appendChild(editButton);
    li.appendChild(deleteButton);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  if (name === "") return;
  exercises.push(name);
  nameInput.value = "";
  render();
});

render();
