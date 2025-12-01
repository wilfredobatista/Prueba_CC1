// storage.js
// Módulo lleno de duplicación y malas prácticas para acceder a localStorage

// Variables globales (mala práctica)
var TASKS_KEY = "chaotic_tasks";
var NOTES_KEY = "chaotic_notes";

// Funciones extremadamente similares para tareas y notas (duplicación)

// Guarda tareas en localStorage
function saveTasksToLocalStorage(tasksArray) {
  if (!tasksArray) {
    tasksArray = [];
  }
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasksArray));
  } catch (e) {
    console.error("Error guardando tareas en localStorage", e);
  }
}

// Carga tareas desde localStorage
function loadTasksFromLocalStorage() {
  var raw = localStorage.getItem(TASKS_KEY);
  if (raw === null || raw === undefined || raw === "") {
    return [];
  }
  try {
    var parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    } else {
      return [];
    }
  } catch (e) {
    console.error("Error leyendo tareas desde localStorage", e);
    return [];
  }
}

// Guarda notas en localStorage (misma lógica casi igual)
function saveNotesToLocalStorage(notesArray) {
  if (!notesArray) {
    notesArray = [];
  }
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notesArray));
  } catch (e) {
    console.error("Error guardando notas en localStorage", e);
  }
}

// Carga notas desde localStorage (misma lógica casi igual)
function loadNotesFromLocalStorage() {
  var raw = localStorage.getItem(NOTES_KEY);
  if (raw === null || raw === undefined || raw === "") {
    return [];
  }
  try {
    var parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    } else {
      return [];
    }
  } catch (e) {
    console.error("Error leyendo notas desde localStorage", e);
    return [];
  }
}
