const db = require("../config/db");

exports.getBooks = async (req, res) => {
  try {
    const search = req.query.search || "";

    // LEFT JOIN keeps books visible even if author/category data has not been added yet.
    // COUNT with CASE calculates available physical copies for each book.
    const [books] = await db.query(
      `
      SELECT
        b.book_id,
        b.title,
        b.isbn,
        b.published_year,
        COALESCE(GROUP_CONCAT(DISTINCT a.author_name ORDER BY a.author_name SEPARATOR ', '), 'Unknown') AS authors,
        COALESCE(GROUP_CONCAT(DISTINCT c.category_name ORDER BY c.category_name SEPARATOR ', '), 'Uncategorized') AS categories,
        COUNT(DISTINCT bc.copy_id) AS total_copies,
        COUNT(DISTINCT CASE WHEN bc.status = 'Available' THEN bc.copy_id END) AS available_copies
      FROM Book b
      LEFT JOIN BookAuthor ba ON b.book_id = ba.book_id
      LEFT JOIN Author a ON ba.author_id = a.author_id
      LEFT JOIN BookCategory bcat ON b.book_id = bcat.book_id
      LEFT JOIN Category c ON bcat.category_id = c.category_id
      LEFT JOIN BookCopy bc ON b.book_id = bc.book_id
      WHERE b.title LIKE ? OR b.isbn LIKE ? OR a.author_name LIKE ? OR c.category_name LIKE ?
      GROUP BY b.book_id, b.title, b.isbn, b.published_year
      ORDER BY b.title
      `,
      [`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`]
    );

    res.json(books);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch books", error: error.message });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const [books] = await db.query("SELECT * FROM Book WHERE book_id = ?", [req.params.id]);

    if (books.length === 0) {
      return res.status(404).json({ message: "Book not found" });
    }

    res.json(books[0]);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch book", error: error.message });
  }
};
