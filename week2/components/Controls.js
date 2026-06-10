import { state, setState } from "../state.js";

window.addEmployee = function () {
  const name = prompt("Enter name");
  if (!name) return;

  const newEmp = {
    id: Date.now(),
    name,
    score: 50,
    present: true
  };

  setState({
    employees: [...state.employees, newEmp]
  });
};

window.updateScore = function () {
  const id = Number(prompt("Enter ID"));
  const score = Number(prompt("Enter Score"));

  const updated = state.employees.map(emp =>
    emp.id === id ? { ...emp, score } : emp
  );

  setState({ employees: updated });
};

window.toggleAttendance = function (id) {
  const updated = state.employees.map(emp =>
    emp.id === id ? { ...emp, present: !emp.present } : emp
  );

  setState({ employees: updated });
};

window.editEmployee = function (id) {
  const name = prompt("New name");

  const updated = state.employees.map(emp =>
    emp.id === id ? { ...emp, name } : emp
  );

  setState({ employees: updated });
};

window.deleteEmployee = function (id) {
  const updated = state.employees.filter(emp => emp.id !== id);
  setState({ employees: updated });
};

window.searchEmployee = function (query) {
  const filtered = state.employees.filter(emp =>
    emp.name.toLowerCase().includes(query.toLowerCase())
  );

  setState({ employees: query ? filtered : state.employees });
};

window.downloadPDF = function () {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.text("Employee Report", 10, 10);

  const data = state.employees.map(emp => [
    emp.id, emp.name, emp.score, emp.present ? "Present" : "Absent"
  ]);

  doc.autoTable({
    head: [["ID", "Name", "Score", "Attendance"]],
    body: data
  });

  doc.save("employees.pdf");
};