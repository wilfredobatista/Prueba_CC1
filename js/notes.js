// notes.js
// Lógica de notas, muy parecida a la de tareas (duplicación adrede)

var globalNotes = [];
var globalCurrentNoteIndex = null;

// Otra función gigante con muchas rutas lógicas
function handleNoteSave(event) {
  if (event && event.preventDefault) {
    event.preventDefault();
  }

  var titleInput = document.getElementById("noteTitle");
  var contentInput = document.getElementById("noteContent");

  var titleValue = titleInput.value;
  var contentValue = contentInput.value;

  // Validación poco clara
  if (!titleValue && !contentValue) {
    alert("La nota no puede estar vacía.");
    return;
  } else if (contentValue && contentValue.length < 5) {
    if (!confirm("El contenido es muy corto, ¿seguro que quieres guardarla?")) {
      return;
    }
  } else if (contentValue && contentValue.length > 200 && !titleValue) {
    alert("Si la nota es muy larga, es mejor que tenga un título.");
  }

  var note = {
    title: titleValue,
    content: contentValue,
    createdAt: new Date().toLocaleString()
  };

  if (globalCurrentNoteIndex !== null && globalCurrentNoteIndex >= 0) {
    globalNotes[globalCurrentNoteIndex] = note;
    globalCurrentNoteIndex = null;
  } else {
    globalNotes.push(note);
  }

  saveNotesToLocalStorage(globalNotes);
  refreshNotesListUI();

  titleInput.value = "";
  contentInput.value = "";
}

function refreshNotesListUI() {
  var list = document.getElementById("noteList");
  list.innerHTML = "";

  for (var i = 0; i < globalNotes.length; i++) {
    (function (index) {
      var li = createNoteListItem(
        globalNotes[index],
        index,
        function onEditNote(idx, note) {
          var titleInput = document.getElementById("noteTitle");
          var contentInput = document.getElementById("noteContent");
          titleInput.value = note.title;
          contentInput.value = note.content;
          globalCurrentNoteIndex = idx;
        },
        function onDeleteNote(idx) {
          if (confirm("¿Seguro que quieres eliminar esta nota?")) {
            globalNotes.splice(idx, 1);
            saveNotesToLocalStorage(globalNotes);
            refreshNotesListUI();
          }
        }
      );
      list.appendChild(li);
    })(i);
  }
}

function initNotes() {
  globalNotes = loadNotesFromLocalStorage();
  if (!Array.isArray(globalNotes)) {
    globalNotes = [];
  }
  refreshNotesListUI();

  var form = document.getElementById("noteForm");
  form.addEventListener("submit", handleNoteSave);

  var clearBtn = document.getElementById("clearNotesBtn");
  clearBtn.addEventListener("click", function () {
    if (confirm("¿Borrar todas las notas?")) {
      globalNotes = [];
      saveNotesToLocalStorage(globalNotes);
      refreshNotesListUI();
    }
  });
}
