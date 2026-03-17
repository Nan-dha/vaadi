// Load data or initialize
let students = JSON.parse(localStorage.getItem("students")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

// Save data
function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
  localStorage.setItem("tasks", JSON.stringify(tasks));
  localStorage.setItem("submissions", JSON.stringify(submissions));
}

// Add student
function addStudent() {
  let name = document.getElementById("studentName").value;
  if (!name) return alert("Enter name");

  students.push({ id: Date.now(), name });
  saveData();
  loadDropdowns();
  alert("Student added");
}

// Add task
function addTask() {
  let title = document.getElementById("taskTitle").value;
  let total = document.getElementById("totalQuestions").value;

  if (!title || !total) return alert("Enter details");

  tasks.push({ id: Date.now(), title, total });
  saveData();
  loadDropdowns();
  alert("Task added");
}

// Load dropdowns
function loadDropdowns() {
  let studentSelect = document.getElementById("studentSelect");
  let taskSelect = document.getElementById("taskSelect");

  studentSelect.innerHTML = "";
  taskSelect.innerHTML = "";

  students.forEach(s => {
    studentSelect.innerHTML += `<option value="${s.id}">${s.name}</option>`;
  });

  tasks.forEach(t => {
    taskSelect.innerHTML += `<option value="${t.id}">${t.title}</option>`;
  });
}

// Submit task
function submitTask() {
  let studentId = document.getElementById("studentSelect").value;
  let taskId = document.getElementById("taskSelect").value;
  let completed = document.getElementById("completed").value;

  if (!completed) return alert("Enter completed count");

  submissions.push({
    studentId,
    taskId,
    completed: parseInt(completed)
  });

  saveData();
  alert("Submitted");
}

// Ranking
function showRanking() {
  let scores = {};

  submissions.forEach(sub => {
    if (!scores[sub.studentId]) {
      scores[sub.studentId] = 0;
    }
    scores[sub.studentId] += sub.completed;
  });

  let result = students.map(s => ({
    name: s.name,
    score: scores[s.id] || 0
  }));

  result.sort((a, b) => b.score - a.score);

  let list = document.getElementById("rankingList");
  list.innerHTML = "";

  result.slice(0, 3).forEach((r, index) => {
    list.innerHTML += `<li>Rank ${index + 1}: ${r.name} (${r.score})</li>`;
  });
}

// Initial load
loadDropdowns();