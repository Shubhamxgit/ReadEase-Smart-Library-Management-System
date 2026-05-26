const db = require("../config/db");

exports.registerStudent = async (req, res) => {
  try {
    const { name, email, password, department } = req.body;

    if (!name || !email || !password || !department) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // For a real production system, hash passwords with bcrypt.
    // This mini project keeps it simple so beginners can follow the DBMS flow.
    const [result] = await db.query(
      "INSERT INTO Student (name, email, password, department) VALUES (?, ?, ?, ?)",
      [name, email, password, department]
    );

    res.status(201).json({
      message: "Student registered successfully",
      student_id: result.insertId
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "Email already registered" });
    }
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
};

exports.loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [rows] = await db.query(
      "SELECT student_id, name, email, department FROM Student WHERE email = ? AND password = ?",
      [email, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({ message: "Login successful", student: rows[0] });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
};
