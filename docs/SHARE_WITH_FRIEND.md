# How to Share ReadEase With a Friend

## Best Way: Share Through GitHub

1. Do not share `node_modules`.
2. Do not share your `.env` file because it contains your MySQL password.
3. Upload the project to GitHub with these files included:
   - `backend/`
   - `frontend/`
   - `database/`
   - `docs/`
   - `README.md`
   - `package.json`
   - `package-lock.json`
   - `.env.example`
   - `.gitignore`

Your friend should run:

```bash
git clone <your-repository-url>
cd "ReadEase — Smart Library Management System"
npm install
copy .env.example .env
npm start
```

Then they should open:

```text
http://localhost:5000
```

## MySQL Setup on Friend's Computer

Your friend must install:

- Node.js
- MySQL Server
- MySQL Workbench

In MySQL Workbench, they should open and run:

```text
database/schema.sql
```

Then they should edit `.env`:

```text
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=their_mysql_password
DB_NAME=readease_db
DB_PORT=3306
PORT=5000
```

## Sharing as a ZIP

If you do not want to use GitHub:

1. Delete `node_modules` before zipping.
2. Do not include `.env`.
3. Include `.env.example`.
4. Send the ZIP.
5. Your friend extracts it and runs `npm install`.

## Common Errors

### Access denied for user root

The MySQL password in `.env` is wrong or missing.

### Unknown database readease_db

The schema file was not run in MySQL Workbench.

### Port 5000 already in use

Change `PORT=5001` in `.env`, then open:

```text
http://localhost:5001
```
