requireLogin();

async function loadReturnList() {
  const student = getStudent();
  const records = await apiRequest(`/borrow/student/${student.student_id}`);
  const active = records.filter((record) => !record.return_date);

  if (active.length === 0) {
    document.getElementById("returnList").innerHTML = "<p class='muted'>No active borrowed books.</p>";
    return;
  }

  document.getElementById("returnList").innerHTML = active.map((record) => `
    <article class="card">
      <h3>${record.title}</h3>
      <p><strong>Due date:</strong> ${record.due_date}</p>
      <p><strong>Status:</strong> <span class="status ${record.borrow_status === "Overdue" ? "bad" : "ok"}">${record.borrow_status}</span></p>
      <button onclick="returnBook(${record.borrow_id})">Return Book</button>
    </article>
  `).join("");
}

async function returnBook(borrowId) {
  try {
    await apiRequest(`/borrow/return/${borrowId}`, { method: "PUT" });
    loadReturnList();
  } catch (error) {
    alert(error.message);
  }
}

loadReturnList();
