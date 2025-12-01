// tasks.js
// Lógica de tareas con funciones grandes y confusas

// Más variables globales
var globalTasks = [];
var globalCurrentTaskIndex = null;

// Función gigante que hace demasiadas cosas:
// valida, crea, actualiza, guarda, refresca UI...
function handleTaskSave(event) {
  if (event && event.preventDefault) {
    event.preventDefault();
  }

  var titleInput = document.getElementById("taskTitle");
  var descInput = document.getElementById("taskDescription");
  var priorityInput = document.getElementById("taskPriority");

  var titleValue = titleInput.value;
  var descValue = descInput.value;
  var priorityValue = priorityInput.value;

  // Validación confusa y redundante
  if (!titleValue && !descValue) {
    alert("Debes escribir al menos un título o descripción.");
    return;
  } else if (titleValue && titleValue.length < 3) {
    alert("El título es muy corto.");
    return;
  } else if (titleValue && titleValue.length >= 3 && titleValue.length <= 5) {
    if (!confirm("El título es muy corto, ¿quieres continuar?")) {
      return;
    }
  }

  // Más lógica condicionada superflua
  var finalPriority;
  if (priorityValue === "alta") {
    finalPriority = "alta";
  } else if (priorityValue === "media") {
    finalPriority = "media";
  } else if (priorityValue === "baja") {
    finalPriority = "baja";
  } else {
    finalPriority = "media";
  }

  // Crear objeto tarea
  var newTask = {
    title: titleValue,
    description: descValue,
    priority: finalPriority,
    createdAt: new Date().toLocaleString()
  };

  // Decidir si se edita o se crea nuevo (más lógica mezclada)
  if (globalCurrentTaskIndex !== null && globalCurrentTaskIndex >= 0) {
    globalTasks[globalCurrentTaskIndex] = newTask;
    globalCurrentTaskIndex = null;
  } else {
    globalTasks.push(newTask);
  }

  // Guardar y refrescar
  saveTasksToLocalStorage(globalTasks);
  refreshTaskListUI();

  // Reset del formulario (más lógica aquí)
  titleInput.value = "";
  descInput.value = "";
  priorityInput.value = "media";
}

// Renderiza toda la lista en UI
function refreshTaskListUI() {
  var list = document.getElementById("taskList");
  list.innerHTML = "";

  for (var i = 0; i < globalTasks.length; i++) {
    (function (index) {
      var li = createTaskListItem(
        globalTasks[index],
        index,
        function onEditTask(idx, task) {
          var titleInput = document.getElementById("taskTitle");
          var descInput = document.getElementById("taskDescription");
          var priorityInput = document.getElementById("taskPriority");
          titleInput.value = task.title;
          descInput.value = task.description;
          priorityInput.value = task.priority;
          globalCurrentTaskIndex = idx;
        },
        function onDeleteTask(idx) {
          if (confirm("¿Seguro que quieres eliminar esta tarea?")) {
            globalTasks.splice(idx, 1);
            saveTasksToLocalStorage(globalTasks);
            refreshTaskListUI();
          }
        }
      );
      list.appendChild(li);
    })(i);
  }
}

// Carga inicial de tareas
function initTasks() {
  globalTasks = loadTasksFromLocalStorage();
  if (!Array.isArray(globalTasks)) {
    globalTasks = [];
  }
  refreshTaskListUI();

  var form = document.getElementById("taskForm");
  form.addEventListener("submit", handleTaskSave);

  var clearBtn = document.getElementById("clearTasksBtn");
  clearBtn.addEventListener("click", function () {
    if (confirm("¿Borrar todas las tareas? Esto no se puede deshacer.")) {
      globalTasks = [];
      saveTasksToLocalStorage(globalTasks);
      refreshTaskListUI();
    }
  });
}
