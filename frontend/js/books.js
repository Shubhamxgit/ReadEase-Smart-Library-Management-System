async function loadBooks() {
  const search = document.getElementById("searchInput").value;
  const books = await apiRequest(`/books?search=${encodeURIComponent(search)}`);

  document.getElementById("bookGrid").innerHTML = books.map((book) => `
    <article class="card">
      <h3>${book.title}</h3>
      <p class="muted">${book.authors}</p>
      <p><strong>ISBN:</strong> ${book.isbn}</p>
      <p><strong>Categories:</strong> ${book.categories}</p>
      <p><strong>Year:</strong> ${book.published_year}</p>
      <span class="status ${book.available_copies > 0 ? "ok" : "bad"}">
        ${book.available_copies} of ${book.total_copies} available
      </span>
    </article>
  `).join("");
}

document.getElementById("searchInput").addEventListener("input", loadBooks);
loadBooks();
