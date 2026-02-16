function toggleFacultyPassword() {
  const pass = document.getElementById("facultyPassword");
  pass.type = pass.type === "password" ? "text" : "password";
}

function facultyLogin() {
  window.location.href = "faculty-dashboard.html";
}