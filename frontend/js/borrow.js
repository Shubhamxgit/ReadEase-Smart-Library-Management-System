requireLogin();

async function loadBorrowOptions() {
  const books = await apiRequest("/books");
  const availableBooks = books.filter((book) => book.available_copies > 0);

  document.getElementById("bookSelect").innerHTML = availableBooks.map((book) => `
    <option value="${book.book_id}">${book.title} - ${book.available_copies} copies available</option>
  `).join("");
}

document.getElementById("borrowForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  try {
    const student = getStudent();
    const data = await apiRequest("/borrow", {
      method: "POST",
      body: JSON.stringify({
        student_id: student.student_id,
        book_id: document.getElementById("bookSelect").value
      })
    });

    document.getElementById("borrowMessage").textContent = data.message;
    loadBorrowOptions();
  } catch (error) {
    document.getElementById("borrowMessage").textContent = error.message;
  }
});

loadBorrowOptions();
