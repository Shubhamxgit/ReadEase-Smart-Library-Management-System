function toNumberArray(value) {
  return value
    .split(",")
    .map((item) => Number(item.trim()))
    .filter(Boolean);
}

async function handleForm(formId, path, bodyBuilder) {
  document.getElementById(formId).addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
      const data = await apiRequest(path, {
        method: "POST",
        body: JSON.stringify(bodyBuilder())
      });

      document.getElementById("adminMessage").textContent = data.message;
      event.target.reset();
      loadAdminTables();
    } catch (error) {
      document.getElementById("adminMessage").textContent = error.message;
    }
  });
}

handleForm("authorForm", "/admin/authors", () => ({
  author_name: document.getElementById("authorName").value
}));

handleForm("categoryForm", "/admin/categories", () => ({
  category_name: document.getElementById("categoryName").value
}));

handleForm("bookForm", "/admin/books", () => ({
  title: document.getElementById("bookTitle").value,
  isbn: document.getElementById("bookIsbn").value,
  published_year: document.getElementById("bookYear").value,
  author_ids: toNumberArray(document.getElementById("authorIds").value),
  category_ids: toNumberArray(document.getElementById("categoryIds").value)
}));

handleForm("copyForm", "/admin/copies", () => ({
  book_id: document.getElementById("copyBookId").value
}));

async function loadAdminTables() {
  const [students, records, overdue] = await Promise.all([
    apiRequest("/admin/students"),
    apiRequest("/admin/borrow-records"),
    apiRequest("/admin/overdue")
  ]);

  document.getElementById("studentsTable").innerHTML = renderTable(students);
  document.getElementById("recordsTable").innerHTML = renderTable(records);
  document.getElementById("overdueTable").innerHTML = renderTable(overdue);
}

function renderTable(rows) {
  if (rows.length === 0) {
    return "<p class='muted'>No records found.</p>";
  }

  const columns = Object.keys(rows[0]);

  return `
    <table>
      <thead><tr>${columns.map((column) => `<th>${column}</th>`).join("")}</tr></thead>
      <tbody>
        ${rows.map((row) => `
          <tr>${columns.map((column) => `<td>${row[column] ?? ""}</td>`).join("")}</tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

loadAdminTables();
