# ReadEase Project Report

This document contains the project report sections required for college submission. The same project also includes runnable source code and SQL files.

## Abstract

ReadEase is a Smart Library Management System that manages students, books, authors, categories, physical book copies, and borrowing records. The project uses MySQL to demonstrate core DBMS concepts such as normalization, primary keys, foreign keys, constraints, joins, aggregate functions, and CRUD operations.

## Introduction

Library management requires accurate handling of books, students, copies, issue dates, due dates, and returns. Manual tracking can cause duplicate records, wrong availability status, and difficulty finding overdue books. ReadEase provides a simple web-based solution using a relational database.

## Problem Statement

The problem is to design and implement a system that can track library books and physical copies, allow students to borrow and return books, prevent issuing unavailable copies, and help admins monitor students, borrow records, and overdue books.

## Objectives

- Build a normalized MySQL database.
- Demonstrate one-to-many and many-to-many relationships.
- Implement student registration and login.
- Implement book search, borrow, and return workflows.
- Implement admin management features.
- Provide SQL queries useful for viva and DBMS demonstration.

## Scope

The system supports local use on Windows 11 with MySQL Workbench and Node.js. It covers core library operations and leaves advanced production features such as payments, barcode scanning, and email reminders for future expansion.

## Existing System

In a manual library system, data is commonly stored in registers or spreadsheets. This makes searching, availability tracking, due date tracking, and reporting slow and error-prone.

## Proposed System

ReadEase stores data in normalized MySQL tables and exposes REST APIs through Express.js. A clean HTML/CSS/JavaScript frontend allows students and admins to interact with the system.

## Functional Requirements

- Student can register and login.
- Student can view and search books.
- Student can borrow available books.
- Student can return borrowed books.
- Student can view due dates.
- Admin can add books, authors, categories, and copies.
- Admin can view students, borrowed books, and overdue books.

## Non-Functional Requirements

- The UI should be clean and responsive.
- Code should be beginner-friendly.
- Database should enforce referential integrity.
- The system should run locally on Windows 11.
- The folder structure should be simple and maintainable.

## ER Diagram Explanation

`Student` has many `BorrowRecord` rows. `Book` has many `BookCopy` rows. `BorrowRecord` connects a student to one physical copy. `Book` and `Author` are connected through `BookAuthor`. `Book` and `Category` are connected through `BookCategory`.

## DFD Explanation

At Level 0, Student and Admin interact with the ReadEase system, and the system interacts with the MySQL database.

At Level 1, student processes include registration, login, book search, borrow book, return book, and view due dates. Admin processes include add author, add category, add book, add copy, view students, track borrowed books, and view overdue books.

## Conclusion

ReadEase demonstrates how a relational database can solve a real library management problem. The project includes normalized schema design, constraints, joins, CRUD operations, and a working frontend-backend application.

## Future Scope

- Admin login and authorization.
- Secure password hashing.
- Fine calculation.
- Reservation queue.
- Email or SMS reminders.
- Barcode/QR code scanning.
- Cloud deployment.
- Automated tests.
