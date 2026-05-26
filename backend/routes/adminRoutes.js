const express = require("express");
const {
  addAuthor,
  addCategory,
  addBook,
  addBookCopy,
  getStudents,
  getBorrowRecords,
  getOverdueBooks
} = require("../controllers/adminController");

const router = express.Router();

router.post("/authors", addAuthor);
router.post("/categories", addCategory);
router.post("/books", addBook);
router.post("/copies", addBookCopy);
router.get("/students", getStudents);
router.get("/borrow-records", getBorrowRecords);
router.get("/overdue", getOverdueBooks);

module.exports = router;
