// Simple Hospital Queue App backend
// Tech: Node.js + Express + JSON file storage

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'patients.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Create data file if it does not exist (beginner-friendly safety).
function ensureDataFile() {
  const dataDir = path.dirname(DATA_FILE);

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf8');
  }
}

// Read all patients from JSON file.
function readPatients() {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, 'utf8');

  try {
    return JSON.parse(raw || '[]');
  } catch (error) {
    // If file is broken, reset to empty list to avoid app crash.
    return [];
  }
}

// Save all patients to JSON file.
function writePatients(patients) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(patients, null, 2), 'utf8');
}

// Convert department name to a short token prefix.
function getPrefix(department) {
  const map = {
    General: 'G',
    Cardiology: 'C',
    ENT: 'E',
    Orthopedics: 'O',
    Pediatrics: 'P'
  };

  return map[department] || 'X';
}

// Generate department-wise token like G-1, G-2, C-1 ...
function generateToken(patients, department) {
  const prefix = getPrefix(department);

  // Count only patients of the same department.
  const sameDepartmentCount = patients.filter((patient) => patient.department === department).length;

  return `${prefix}-${sameDepartmentCount + 1}`;
}

// --------------------- API ROUTES ---------------------

// Add/register a patient.
app.post('/api/patients', (req, res) => {
  const { name, age, gender, department } = req.body;

  // Basic validation for required fields.
  if (!name || !age || !gender || !department) {
    return res.status(400).json({ message: 'Please provide name, age, gender, and department.' });
  }

  const patients = readPatients();
  const token = generateToken(patients, department);

  const newPatient = {
    id: Date.now(),
    name,
    age,
    gender,
    department,
    token,
    status: 'Waiting',
    createdAt: new Date().toISOString()
  };

  patients.push(newPatient);
  writePatients(patients);

  return res.status(201).json(newPatient);
});

// Get all patients (queue table).
app.get('/api/patients', (_req, res) => {
  const patients = readPatients();
  return res.json(patients);
});

// Update patient status by token (example: mark as Done).
app.patch('/api/patients/:token/status', (req, res) => {
  const { token } = req.params;
  const { status } = req.body;

  const patients = readPatients();
  const patient = patients.find((item) => item.token === token);

  if (!patient) {
    return res.status(404).json({ message: 'Patient not found.' });
  }

  patient.status = status || 'Done';
  writePatients(patients);

  return res.json(patient);
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
