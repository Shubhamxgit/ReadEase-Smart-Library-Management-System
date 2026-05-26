const db = require("../config/db");

exports.borrowBook = async (req, res) => {
  const connection = await db.getConnection();

  try {
    const { student_id, book_id } = req.body;

    if (!student_id || !book_id) {
      return res.status(400).json({ message: "student_id and book_id are required" });
    }

    await connection.beginTransaction();

    // Lock one available copy so two students cannot borrow the same copy at the same time.
    const [copies] = await connection.query(
      "SELECT copy_id FROM BookCopy WHERE book_id = ? AND status = 'Available' LIMIT 1 FOR UPDATE",
      [book_id]
    );

    if (copies.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: "No available copy for this book" });
    }

    const copyId = copies[0].copy_id;

    await connection.query("UPDATE BookCopy SET status = 'Borrowed' WHERE copy_id = ?", [copyId]);

    const [result] = await connection.query(
      `
      INSERT INTO BorrowRecord (student_id, copy_id, borrow_date, due_date)
      VALUES (?, ?, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 14 DAY))
      `,
      [student_id, copyId]
    );

    await connection.commit();

    res.status(201).json({
      message: "Book borrowed successfully",
      borrow_id: result.insertId,
      copy_id: copyId
    });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: "Borrow failed", error: error.message });
  } finally {
    connection.release();
  }
};

exports.returnBook = async (req, res) => {
  const connection = await db.getConnection();

  try {
    const borrowId = req.params.borrowId;

    await connection.beginTransaction();

    const [records] = await connection.query(
      "SELECT copy_id, return_date FROM BorrowRecord WHERE borrow_id = ? FOR UPDATE",
      [borrowId]
    );

    if (records.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: "Borrow record not found" });
    }

    if (records[0].return_date) {
      await connection.rollback();
      return res.status(400).json({ message: "This book was already returned" });
    }

    await connection.query("UPDATE BorrowRecord SET return_date = CURDATE() WHERE borrow_id = ?", [borrowId]);
    await connection.query("UPDATE BookCopy SET status = 'Available' WHERE copy_id = ?", [records[0].copy_id]);

    await connection.commit();
    res.json({ message: "Book returned successfully" });
  } catch (error) {
    await connection.rollback();
    res.status(500).json({ message: "Return failed", error: error.message });
  } finally {
    connection.release();
  }
};

exports.getStudentBorrowedBooks = async (req, res) => {
  try {
    const [rows] = await db.query(
      `
      SELECT
        br.borrow_id,
        b.title,
        bc.copy_id,
        br.borrow_date,
        br.due_date,
        br.return_date,
        CASE
          WHEN br.return_date IS NULL AND br.due_date < CURDATE() THEN 'Overdue'
          WHEN br.return_date IS NULL THEN 'Borrowed'
          ELSE 'Returned'
        END AS borrow_status
      FROM BorrowRecord br
      INNER JOIN BookCopy bc ON br.copy_id = bc.copy_id
      INNER JOIN Book b ON bc.book_id = b.book_id
      WHERE br.student_id = ?
      ORDER BY br.borrow_date DESC
      `,
      [req.params.studentId]
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch borrowed books", error: error.message });
  }
};
