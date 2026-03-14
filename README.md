# Hospital Patient Registration & Token Generator

A beginner-friendly hospital receptionist app built using only:
- Node.js
- Express
- HTML
- CSS
- Vanilla JavaScript

This app lets you register patients, auto-generate queue tokens, view all patients in a table, and mark patients as **Done**.

## Features
1. Register patient with:
   - Name
   - Age
   - Gender
   - Department
2. Auto-generate token number department-wise:
   - General → `G-1`, `G-2`
   - Cardiology → `C-1`, `C-2`
   - ENT → `E-1`, `E-2`
3. Show patient queue in table with columns:
   - Token
   - Name
   - Department
   - Status
4. Default status is `Waiting`
5. Button to mark patient status as `Done`
6. Data stored in a JSON file (no database required)

## Project Structure
```
server.js
public/
  index.html
  style.css
  script.js
data/
  patients.json
package.json
README.md
```

## API Routes
- `POST /api/patients` → Add patient and generate token
- `GET /api/patients` → Get all patients
- `PATCH /api/patients/:token/status` → Update patient status

## How to Run in VS Code (Step-by-Step)
1. Open this folder in VS Code.
2. Open terminal (`Terminal > New Terminal`).
3. Install packages:
   ```bash
   npm install
   ```
4. Start server:
   ```bash
   npm start
   ```
5. Open browser:
   ```
   http://localhost:3000
   ```

## Beginner Notes
- Backend code is in `server.js`.
- Frontend code is in `public/`.
- Patient records are saved in `data/patients.json`.
- You can safely stop/start the server; data remains in the JSON file.
