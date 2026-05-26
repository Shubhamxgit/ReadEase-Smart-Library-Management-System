requireLogin();

async function loadDashboard() {
  const student = getStudent();
  document.getElementById("welcome").textContent = `Welcome, ${student.name}`;

  const records = await apiRequest(`/borrow/student/${student.student_id}`);
  const active = records.filter((record) => !record.return_date);
  const overdue = records.filter((record) => record.borrow_status === "Overdue");

  document.getElementById("dashboardCards").innerHTML = `
    <article class="card"><h3>Total Borrow Records</h3><p class="status">${records.length}</p></article>
    <article class="card"><h3>Currently Borrowed</h3><p class="status ok">${active.length}</p></article>
    <article class="card"><h3>Overdue</h3><p class="status bad">${overdue.length}</p></article>
  `;

  document.getElementById("borrowTable").innerHTML = renderBorrowTable(records);
}

function renderBorrowTable(records) {
  if (records.length === 0) {
    return "<p class='muted'>No borrow records yet.</p>";
  }

  return `
    <table>
      <thead>
        <tr><th>Book</th><th>Copy</th><th>Borrow Date</th><th>Due Date</th><th>Status</th></tr>
      </thead>
      <tbody>
        ${records.map((record) => `
          <tr>
            <td>${record.title}</td>
            <td>${record.copy_id}</td>
            <td>${record.borrow_date}</td>
            <td>${record.due_date}</td>
            <td><span class="status ${record.borrow_status === "Overdue" ? "bad" : "ok"}">${record.borrow_status}</span></td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

loadDashboard().catch((error) => {
  document.getElementById("borrowTable").textContent = error.message;
});
