const noteTitle =
    document.getElementById("noteTitle");

const noteContent =
    document.getElementById("noteContent");

const addNoteBtn =
    document.getElementById("addNoteBtn");

const notesContainer =
    document.getElementById("notesContainer");

const searchInput =
    document.getElementById("searchInput");

let notes =
    JSON.parse(
        localStorage.getItem("notes")
    ) || [];

let editId = null;

// RENDER NOTES

function renderNotes(filteredNotes = notes){

    notesContainer.innerHTML = "";

    if(filteredNotes.length === 0){

        notesContainer.innerHTML =
            "<h2>No Notes Found</h2>";

        return;
    }

    filteredNotes.forEach(note => {

        const noteCard =
            document.createElement("div");

        noteCard.classList.add("note");

        noteCard.innerHTML = `
            <h3>${note.title}</h3>

            <p>${note.content}</p>

            <div class="actions">

                <button
                    class="edit-btn"
                    onclick="editNote('${note.id}')"
                >
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteNote('${note.id}')"
                >
                    Delete
                </button>

            </div>
        `;

        notesContainer.appendChild(noteCard);

    });

}

// SAVE NOTES

function saveNotes(){

    localStorage.setItem(
        "notes",
        JSON.stringify(notes)
    );

}

// ADD / UPDATE NOTE

addNoteBtn.addEventListener("click", () => {

    const title =
        noteTitle.value.trim();

    const content =
        noteContent.value.trim();

    if(!title || !content){

        alert(
            "Please fill all fields"
        );

        return;
    }

    if(editId){

        notes = notes.map(note => {

            if(note.id === editId){

                return {
                    ...note,
                    title,
                    content
                };
            }

            return note;

        });

        editId = null;

        addNoteBtn.textContent =
            "Add Note";

    }else{

        notes.unshift({

            id: Date.now(),

            title,

            content

        });

    }

    saveNotes();

    renderNotes();

    noteTitle.value = "";
    noteContent.value = "";

});

// EDIT NOTE

function editNote(id){

    const note =
        notes.find(
            note => note.id == id
        );

    noteTitle.value =
        note.title;

    noteContent.value =
        note.content;

    editId = id;

    addNoteBtn.textContent =
        "Update Note";

}

// DELETE NOTE

function deleteNote(id){

    if(
        !confirm(
            "Delete this note?"
        )
    ) return;

    notes =
        notes.filter(
            note => note.id != id
        );

    saveNotes();

    renderNotes();

}

// SEARCH NOTES

searchInput.addEventListener(
    "input",
    () => {

        const value =
            searchInput.value
            .toLowerCase();

        const filtered =
            notes.filter(note => {

                return (
                    note.title
                    .toLowerCase()
                    .includes(value)

                    ||

                    note.content
                    .toLowerCase()
                    .includes(value)
                );

            });

        renderNotes(filtered);

    }
);

// INITIAL LOAD

renderNotes();