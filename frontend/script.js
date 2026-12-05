
const API_URL = "http://localhost:8080/api/training-programs";

const form = document.getElementById("programForm");
const tableBody = document.getElementById("programTableBody");

// GET: Load all training programs
async function loadPrograms() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load programs");
        }

        const programs = await response.json();

        tableBody.innerHTML = "";

        programs.forEach(program => {
            const row = document.createElement("tr");

            const values = [
                program.programId,
                program.programName,
                program.technology,
                program.courseLevel,
                program.durationWeeks,
                program.totalHours,
                program.courseFee,
                program.trainerName,
                program.programStatus ? "Active" : "Inactive"
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";
            editButton.onclick = () => editProgram(program);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";
            deleteButton.onclick = () => deleteProgram(program.programId);

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        });

    } catch (error) {
        alert("Error loading programs: " + error.message);
    }
}

// POST: Add a new training program
form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const id = document.getElementById("programId").value;

    const program = {
        programName: document.getElementById("programName").value,
        technology: document.getElementById("technology").value,
        courseLevel: document.getElementById("courseLevel").value,
        durationWeeks: Number(document.getElementById("durationWeeks").value),
        totalHours: Number(document.getElementById("totalHours").value),
        courseFee: Number(document.getElementById("courseFee").value),
        trainerName: document.getElementById("trainerName").value,
        programStatus: document.getElementById("programStatus").checked
    };

    try {
        let response;

        if (id) {
            // PUT: Update existing program
            response = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(program)
            });
        } else {
            // POST: Add new program
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(program)
            });
        }

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        alert(id ? "Program updated successfully!" : "Program added successfully!");

        resetForm();
        loadPrograms();

    } catch (error) {
        alert("Error: " + error.message);
    }
});

// Edit: Display existing program details in the form
function editProgram(program) {
    document.getElementById("programId").value = program.programId;
    document.getElementById("programName").value = program.programName;
    document.getElementById("technology").value = program.technology;
    document.getElementById("courseLevel").value = program.courseLevel;
    document.getElementById("durationWeeks").value = program.durationWeeks;
    document.getElementById("totalHours").value = program.totalHours;
    document.getElementById("courseFee").value = program.courseFee;
    document.getElementById("trainerName").value = program.trainerName;
    document.getElementById("programStatus").checked = program.programStatus;

    document.getElementById("formTitle").textContent = "Update Training Program";
    document.getElementById("submitBtn").textContent = "Update Program";
    document.getElementById("cancelBtn").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// DELETE: Delete a training program
async function deleteProgram(id) {
    if (!confirm("Are you sure you want to delete this program?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete program");
        }

        alert("Program deleted successfully!");
        loadPrograms();

    } catch (error) {
        alert("Error: " + error.message);
    }
}

// Reset the form
function resetForm() {
    form.reset();

    document.getElementById("programId").value = "";
    document.getElementById("formTitle").textContent = "Add Training Program";
    document.getElementById("submitBtn").textContent = "Add Program";
    document.getElementById("cancelBtn").hidden = true;
}

// Load programs when the page opens
loadPrograms();
