const db = require("../config/db");

exports.addAuthor = async (req, res) => {
  try {
    const [result] = await db.query("INSERT INTO Author (author_name) VALUES (?)", [req.body.author_name]);
    res.status(201).json({ message: "Author added", author_id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Could not add author", error: error.message });
  }
};

exports.addCategory = async (req, res) => {
  try {
    const [result] = await db.query("INSERT INTO Category (category_name) VALUES (?)", [req.body.category_name]);
    res.status(201).json({ message: "Category added", category_id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Could not add category", error: error.message });
  }
};

exports.addBook = async (req, res) => {
  const connection = await db.getConnection();

  try {
    const { title, isbn, published_year, author_ids = [], category_ids = [] } = req.body;

    await connection.beginTransaction();

    const [result] = await connection.query(
      "INSERT INTO Book (title, isbn, published_year) VALUES (?, ?, ?)",
      [title, isbn, published_year]
    );

    const bookId = result.insertId;

    for (const authorId of author_ids) {
      await connection.query("INSERT INTO BookAuthor (book_id, author_id) VALUES (?, ?)", [bookId, authorId]);
    }

    for (const categoryId of category_ids) {
      await connection.query("INSERT INTO BookCategory (book_id, category_id) VALUES (?, ?)", [bookId, categoryId]);
    }

    await connection.commit();
    res.status(201).json({ message: "Book added", book_id: bookId });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: "Could not add book", error: error.message });
  } finally {
    connection.release();
  }
};

exports.addBookCopy = async (req, res) => {
  try {
    const [result] = await db.query(
      "INSERT INTO BookCopy (book_id, status) VALUES (?, 'Available')",
      [req.body.book_id]
    );

    res.status(201).json({ message: "Book copy added", copy_id: result.insertId });
  } catch (error) {
    res.status(500).json({ message: "Could not add copy", error: error.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT student_id, name, email, department, created_at FROM Student ORDER BY student_id DESC"
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch students", error: error.message });
  }
};

exports.getBorrowRecords = async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT
        br.borrow_id,
        s.name AS student_name,
        b.title AS book_title,
        bc.copy_id,
        br.borrow_date,
        br.due_date,
        br.return_date
      FROM BorrowRecord br
      INNER JOIN Student s ON br.student_id = s.student_id
      INNER JOIN BookCopy bc ON br.copy_id = bc.copy_id
      INNER JOIN Book b ON bc.book_id = b.book_id
      ORDER BY br.borrow_date DESC
      `
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch borrow records", error: error.message });
  }
};

exports.getOverdueBooks = async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT
        s.name AS student_name,
        s.email,
        b.title AS book_title,
        br.due_date,
        DATEDIFF(CURDATE(), br.due_date) AS overdue_days
      FROM BorrowRecord br
      INNER JOIN Student s ON br.student_id = s.student_id
      INNER JOIN BookCopy bc ON br.copy_id = bc.copy_id
      INNER JOIN Book b ON bc.book_id = b.book_id
      WHERE br.return_date IS NULL AND br.due_date < CURDATE()
      ORDER BY overdue_days DESC
      `
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch overdue books", error: error.message });
  }
};
