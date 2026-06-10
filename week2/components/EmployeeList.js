export function EmployeeList(employees) {
  return `
    <input type="text" placeholder="Search..." onkeyup="searchEmployee(this.value)">

    <table>
      <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Score</th>
        <th>Attendance</th>
        <th>Action</th>
      </tr>

      ${employees.map(emp => `
        <tr>
          <td>${emp.id}</td>
          <td>${emp.name}</td>
          <td>${emp.score}</td>
          <td>
            <button onclick="toggleAttendance(${emp.id})">
              ${emp.present ? "Present" : "Absent"}
            </button>
          </td>
          <td>
            <button onclick="editEmployee(${emp.id})">Edit</button>
            <button onclick="deleteEmployee(${emp.id})">Delete</button>
          </td>
        </tr>
      `).join("")}
    </table>
  `;
}