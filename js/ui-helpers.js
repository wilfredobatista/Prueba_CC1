// ui-helpers.js
// Utilidades de UI confusas, con responsabilidades mezcladas

// Función enorme para crear elementos de lista de tareas
function createTaskListItem(task, index, onEdit, onDelete) {
  var li = document.createElement("li");
  li.className = "item-card";

  var row = document.createElement("div");
  row.className = "item-title-row";

  var title = document.createElement("h4");
  title.textContent = task.title || "(sin título)";

  var badge = document.createElement("span");
  badge.className = "badge " + (task.priority || "media");
  badge.textContent = (task.priority || "media").toUpperCase();

  row.appendChild(title);
  row.appendChild(badge);

  var desc = document.createElement("p");
  desc.className = "item-desc";
  desc.textContent = task.description || "";

  var meta = document.createElement("div");
  meta.className = "item-meta";
  var dateSpan = document.createElement("span");
  dateSpan.textContent = "Creada: " + (task.createdAt || "desconocida");
  var idSpan = document.createElement("span");
  idSpan.textContent = "Id #" + index;
  meta.appendChild(dateSpan);
  meta.appendChild(idSpan);

  var actions = document.createElement("div");
  actions.className = "item-actions";

  var editBtn = document.createElement("button");
  editBtn.textContent = "Editar";
  editBtn.onclick = function () {
    onEdit(index, task);
  };

  var deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Eliminar";
  deleteBtn.className = "danger";
  deleteBtn.onclick = function () {
    onDelete(index);
  };

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(row);
  li.appendChild(desc);
  li.appendChild(meta);
  li.appendChild(actions);

  return li;
}

// Función casi igual para notas (duplicación evidente)
function createNoteListItem(note, index, onEdit, onDelete) {
  var li = document.createElement("li");
  li.className = "item-card";

  var row = document.createElement("div");
  row.className = "item-title-row";

  var title = document.createElement("h4");
  title.textContent = note.title || "(nota sin título)";

  var badge = document.createElement("span");
  badge.className = "badge baja";
  badge.textContent = "NOTA";

  row.appendChild(title);
  row.appendChild(badge);

  var desc = document.createElement("p");
  desc.className = "item-desc";
  desc.textContent = note.content || "";

  var meta = document.createElement("div");
  meta.className = "item-meta";
  var dateSpan = document.createElement("span");
  dateSpan.textContent = "Guardada: " + (note.createdAt || "desconocida");
  var idSpan = document.createElement("span");
  idSpan.textContent = "Id #" + index;
  meta.appendChild(dateSpan);
  meta.appendChild(idSpan);

  var actions = document.createElement("div");
  actions.className = "item-actions";

  var editBtn = document.createElement("button");
  editBtn.textContent = "Editar";
  editBtn.onclick = function () {
    onEdit(index, note);
  };

  var deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Eliminar";
  deleteBtn.className = "danger";
  deleteBtn.onclick = function () {
    onDelete(index);
  };

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(row);
  li.appendChild(desc);
  li.appendChild(meta);
  li.appendChild(actions);

  return li;
}
