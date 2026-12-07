
const savedStudents = localStorage.getItem("students");
let students = savedStudents ? JSON.parse(savedStudents) : [];

function getGrade(average) {
  if (average >= 80) {
    return "A+";
  } else if (average >= 70) {
    return "A";
  } else if (average >= 60) {
    return "A-";
  } else if (average >= 50) {
    return "B";
  } else if (average >= 40) {
    return "C";
  } else {
    return "F";
  }
}

function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}

function addStudent(event) {
  
  event.preventDefault();


  const name = document.getElementById("studentName").value.trim();
  const id = document.getElementById("studentId").value.trim();
  const englishRaw = document.getElementById("english").value.trim();
  const mathRaw = document.getElementById("math").value.trim();
  const computerRaw = document.getElementById("computer").value.trim();

  const messageEl = document.getElementById("message");

  if (
    name === "" ||
    id === "" ||
    englishRaw === "" ||
    mathRaw === "" ||
    computerRaw === ""
  ) {
    messageEl.textContent = "Please fill in all fields.";
    return;
  }

  
  const english = Number(englishRaw);
  const math = Number(mathRaw);
  const computer = Number(computerRaw);

  
  if (
    !Number.isFinite(english) ||
    english < 0 ||
    english > 100 ||
    !Number.isFinite(math) ||
    math < 0 ||
    math > 100 ||
    !Number.isFinite(computer) ||
    computer < 0 ||
    computer > 100
  ) {
    messageEl.textContent = "Marks must be between 0 and 100.";
    return;
  }

  
  const duplicate = students.find(
    (student) => student.id.toLowerCase() === id.toLowerCase()
  );
  if (duplicate) {
    messageEl.textContent = "This Student ID already exists.";
    return;
  }

  
  const marks = [english, math, computer];
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const average = total / marks.length;
  const grade = getGrade(average);

  
  const student = {
    name,
    id,
    marks,
    total,
    average,
    grade
  };

  
  students.push(student);

 
  saveData();

  
  document.getElementById("resultForm").reset();

  
  messageEl.textContent = "Student result added successfully!";

  
  displayStudents();
}


function displayStudents() {
  const resultTable = document.getElementById("resultTable");
  resultTable.innerHTML = "";

  const searchText = document.getElementById("searchInput").value.toLowerCase();
  const selectedGrade = document.getElementById("gradeFilter").value;

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(searchText) ||
      student.id.toLowerCase().includes(searchText);
    const matchesGrade =
      selectedGrade === "All" || student.grade === selectedGrade;

    return matchesSearch && matchesGrade;
  });

  filteredStudents.forEach((student) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = student.name;

    const idCell = document.createElement("td");
    idCell.textContent = student.id;

    const totalCell = document.createElement("td");
    totalCell.textContent = student.total;

    const averageCell = document.createElement("td");
    averageCell.textContent = Number(student.average).toFixed(2);

    const gradeCell = document.createElement("td");
    gradeCell.textContent = student.grade;

    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", function () {
      deleteStudent(student.id);
    });

    actionCell.appendChild(deleteBtn);
    row.append(nameCell, idCell, totalCell, averageCell, gradeCell, actionCell);
    resultTable.appendChild(row);
  });

  const totalMarksSum = students.reduce((sum, student) => sum + student.total, 0);
  const classAverage =
    students.length > 0 ? totalMarksSum / (students.length * 3) : 0;

  const summaryEl = document.getElementById("summary");
  summaryEl.textContent = `Total Students: ${students.length} | Class Average: ${classAverage.toFixed(2)}`;
}


function deleteStudent(id) {
 
  const student = students.find((item) => item.id === id);
  if (!student) {
    return;
  }

  
  const confirmed = confirm(`Delete result of ${student.name}?`);

  if (confirmed) {
    students = students.filter((item) => item.id !== id);
    saveData();
    displayStudents();
  }
}

document.getElementById("resultForm").addEventListener("submit", addStudent);
document.getElementById("searchInput").addEventListener("input", displayStudents);
document.getElementById("gradeFilter").addEventListener("change", displayStudents);


displayStudents();