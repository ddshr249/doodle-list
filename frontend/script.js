const notesContainer =
  document.getElementById("notesContainer");

function addNote() {

  const noteText =
    document.getElementById("noteText").value;

  if(noteText.trim() === "") {

    alert("Write something!");

    return;
  }

  const noteDiv =
    document.createElement("div");

  noteDiv.classList.add("sticky-note");

  noteDiv.innerHTML = `

    <p>${noteText}</p>

    <button class="deleteBtn">
      Delete
    </button>

  `;

  notesContainer.appendChild(noteDiv);

  document.getElementById("noteText").value = "";

  const deleteBtn =
    noteDiv.querySelector(".deleteBtn");

  deleteBtn.addEventListener("click", () => {

    noteDiv.remove();

  });
}