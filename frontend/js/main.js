// Safe template for main.js to avoid null errors
// Add your event listeners inside DOMContentLoaded

document.addEventListener('DOMContentLoaded', function() {

    // --- Registration Form Containers and Add Row Buttons ---
    const regFacultiesContainer = document.getElementById('regFacultiesContainer');
    const regSubjectsContainer = document.getElementById('regSubjectsContainer');
    const regRoomsContainer = document.getElementById('regRoomsContainer');
    const regLabsContainer = document.getElementById('regLabsContainer');
    const addFacultyRowBtn = document.getElementById('addFacultyRowBtn');
    const addSubjectRowBtn = document.getElementById('addSubjectRowBtn');
    const addRoomRowBtn = document.getElementById('addRoomRowBtn');
    const addLabRowBtn = document.getElementById('addLabRowBtn');

    // Wire up Add Row buttons
    if (addFacultyRowBtn) addFacultyRowBtn.onclick = () => addFacultyRow();
    if (addSubjectRowBtn) addSubjectRowBtn.onclick = () => addSubjectRow();
    if (addRoomRowBtn) addRoomRowBtn.onclick = () => addRoomRow();
    if (addLabRowBtn) addLabRowBtn.onclick = () => addLabRow();

    // Lab Row
    window.addLabRow = function(name = '', room = '') {
      if (!regLabsContainer) return;
      const row = document.createElement('div');
      row.className = 'lab-row flex gap-2 items-center';
      row.innerHTML = `
        <input type="text" class="border border-gray-200 rounded px-2 py-1 text-sm w-40" placeholder="Lab Name" value="${name}" required />
        <input type="text" class="border border-gray-200 rounded px-2 py-1 text-sm w-32" placeholder="Room" value="${room}" required />
        <button type="button" class="remove-lab-row text-red-500 text-xs font-bold px-2 py-1">Remove</button>
      `;
      row.querySelector('.remove-lab-row').onclick = function() {
        row.remove();
        setTimeout(() => ensureAtLeastOneRow(regLabsContainer, addLabRow), 0);
      };
      regLabsContainer.appendChild(row);
    };
    addLabRow();

    // Room Row
    window.addRoomRow = function(section = '', room = '') {
      if (!regRoomsContainer) return;
      const row = document.createElement('div');
      row.className = 'room-row flex gap-2 items-center';
      row.innerHTML = `
        <input type="text" class="border border-gray-200 rounded px-2 py-1 text-sm w-32" placeholder="Section" value="${section}" required />
        <input type="text" class="border border-gray-200 rounded px-2 py-1 text-sm w-32" placeholder="Room" value="${room}" required />
        <button type="button" class="remove-room-row text-red-500 text-xs font-bold px-2 py-1">Remove</button>
      `;
      row.querySelector('.remove-room-row').onclick = function() {
        row.remove();
        setTimeout(() => ensureAtLeastOneRow(regRoomsContainer, addRoomRow), 0);
      };
      regRoomsContainer.appendChild(row);
    };
    addRoomRow();

    // Subject Row
    window.addSubjectRow = function(name = '', credits = '') {
      if (!regSubjectsContainer) return;
      const row = document.createElement('div');
      row.className = 'subject-row flex gap-2 items-center';
      row.innerHTML = `
        <input type="text" class="border border-gray-200 rounded px-2 py-1 text-sm w-40" placeholder="Subject Name" value="${name}" required />
        <input type="number" class="border border-gray-200 rounded px-2 py-1 text-sm w-24" placeholder="Credits" value="${credits}" min="0" required />
        <button type="button" class="remove-subject-row text-red-500 text-xs font-bold px-2 py-1">Remove</button>
      `;
      row.querySelector('.remove-subject-row').onclick = function() {
        row.remove();
        setTimeout(() => ensureAtLeastOneRow(regSubjectsContainer, addSubjectRow), 0);
      };
      regSubjectsContainer.appendChild(row);
    };
    addSubjectRow();
      // Helper to show a confirmation message
      function showRegistrationSuccess(msg) {
        const notifPanel = document.getElementById('notificationPanel');
        const notifList = document.getElementById('notificationList');
        if (notifPanel && notifList) {
          notifPanel.classList.remove('translate-x-full');
          notifPanel.classList.add('translate-x-0');
          notifList.innerHTML = `<div class="bg-green-50 border border-green-100 rounded-lg p-3 text-sm text-green-800">${msg}</div>`;
          setTimeout(() => notifPanel.classList.add('translate-x-full'), 3000);
        } else {
          alert(msg);
        }
      }
    // Add one default row for each container on page load
    // Helper: Ensure at least one row exists for each section
    function ensureAtLeastOneRow(container, addRowFn) {
      if (!container.children.length) addRowFn();
    }

    // --- Dynamic Row Adders for Registration Form ---
    // Faculty Row
    window.addFacultyRow = function(name = '', subject = '', type = 'Theory') {
      if (!regFacultiesContainer) return;
      const row = document.createElement('div');
      row.className = 'faculty-row flex gap-2 items-center';
      row.innerHTML = `
        <input type="text" class="border border-gray-200 rounded px-2 py-1 text-sm w-40" placeholder="Name" value="${name}" required />
        <input type="text" class="border border-gray-200 rounded px-2 py-1 text-sm w-40" placeholder="Subject" value="${subject}" required />
        <select class="border border-gray-200 rounded px-2 py-1 text-sm w-28">
          <option value="Theory"${type==='Theory'?' selected':''}>Theory</option>
          <option value="Lab"${type==='Lab'?' selected':''}>Lab</option>
        </select>
        <button type="button" class="remove-faculty-row text-red-500 text-xs font-bold px-2 py-1">Remove</button>
      `;
      row.querySelector('.remove-faculty-row').onclick = function() {
        row.remove();
        setTimeout(() => ensureAtLeastOneRow(regFacultiesContainer, addFacultyRow), 0);
      };
      regFacultiesContainer.appendChild(row);
    };

    addFacultyRow();

    // Always ensure at least one row after delete
    regFacultiesContainer.addEventListener('DOMNodeRemoved', function() { setTimeout(() => ensureAtLeastOneRow(regFacultiesContainer, addFacultyRow), 0); });
    regSubjectsContainer.addEventListener('DOMNodeRemoved', function() { setTimeout(() => ensureAtLeastOneRow(regSubjectsContainer, addSubjectRow), 0); });
    regRoomsContainer.addEventListener('DOMNodeRemoved', function() { setTimeout(() => ensureAtLeastOneRow(regRoomsContainer, addRoomRow), 0); });
    regLabsContainer.addEventListener('DOMNodeRemoved', function() { setTimeout(() => ensureAtLeastOneRow(regLabsContainer, addLabRow), 0); });

    // Registration should be done after clicking the Register Semester button, not on form submit
    const registerSemesterBtn = document.getElementById('registerSemesterBtn');
    if (registerSemesterBtn) {
      registerSemesterBtn.onclick = async function(e) {
        e.preventDefault();
        // Collect form data
        const semester = document.getElementById('regSemester').value;
        const faculties = Array.from(document.querySelectorAll('#regFacultiesContainer .faculty-row')).map(row => {
          const inputs = row.querySelectorAll('input, select');
          return {
            name: inputs[0]?.value || '',
            subject: inputs[1]?.value || '',
            type: inputs[2]?.value || 'Theory',
            email: ''
          };
        });
        const subjects = Array.from(document.querySelectorAll('#regSubjectsContainer .subject-row')).map(row => {
          const inputs = row.querySelectorAll('input, select');
          return {
            name: inputs[0]?.value || '',
            credits: parseInt(inputs[1]?.value) || 0
          };
        });
        const rooms = Array.from(document.querySelectorAll('#regRoomsContainer .room-row')).map(row => {
          const inputs = row.querySelectorAll('input, select');
          return {
            section: inputs[0]?.value || '',
            room: inputs[1]?.value || ''
          };
        });
        const labs = Array.from(document.querySelectorAll('#regLabsContainer .lab-row')).map(row => {
          const inputs = row.querySelectorAll('input, select');
          return {
            name: inputs[0]?.value || '',
            room: inputs[1]?.value || ''
          };
        });
        // POST to backend
        try {
          const res = await fetch('http://localhost:5000/api/semester/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              semester: parseInt(semester),
              faculties,
              subjects,
              rooms,
              labs
            })
          });
          const data = await res.json();
          if (data.success) {
            showRegistrationSuccess('Semester registered successfully!');
          } else {
            showRegistrationSuccess('Registration failed: ' + (data.message || 'Unknown error'));
          }
        } catch (err) {
          showRegistrationSuccess('Registration failed: ' + err.message);
        }
      };
    }

    // Notification close logic: close and clear notification when close button is clicked
    const closeNotificationPanel = document.getElementById('closeNotificationPanel');
    if (closeNotificationPanel) {
      closeNotificationPanel.addEventListener('click', function() {
        const notifPanel = document.getElementById('notificationPanel');
        const notifList = document.getElementById('notificationList');
        if (notifPanel) notifPanel.classList.add('translate-x-full');
        if (notifList) notifList.innerHTML = '';
      });
    }
  // --- Bulk Upload Modal Logic for Registration Sections ---
    // Semester Registration Form Submission
    const semesterRegistrationForm = document.getElementById('semesterRegistrationForm');
    if (semesterRegistrationForm) {
      semesterRegistrationForm.onsubmit = async function(e) {
        e.preventDefault();
        // Collect form data
        const semester = document.getElementById('regSemester').value;
        const faculties = Array.from(document.querySelectorAll('#regFacultiesContainer .faculty-row')).map(row => {
          const inputs = row.querySelectorAll('input, select');
          return {
            name: inputs[0]?.value || '',
            subject: inputs[1]?.value || '',
            type: inputs[2]?.value || 'Theory',
            email: ''
          };
        });
        const subjects = Array.from(document.querySelectorAll('#regSubjectsContainer .subject-row')).map(row => {
          const inputs = row.querySelectorAll('input, select');
          return {
            name: inputs[0]?.value || '',
            credits: parseInt(inputs[1]?.value) || 0
          };
        });
        const rooms = Array.from(document.querySelectorAll('#regRoomsContainer .room-row')).map(row => {
          const inputs = row.querySelectorAll('input, select');
          return {
            section: inputs[0]?.value || '',
            room: inputs[1]?.value || ''
          };
        });
        const labs = Array.from(document.querySelectorAll('#regLabsContainer .lab-row')).map(row => {
          const inputs = row.querySelectorAll('input, select');
          return {
            name: inputs[0]?.value || '',
            room: inputs[1]?.value || ''
          };
        });
        // POST to backend
        try {
          const res = await fetch('http://localhost:5000/api/semester/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              semester: parseInt(semester),
              faculties,
              subjects,
              rooms,
              labs
            })
          });
          const data = await res.json();
          if (data.success) {
            showRegistrationSuccess('Semester registered successfully!');
          } else {
            showRegistrationSuccess('Registration failed: ' + (data.message || 'Unknown error'));
          }
        } catch (err) {
          showRegistrationSuccess('Registration failed: ' + err.message);
        }
      };
    }
  // Faculties
  // (regFacultiesContainer already declared at top)
  const bulkFacultyBtn = document.getElementById('bulkFacultyBtn');
  const bulkFacultyModal = document.getElementById('bulkFacultyModal');
  const closeBulkFacultyModal = document.getElementById('closeBulkFacultyModal');
  const parseBulkFacultyBtn = document.getElementById('parseBulkFacultyBtn');
  const bulkFacultyTextarea = document.getElementById('bulkFacultyTextarea');
  if (bulkFacultyBtn && bulkFacultyModal) {
    bulkFacultyBtn.onclick = () => { bulkFacultyModal.style.display = ''; };
    closeBulkFacultyModal.onclick = () => { bulkFacultyModal.style.display = 'none'; };
    parseBulkFacultyBtn.onclick = () => {
      const lines = bulkFacultyTextarea.value.trim().split(/\r?\n/);
      if (lines.length < 2) return;
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const nameIdx = headers.indexOf('name');
      const subjectIdx = headers.indexOf('subject');
      if (nameIdx === -1 || subjectIdx === -1) {
        alert('CSV must have Name, Subject columns');
        return;
      }
      // Clear all existing faculty rows before adding new ones
      regFacultiesContainer.innerHTML = '';
      let added = false;
      for (let i = 1; i < lines.length; ++i) {
        const cols = lines[i].split(',');
        if (cols[nameIdx]?.trim() || cols[subjectIdx]?.trim()) {
          addFacultyRow(
            cols[nameIdx]?.trim() || '',
            cols[subjectIdx]?.trim() || '',
            'Theory'
          );
          added = true;
        }
      }
      ensureAtLeastOneRow(regFacultiesContainer, addFacultyRow);
      bulkFacultyModal.style.display = 'none';
      bulkFacultyTextarea.value = '';
    };
  }
  // Subjects
  const bulkSubjectBtn = document.getElementById('bulkSubjectBtn');
  const bulkSubjectModal = document.getElementById('bulkSubjectModal');
  const closeBulkSubjectModal = document.getElementById('closeBulkSubjectModal');
  const parseBulkSubjectBtn = document.getElementById('parseBulkSubjectBtn');
  const bulkSubjectTextarea = document.getElementById('bulkSubjectTextarea');
  if (bulkSubjectBtn && bulkSubjectModal) {
    bulkSubjectBtn.onclick = () => { bulkSubjectModal.style.display = ''; };
    closeBulkSubjectModal.onclick = () => { bulkSubjectModal.style.display = 'none'; };
    parseBulkSubjectBtn.onclick = () => {
      const lines = bulkSubjectTextarea.value.trim().split(/\r?\n/);
      if (lines.length < 2) return;
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const nameIdx = headers.indexOf('name');
      const creditsIdx = headers.indexOf('credits');
      if (nameIdx === -1 || creditsIdx === -1) {
        alert('CSV must have Name, Credits columns');
        return;
      }
      // Clear all existing subject rows before adding new ones
      regSubjectsContainer.innerHTML = '';
      let added = false;
      for (let i = 1; i < lines.length; ++i) {
        const cols = lines[i].split(',');
        if (cols[nameIdx]?.trim() || cols[creditsIdx]?.trim()) {
          addSubjectRow(
            cols[nameIdx]?.trim() || '',
            cols[creditsIdx]?.trim() || ''
          );
          added = true;
        }
      }
      ensureAtLeastOneRow(regSubjectsContainer, addSubjectRow);
      bulkSubjectModal.style.display = 'none';
      bulkSubjectTextarea.value = '';
    };
  }
  // Rooms
  const bulkRoomBtn = document.getElementById('bulkRoomBtn');
  const bulkRoomModal = document.getElementById('bulkRoomModal');
  const closeBulkRoomModal = document.getElementById('closeBulkRoomModal');
  const parseBulkRoomBtn = document.getElementById('parseBulkRoomBtn');
  const bulkRoomTextarea = document.getElementById('bulkRoomTextarea');
  if (bulkRoomBtn && bulkRoomModal) {
    bulkRoomBtn.onclick = () => { bulkRoomModal.style.display = ''; };
    closeBulkRoomModal.onclick = () => { bulkRoomModal.style.display = 'none'; };
    parseBulkRoomBtn.onclick = () => {
      const lines = bulkRoomTextarea.value.trim().split(/\r?\n/);
      if (lines.length < 2) return;
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const sectionIdx = headers.indexOf('section');
      const roomIdx = headers.indexOf('room');
      if (sectionIdx === -1 || roomIdx === -1) {
        alert('CSV must have Section, Room columns');
        return;
      }
      // Clear all existing room rows before adding new ones
      regRoomsContainer.innerHTML = '';
      let added = false;
      for (let i = 1; i < lines.length; ++i) {
        const cols = lines[i].split(',');
        if (cols[sectionIdx]?.trim() || cols[roomIdx]?.trim()) {
          addRoomRow(
            cols[sectionIdx]?.trim() || '',
            cols[roomIdx]?.trim() || ''
          );
          added = true;
        }
      }
      ensureAtLeastOneRow(regRoomsContainer, addRoomRow);
      bulkRoomModal.style.display = 'none';
      bulkRoomTextarea.value = '';
    };
  }
  // Labs
  const bulkLabBtn = document.getElementById('bulkLabBtn');
  const bulkLabModal = document.getElementById('bulkLabModal');
  const closeBulkLabModal = document.getElementById('closeBulkLabModal');
  const parseBulkLabBtn = document.getElementById('parseBulkLabBtn');
  const bulkLabTextarea = document.getElementById('bulkLabTextarea');
  if (bulkLabBtn && bulkLabModal) {
    bulkLabBtn.onclick = () => { bulkLabModal.style.display = ''; };
    closeBulkLabModal.onclick = () => { bulkLabModal.style.display = 'none'; };
    parseBulkLabBtn.onclick = () => {
      const lines = bulkLabTextarea.value.trim().split(/\r?\n/);
      if (lines.length < 2) return;
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      const nameIdx = headers.indexOf('name');
      const roomIdx = headers.indexOf('room');
      if (nameIdx === -1 || roomIdx === -1) {
        alert('CSV must have Name, Room columns');
        return;
      }
      // Clear all existing lab rows before adding new ones
      regLabsContainer.innerHTML = '';
      let added = false;
      for (let i = 1; i < lines.length; ++i) {
        const cols = lines[i].split(',');
        if (cols[nameIdx]?.trim() || cols[roomIdx]?.trim()) {
          addLabRow(
            cols[nameIdx]?.trim() || '',
            cols[roomIdx]?.trim() || ''
          );
          added = true;
        }
      }
      ensureAtLeastOneRow(regLabsContainer, addLabRow);
      bulkLabModal.style.display = 'none';
      bulkLabTextarea.value = '';
    };
  }
    // ...existing code...
  // --- Admin Dashboard: Modal Logic for Add Constraint, History, Add Faculty ---
  const addConstraintBtn = document.getElementById('addConstraintBtn');
  const historyBtn = document.getElementById('historyBtn');
  const addFacultyBtn = document.getElementById('addFacultyBtn');
  const constraintModal = document.getElementById('constraintModal');
  const historyModal = document.getElementById('historyModal');
  const addFacultyModal = document.getElementById('addFacultyModal');
  const closeConstraintModal = document.getElementById('closeConstraintModal');
  const closeHistoryModal = document.getElementById('closeHistoryModal');
  const closeAddFacultyModal = document.getElementById('closeAddFacultyModal');

  function hideAllModals() {
    [constraintModal, historyModal, addFacultyModal].forEach(function(m) { if (m) m.style.display = 'none'; });
  }
  if (addConstraintBtn && constraintModal) {
    addConstraintBtn.addEventListener('click', function() {
      hideAllModals();
      constraintModal.style.display = '';
    });
  }
  if (historyBtn && historyModal) {
    historyBtn.addEventListener('click', function() {
      hideAllModals();
      historyModal.style.display = '';
    });
  }
  if (addFacultyBtn && addFacultyModal) {
    addFacultyBtn.addEventListener('click', function() {
      hideAllModals();
      addFacultyModal.style.display = '';
    });
  }
  if (closeConstraintModal && constraintModal) {
    closeConstraintModal.addEventListener('click', function() {
      constraintModal.style.display = 'none';
    });
  }
  if (closeHistoryModal && historyModal) {
    closeHistoryModal.addEventListener('click', function() {
      historyModal.style.display = 'none';
    });
  }
  if (closeAddFacultyModal && addFacultyModal) {
    closeAddFacultyModal.addEventListener('click', function() {
      addFacultyModal.style.display = 'none';
    });
  }
  // Example: Only add event listener if element exists
  var someButton = document.getElementById('someButton');
  if (someButton) {
    someButton.addEventListener('click', function() {
      alert('Button clicked!');
    });
  }
  // Real-time dashboard stats update
  async function updateDashboardStats() {
    try {
      const res = await fetch('http://localhost:5000/api/dashboard_stats');
      if (!res.ok) return;
      const stats = await res.json();
      // Update dashboard stats by ID
      const classElem = document.getElementById('dashboard-total-classes');
      const facultyElem = document.getElementById('dashboard-total-faculty');
      if (classElem) {
        classElem.innerHTML = '';
        if (Array.isArray(stats.classes_per_sem)) {
          stats.classes_per_sem.forEach(row => {
            classElem.innerHTML += `<div>Sem ${row.semester}: <b>${row.total}</b></div>`;
          });
        }
      }
      if (facultyElem) {
        facultyElem.innerHTML = '';
        if (Array.isArray(stats.faculty_per_sem)) {
          stats.faculty_per_sem.forEach(row => {
            facultyElem.innerHTML += `<div>Sem ${row.semester}: <b>${row.total}</b></div>`;
          });
        }
      }
      const roomElem = document.getElementById('dashboard-total-rooms');
      if (roomElem) roomElem.innerText = stats.total_rooms;
      const conflictElem = document.getElementById('dashboard-total-conflicts');
      if (conflictElem) conflictElem.innerText = stats.total_conflicts;
    } catch (e) {
      // Ignore errors for now
    }
  }
  updateDashboardStats();
  // Poll every 10 seconds for live updates
  setInterval(updateDashboardStats, 10000);

  // Generate Timetable button logic
  const genBtn = document.getElementById('generateTimetableBtn');
  const genLoading = document.getElementById('generateTimetableLoading');
  if (genBtn) {
    genBtn.addEventListener('click', async function() {
      if (genLoading) genLoading.style.display = '';
      genBtn.disabled = true;
      try {
        const res = await fetch('http://localhost:5000/api/generate_timetable', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include'
        });
        const data = await res.json();
        if (data.success) {
          showNotification('Timetable generated successfully!', 'success');
          updateDashboardStats();
        } else {
          showNotification(data.message || 'Failed to generate timetable.', 'error');
        }
      } catch (e) {
        showNotification('Error generating timetable.', 'error');
      }
      if (genLoading) genLoading.style.display = 'none';
      genBtn.disabled = false;
    });
  }

  // Notification helper
  function showNotification(msg, type) {
    const notifPanel = document.getElementById('notificationPanel');
    const notifList = document.getElementById('notificationList');
    if (notifPanel && notifList) {
      notifPanel.classList.remove('translate-x-full');
      notifPanel.classList.add('translate-x-0');
      notifList.innerHTML = `<div class="bg-${type==='success'?'green':'red'}-50 border border-${type==='success'?'green':'red'}-100 rounded-lg p-3 text-sm text-${type==='success'?'green':'red'}-800">${msg}</div>`;
    } else {
      alert(msg);
    }
  }
});
// --- Constraints Management Logic ---
document.addEventListener('DOMContentLoaded', function() {
  // Elements
  const constraintsTableBody = document.getElementById('constraintsTableBody');
  const constraintsCount = document.getElementById('constraints-count');
  const addConstraintBtn = document.getElementById('addConstraintBtn');
  const constraintModal = document.getElementById('constraintModal');
  const closeConstraintModal = document.getElementById('closeConstraintModal');
  const constraintForm = document.getElementById('constraintForm');
  const constraintModalTitle = document.getElementById('constraintModalTitle');
  // Load constraints with semester filter and row highlight
  let editingConstraintId = null;
  async function loadConstraints() {
    if (!constraintsTableBody) return;
    constraintsTableBody.innerHTML = '<tr><td colspan="6" class="text-center text-gray-400">Loading...</td></tr>';
    let semester = '';
    const filter = document.getElementById('constraintSemesterFilter');
    if (filter) semester = filter.value;
    let url = 'http://localhost:5000/api/constraints';
    if (semester) url += `?semester=${semester}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (Array.isArray(data.constraints)) {
        constraintsTableBody.innerHTML = '';
        data.constraints.forEach(c => {
          const isEditing = editingConstraintId === c.id;
          constraintsTableBody.innerHTML += `<tr${isEditing ? ' class="bg-blue-50"' : ''}>
            <td>${c.name}</td>
            <td>${c.type}</td>
            <td>${c.value || ''}</td>
            <td>${c.enabled ? 'Yes' : 'No'}</td>
            <td>${c.description || ''}</td>
            <td>
              <button class="text-blue-600 text-xs font-bold mr-2" title="Edit Constraint" onclick="editConstraint(${c.id}, '${c.name.replace(/'/g,"&#39;")}', '${c.type.replace(/'/g,"&#39;")}', '${(c.value||'').replace(/'/g,"&#39;")}', '${(c.description||'').replace(/'/g,"&#39;")}', ${c.enabled})"><i data-lucide='edit-3' class='w-4 h-4'></i></button>
              <button class="text-red-600 text-xs font-bold" title="Delete Constraint" onclick="deleteConstraint(${c.id})"><i data-lucide='trash-2' class='w-4 h-4'></i></button>
            </td>
          </tr>`;
        });
        if (constraintsCount) constraintsCount.innerText = data.constraints.length;
        if (data.constraints.length === 0) constraintsTableBody.innerHTML = '<tr><td colspan="6" class="text-center text-gray-400">No constraints found.</td></tr>';
        if (window.lucide) window.lucide.createIcons();
      }
    } catch (e) {
      constraintsTableBody.innerHTML = '<tr><td colspan="6" class="text-center text-red-400">Failed to load constraints.</td></tr>';
    }
  }
  window.loadConstraints = loadConstraints;
  // Add Constraint
  if (addConstraintBtn) addConstraintBtn.onclick = function() {
    hideAllModals();
    openConstraintModal();
    editingConstraintId = null;
  };
  // Open/close modal
  function openConstraintModal(edit=false, id='', name='', type='', value='', description='', enabled=true) {
    if (!constraintModal) return;
    constraintModal.style.display = '';
    constraintModalTitle.innerText = edit ? 'Edit Constraint' : 'Add Constraint';
    document.getElementById('constraintId').value = id;
    document.getElementById('constraintName').value = name;
    document.getElementById('constraintType').value = type;
    document.getElementById('constraintValue').value = value;
    document.getElementById('constraintDescription').value = description;
    document.getElementById('constraintEnabled').checked = enabled;
  }
  if (closeConstraintModal) closeConstraintModal.onclick = function() {
    constraintModal.style.display = 'none';
  };
  // Edit constraint (global for inline onclick)
  window.editConstraint = function(id, name, type, value, description, enabled) {
    openConstraintModal(true, id, name, type, value, description, enabled);
    editingConstraintId = id;
    loadConstraints();
  };
  // Delete constraint
  window.deleteConstraint = async function(id) {
    if (!confirm('Delete this constraint?')) return;
    try {
      const res = await fetch(`http://localhost:5000/api/constraints/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showNotification('Constraint deleted.', 'success');
        editingConstraintId = null;
        loadConstraints();
      } else {
        showNotification(data.message || 'Delete failed.', 'error');
      }
    } catch (e) {
      showNotification('Delete failed.', 'error');
    }
  };
  // Submit add/edit form
  if (constraintForm) constraintForm.onsubmit = async function(e) {
          // Focus the Add Constraint button for quick entry
          setTimeout(() => {
            const addBtn = document.getElementById('addConstraintBtn');
            if (addBtn) addBtn.focus();
          }, 300);
    e.preventDefault();
    const id = document.getElementById('constraintId').value;
    const semester = document.getElementById('constraintSemester').value;
    const name = document.getElementById('constraintName').value;
    const type = document.getElementById('constraintType').value;
    const value = document.getElementById('constraintValue').value;
    const description = document.getElementById('constraintDescription').value;
    const enabled = document.getElementById('constraintEnabled').checked;
    const payload = { semester, name, type, value, description, enabled };
    try {
      let res, data;
      if (id) {
        res = await fetch(`http://localhost:5000/api/constraints/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        data = await res.json();
      } else {
        res = await fetch('http://localhost:5000/api/constraints', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        data = await res.json();
      }
      // Always close modal, show notification, and refresh table
      let msg = '';
      if (data.success) {
        msg = id ? 'Constraint updated.' : 'Constraint added.';
      } else {
        msg = data.message || 'Save failed.';
      }
      // Try to close modal robustly
      if (constraintModal && constraintModal.style) constraintModal.style.display = 'none';
      else {
        var modal = document.getElementById('constraintModal');
        if (modal && modal.style) modal.style.display = 'none';
      }
      showNotification(msg, data.success ? 'success' : 'error');
      editingConstraintId = null;
      loadConstraints();
      // Stay on admin-control view
      const adminControlBtn = document.querySelector("button[onclick*=admin-control]");
      if (adminControlBtn) adminControlBtn.classList.add('sidebar-item-active');
      const adminControlSection = document.getElementById('admin-control');
      if (adminControlSection) {
        adminControlSection.classList.add('active');
        adminControlSection.scrollIntoView({ behavior: 'smooth' });
      }
    } catch (e) {
      // Always close modal, show error, and refresh table
      if (constraintModal && constraintModal.style) constraintModal.style.display = 'none';
      else {
        var modal = document.getElementById('constraintModal');
        if (modal && modal.style) modal.style.display = 'none';
      }
      showNotification('Save failed.', 'error');
      editingConstraintId = null;
      loadConstraints();
    }
  };
    // Semester filter for constraints
    const constraintSemesterFilter = document.getElementById('constraintSemesterFilter');
    if (constraintSemesterFilter) constraintSemesterFilter.onchange = loadConstraints;
    // Initial load
    loadConstraints();
  // Load constraints when admin-control is shown
  const adminControlBtn = document.querySelector("button[onclick*=admin-control]");
  if (adminControlBtn) {
    adminControlBtn.addEventListener('click', loadConstraints);
  }
});
// --- Subject-Faculty-Room Assignment Logic ---
document.addEventListener('DOMContentLoaded', function() {
  // Elements
  const addAssignmentBtn = document.getElementById('addAssignmentBtn');
  const assignmentModal = document.getElementById('assignmentModal');
  const closeAssignmentModal = document.getElementById('closeAssignmentModal');
  const assignmentForm = document.getElementById('assignmentForm');
  const assignmentTableBody = document.getElementById('assignmentTableBody');
  const assignmentSemester = document.getElementById('assignmentSemester');
  const assignmentSubject = document.getElementById('assignmentSubject');
  const assignmentFaculty = document.getElementById('assignmentFaculty');
  const assignmentRoom = document.getElementById('assignmentRoom');
  const assignmentSemesterFilter = document.getElementById('assignmentSemesterFilter');

  // Fetch and populate dropdowns
  async function fetchSubjects(semester) {
    assignmentSubject.innerHTML = '<option value="">Select Subject</option>';
    if (!semester) return;
    try {
      const res = await fetch(`http://localhost:5000/api/subjects?semester=${semester}`);
      const data = await res.json();
      if (Array.isArray(data.subjects)) {
        data.subjects.forEach(sub => {
          assignmentSubject.innerHTML += `<option value="${sub.id}">${sub.name}</option>`;
        });
      }
    } catch (e) {}
  }
  async function fetchFaculty() {
    assignmentFaculty.innerHTML = '<option value="">Select Faculty</option>';
    try {
      const res = await fetch('http://localhost:5000/api/faculty');
      const data = await res.json();
      if (Array.isArray(data.faculty)) {
        data.faculty.forEach(fac => {
          assignmentFaculty.innerHTML += `<option value="${fac.id}">${fac.name}</option>`;
        });
      }
    } catch (e) {}
  }
  async function fetchRooms() {
    assignmentRoom.innerHTML = '<option value="">Select Room</option>';
    try {
      const res = await fetch('http://localhost:5000/api/rooms');
      const data = await res.json();
      if (Array.isArray(data.rooms)) {
        data.rooms.forEach(room => {
          assignmentRoom.innerHTML += `<option value="${room.id}">${room.name}</option>`;
        });
      }
    } catch (e) {}
  }

  // When semester changes, update subjects
  if (assignmentSemester) assignmentSemester.onchange = function() {
    fetchSubjects(this.value);
  };

  // Show modal on button click
  if (addAssignmentBtn) addAssignmentBtn.onclick = function() {
    if (assignmentModal) assignmentModal.style.display = '';
    document.getElementById('assignmentModalTitle').innerText = 'Add Assignment';
    assignmentForm.reset();
    document.getElementById('assignmentId').value = '';
    fetchFaculty();
    fetchRooms();
    fetchSubjects(assignmentSemester.value);
  };
  // Close modal
  if (closeAssignmentModal) closeAssignmentModal.onclick = function() {
    if (assignmentModal) assignmentModal.style.display = 'none';
  };
  // Submit form (add/edit)
  if (assignmentForm) assignmentForm.onsubmit = async function(e) {
    e.preventDefault();
    const id = document.getElementById('assignmentId').value;
    const semester = assignmentSemester.value;
    const section = document.getElementById('assignmentSection').value;
    const subject_id = assignmentSubject.value;
    const faculty_id = assignmentFaculty.value;
    const room_id = assignmentRoom.value;
    const type = document.getElementById('assignmentType') ? document.getElementById('assignmentType').value : 'Theory';
    try {
      let res, data;
      if (id) {
        // Edit assignment
        res = await fetch(`http://localhost:5000/api/assignments/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ semester, section, subject_id, faculty_id, room_id, type })
        });
      } else {
        // Add assignment
        res = await fetch('http://localhost:5000/api/assignments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ semester, section, subject_id, faculty_id, room_id, type })
        });
      }
      data = await res.json();
      if (data.success) {
        alert(id ? 'Assignment updated!' : 'Assignment added!');
        assignmentModal.style.display = 'none';
        loadAssignments();
      } else {
        alert('Failed: ' + (data.message || 'Unknown error'));
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };
  // Load assignments
  async function loadAssignments() {
    assignmentTableBody.innerHTML = '<tr><td colspan="5" class="text-center text-gray-400">Loading...</td></tr>';
    let semester = assignmentSemesterFilter ? assignmentSemesterFilter.value : '';
    let url = 'http://localhost:5000/api/assignments';
    if (semester) url += `?semester=${semester}`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      if (Array.isArray(data.assignments)) {
        assignmentTableBody.innerHTML = '';
        // Group assignments by section and semester
        const grouped = {};
        data.assignments.forEach(a => {
          const section = a.section || 'No Section';
          const semester = a.semester || '';
          const key = `${semester}||${section}`;
          if (!grouped[key]) grouped[key] = { semester, section, assignments: [] };
          grouped[key].assignments.push(a);
        });
        const groupKeys = Object.keys(grouped);
        if (groupKeys.length === 0) {
          assignmentTableBody.innerHTML = '<tr><td colspan="5" class="text-center text-gray-400">No assignments found.</td></tr>';
        } else {
          groupKeys.forEach(key => {
            const group = grouped[key];
            assignmentTableBody.innerHTML += `<tr class="bg-gray-100 font-bold text-base"><td colspan="5">Semester: <span class="text-blue-700">${group.semester}</span> &nbsp; | &nbsp; Section: <span class="text-blue-700">${group.section}</span></td></tr>`;
            group.assignments.forEach(a => {
              assignmentTableBody.innerHTML += `<tr>
                <td>${a.subject}</td>
                <td>${a.faculty}</td>
                <td>${a.type || ''}</td>
                <td>${a.room}</td>
                <td>
                  <button class="text-blue-600 text-xs font-bold mr-2" onclick="editAssignment(${a.id}, ${a.semester}, '${a.subject}', '${a.faculty}', '${a.type || ''}', '${a.room}')">Edit</button>
                  <button class="text-red-600 text-xs font-bold" onclick="deleteAssignment(${a.id})">Delete</button>
                </td>
              </tr>`;
            });
          });
        }
        // Edit assignment (global for inline onclick)
        window.editAssignment = async function(id, semester, subjectName, facultyName, type, roomName) {
          if (!assignmentModal) return;
          assignmentModal.style.display = '';
          document.getElementById('assignmentModalTitle').innerText = 'Edit Assignment';
          document.getElementById('assignmentId').value = id;
          assignmentSemester.value = semester;
          await fetchSubjects(semester);
          await fetchFaculty();
          await fetchRooms();
          // Set dropdowns by matching names to values
          // Find subject ID by name
          let subjectId = '';
          Array.from(assignmentSubject.options).forEach(opt => { if (opt.text === subjectName) subjectId = opt.value; });
          assignmentSubject.value = subjectId;
          // Find faculty ID by name
          let facultyId = '';
          Array.from(assignmentFaculty.options).forEach(opt => { if (opt.text === facultyName) facultyId = opt.value; });
          assignmentFaculty.value = facultyId;
          // Set type if type select exists
          if (document.getElementById('assignmentType')) {
            document.getElementById('assignmentType').value = type || 'Theory';
          }
          // Find room ID by name
          let roomId = '';
          Array.from(assignmentRoom.options).forEach(opt => { if (opt.text === roomName) roomId = opt.value; });
          assignmentRoom.value = roomId;
        };
        // Delete assignment
        window.deleteAssignment = async function(id) {
          if (!confirm('Delete this assignment?')) return;
          try {
            const res = await fetch(`http://localhost:5000/api/assignments/${id}`, { method: 'DELETE' });
            const data = await res.json();
            if (data.success) {
              alert('Assignment deleted.');
              loadAssignments();
            } else {
              alert(data.message || 'Delete failed.');
            }
          } catch (e) {
            alert('Delete failed.');
          }
        };
      }
    } catch (e) {
      assignmentTableBody.innerHTML = '<tr><td colspan="5" class="text-center text-red-400">Failed to load assignments.</td></tr>';
    }
  }
  // Semester filter for assignment table
  if (assignmentSemesterFilter) assignmentSemesterFilter.onchange = loadAssignments;
  // Load assignments on page load
  loadAssignments();
});

