const express = require("express");
const {
  borrowBook,
  returnBook,
  getStudentBorrowedBooks
} = require("../controllers/borrowController");

const router = express.Router();

router.post("/", borrowBook);
router.put("/return/:borrowId", returnBook);
router.get("/student/:studentId", getStudentBorrowedBooks);

module.exports = router;
