// Frontend logic for patient registration + queue table.

const patientForm = document.getElementById('patientForm');
const queueTableBody = document.getElementById('queueTableBody');
const message = document.getElementById('message');

// Load table once when page opens.
loadQueue();

// Submit registration form.
patientForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    name: document.getElementById('name').value.trim(),
    age: document.getElementById('age').value,
    gender: document.getElementById('gender').value,
    department: document.getElementById('department').value
  };

  try {
    const response = await fetch('/api/patients', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      message.textContent = result.message || 'Failed to register patient.';
      return;
    }

    // Show generated token to receptionist.
    message.textContent = `Patient registered successfully. Token: ${result.token}`;

    patientForm.reset();
    loadQueue();
  } catch (error) {
    message.textContent = 'Server error. Please try again.';
  }
});

// Load all patients and draw table rows.
async function loadQueue() {
  try {
    const response = await fetch('/api/patients');
    const patients = await response.json();

    queueTableBody.innerHTML = '';

    patients.forEach((patient) => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${patient.token}</td>
        <td>${patient.name}</td>
        <td>${patient.department}</td>
        <td class="${patient.status === 'Done' ? 'status-done' : ''}">${patient.status}</td>
        <td>
          <button ${patient.status === 'Done' ? 'disabled' : ''} onclick="markDone('${patient.token}')">
            Mark Done
          </button>
        </td>
      `;

      queueTableBody.appendChild(row);
    });
  } catch (error) {
    message.textContent = 'Could not load queue data.';
  }
}

// Mark patient status as Done.
async function markDone(token) {
  try {
    await fetch(`/api/patients/${token}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Done' })
    });

    loadQueue();
  } catch (error) {
    message.textContent = 'Could not update patient status.';
  }
}
