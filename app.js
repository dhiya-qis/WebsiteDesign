// dummy data for the demo (resets on refresh)
const state = {
  role: null,
  activeTab: null,

  clubs: [
    { id: 1, name: 'Kelab Komputer UMT', advisor: 'Dr. Ahmad Faiz', status: 'Pending' },
    { id: 2, name: 'Persatuan Seni & Budaya', advisor: 'Pn. Noraini Yusof', status: 'Pending' },
    { id: 3, name: 'Kelab Sukarelawan Siswa', advisor: 'En. Hakim Rashid', status: 'Verified' }
  ],

  clubProfile: {
    name: 'Kelab Komputer UMT',
    mission: 'To empower students in software engineering, innovation, and collaborative tech projects.',
    advisor: 'Dr. Ahmad Faiz bin Hassan'
  },

  registrations: [
    { id: 1, member: 'Aina Sofea', matric: 'S78210', activity: 'UMT Tech Hackathon 2027', status: 'Pending', date: '12 Jan 2027' },
    { id: 2, member: 'Muhammad Danial', matric: 'S78451', activity: 'Web Design Workshop', status: 'Active', date: '10 Jan 2027' },
    { id: 3, member: 'Nurul Huda', matric: 'S79012', activity: 'Cybersecurity Intro Talk', status: 'Pending', date: '14 Jan 2027' }
  ],

  events: [
    { id: 1, title: 'UMT Tech Hackathon 2027', date: '2027-01-28', venue: 'Dewan Sultan Mizan', fee: 'RM 15.00', status: 'Open' },
    { id: 2, title: 'Web Design Workshop', date: '2027-02-05', venue: 'Makmal Komputer 2', fee: 'Free', status: 'Open' },
    { id: 3, title: 'Annual General Meeting', date: '2027-02-18', venue: 'Auditorium FSKM', fee: 'Free', status: 'Open' }
  ],

  payments: [
    { id: 1, member: 'Aina Sofea', activity: 'UMT Tech Hackathon 2027', amount: 'RM 15.00', receipt: 'receipt_aina_01.pdf', status: 'Pending' },
    { id: 2, member: 'Faris Iskandar', activity: 'UMT Tech Hackathon 2027', amount: 'RM 15.00', receipt: 'receipt_faris_02.png', status: 'Verified' },
    { id: 3, member: 'Siti Balqis', activity: 'Coding Bootcamp', amount: 'RM 20.00', receipt: 'receipt_balqis_03.jpg', status: 'Pending' }
  ],

  feedbacks: [
    { id: 1, member: 'Muhammad Danial', event: 'Web Design Workshop', comment: 'Very clear explanation and hands-on practice. Would love a part 2!', status: 'Pending' },
    { id: 2, member: 'Nurul Huda', event: 'Cybersecurity Intro Talk', comment: 'Great speaker and useful real-world examples.', status: 'Reviewed' }
  ],

  directory: [
    { name: 'Muhammad Danial', club: 'Kelab Komputer UMT', position: 'Vice President', contact: 'danial@umt.edu.my' },
    { name: 'Aina Sofea', club: 'Kelab Komputer UMT', position: 'Secretary', contact: 'aina.s@umt.edu.my' },
    { name: 'Faris Iskandar', club: 'Kelab Komputer UMT', position: 'Treasurer', contact: 'faris@umt.edu.my' },
    { name: 'Nurul Huda', club: 'Kelab Komputer UMT', position: 'Member', contact: 'nurul.h@umt.edu.my' }
  ],

  memberActivities: [
    { id: 1, activity: 'UMT Tech Hackathon 2027', date: '28 Jan 2027', status: 'Open' },
    { id: 2, activity: 'Web Design Workshop', date: '05 Feb 2027', status: 'Open' },
    { id: 3, activity: 'Cybersecurity Intro Talk', date: '14 Jan 2027', status: 'Registered' }
  ],

  memberFeeBalance: 15.00,
  memberFeeStatus: 'Unpaid'
};

// tabs per role so each screen stays simple
const roleTabs = {
  MPP: [
    { id: 'club-approvals', label: 'Club Approvals' },
    { id: 'global-reports', label: 'Global Reports' }
  ],
  'Club President': [
    { id: 'manage-club', label: 'Manage Club' },
    { id: 'registration', label: 'Registration' },
    { id: 'events-activity', label: 'Events & Activity' },
    { id: 'attendance-payment', label: 'Attendance & Payment' },
    { id: 'president-feedback', label: 'Feedback' }
  ],
  'Club Member': [
    { id: 'member-directory', label: 'Member Directory' },
    { id: 'activities', label: 'Activities' },
    { id: 'payments', label: 'Payments' },
    { id: 'member-feedback', label: 'Feedback' }
  ]
};

let bsModal;

function openModal(title, htmlContent) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = htmlContent;
  if (!bsModal) bsModal = new bootstrap.Modal(document.getElementById('detailModal'));
  bsModal.show();
}

function openHighlightModal(category, description) {
  openModal(
    category,
    `<p>${description}</p><p class="mb-0 text-secondary">Sign in with your UMT ID to join activities, view directories, or manage club approvals.</p>`
  );
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  const bgClass = type === 'error' ? 'text-bg-danger' : type === 'info' ? 'bg-umt text-white' : 'text-bg-success';
  const el = document.createElement('div');
  el.className = `toast align-items-center ${bgClass} border-0`;
  el.setAttribute('role', 'alert');
  el.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>`;
  container.appendChild(el);
  const toast = new bootstrap.Toast(el, { delay: 2800 });
  toast.show();
  el.addEventListener('hidden.bs.toast', () => el.remove());
}

function statusBadge(status) {
  const map = {
    Approved: 'bg-success-subtle text-success border-success-subtle',
    Verified: 'bg-success-subtle text-success border-success-subtle',
    Active: 'bg-success-subtle text-success border-success-subtle',
    Paid: 'bg-success-subtle text-success border-success-subtle',
    Registered: 'bg-umt-soft text-umt border-umt',
    Reviewed: 'bg-umt-soft text-umt border-umt',
    Open: 'bg-info-subtle text-info-emphasis border-info-subtle',
    Pending: 'bg-warning-subtle text-warning-emphasis border-warning-subtle',
    Unpaid: 'bg-warning-subtle text-warning-emphasis border-warning-subtle',
    Rejected: 'bg-danger-subtle text-danger border-danger-subtle'
  };
  return `<span class="badge rounded-pill border fw-medium ${map[status] || 'bg-light text-dark'}">${status}</span>`;
}

function showHomeView() {
  document.getElementById('homeView').classList.remove('d-none');
  document.getElementById('loginView').classList.add('d-none');
  document.getElementById('dashboardView').classList.add('d-none');
  document.getElementById('topNavBar').classList.add('d-none');
  document.getElementById('roleBadgeContainer').classList.add('d-none');
  document.getElementById('publicNavContainer').classList.remove('d-md-none');
  document.getElementById('publicNavContainer').classList.add('d-md-flex');
  document.getElementById('publicHamburgerBtn').classList.remove('d-none');

  document.getElementById('navHomeBtn').className = 'btn btn-sm btn-umt px-3';
  document.getElementById('navLoginBtn').className = 'btn btn-sm btn-light text-secondary px-3';
  document.getElementById('mobHomeBtn').className = 'btn btn-umt text-start px-3';
  document.getElementById('mobLoginBtn').className = 'btn btn-light text-secondary text-start px-3';
}

function showLoginView() {
  document.getElementById('homeView').classList.add('d-none');
  document.getElementById('loginView').classList.remove('d-none');
  document.getElementById('dashboardView').classList.add('d-none');
  document.getElementById('topNavBar').classList.add('d-none');
  document.getElementById('roleBadgeContainer').classList.add('d-none');
  document.getElementById('publicNavContainer').classList.remove('d-md-none');
  document.getElementById('publicNavContainer').classList.add('d-md-flex');
  document.getElementById('publicHamburgerBtn').classList.remove('d-none');

  document.getElementById('navLoginBtn').className = 'btn btn-sm btn-umt px-3';
  document.getElementById('navHomeBtn').className = 'btn btn-sm btn-light text-secondary px-3';
  document.getElementById('mobLoginBtn').className = 'btn btn-umt text-start px-3';
  document.getElementById('mobHomeBtn').className = 'btn btn-light text-secondary text-start px-3';
}

function handleLoginSubmit(e) {
  e.preventDefault();
  const id = document.getElementById('umtId').value.trim();
  const pw = document.getElementById('password').value.trim();
  const err = document.getElementById('loginError');
  if (!id || !pw) {
    err.classList.remove('d-none');
    return;
  }
  err.classList.add('d-none');

  // quick prefix check for demo accounts
  const upper = id.toUpperCase();
  if (upper.startsWith('MPP')) loginAs('MPP');
  else if (upper.startsWith('P')) loginAs('Club President');
  else loginAs('Club Member');
}

function loginAs(role) {
  state.role = role;
  state.activeTab = roleTabs[role][0].id;
  document.getElementById('homeView').classList.add('d-none');
  document.getElementById('loginView').classList.add('d-none');
  document.getElementById('publicNavContainer').classList.add('d-none', 'd-md-none');
  document.getElementById('publicNavContainer').classList.remove('d-md-flex', 'show');
  document.getElementById('publicHamburgerBtn').classList.add('d-none');
  document.getElementById('dashboardView').classList.remove('d-none');
  document.getElementById('topNavBar').classList.remove('d-none');
  document.getElementById('roleBadgeContainer').classList.remove('d-none');
  document.getElementById('activeRoleLabel').textContent = role;

  renderNavTabs();
  renderActiveView();
  showToast(`Logged in as ${role}`, 'info');
}

function logout() {
  state.role = null;
  state.activeTab = null;
  document.getElementById('loginForm').reset();
  showHomeView();
  showToast('You have been logged out.', 'info');
}

function switchTab(tabId) {
  state.activeTab = tabId;
  renderNavTabs();
  renderActiveView();
}

function renderNavTabs() {
  const desktopContainer = document.getElementById('navTabsContainer');
  const mobileContainer = document.getElementById('mobileNavTabsContainer');
  const tabs = roleTabs[state.role] || [];

  desktopContainer.innerHTML = tabs
    .map((tab) => {
      const cls = tab.id === state.activeTab ? 'btn-umt' : 'btn-light text-secondary';
      return `<button type="button" onclick="switchTab('${tab.id}')" class="btn btn-sm ${cls} text-nowrap px-3">${tab.label}</button>`;
    })
    .join('');

  if (mobileContainer) {
    mobileContainer.innerHTML = tabs
      .map((tab) => {
        const cls = tab.id === state.activeTab ? 'btn-umt' : 'btn-light text-secondary';
        return `<button type="button" onclick="switchTab('${tab.id}')" class="btn ${cls} text-start px-3" data-bs-dismiss="offcanvas">${tab.label}</button>`;
      })
      .join('');
  }
}

function renderActiveView() {
  const container = document.getElementById('dashboardView');
  switch (state.activeTab) {
    case 'club-approvals': container.innerHTML = renderMPPClubApprovals(); break;
    case 'global-reports': container.innerHTML = renderMPPGlobalReports(); break;
    case 'manage-club': container.innerHTML = renderPresidentManageClub(); break;
    case 'registration': container.innerHTML = renderPresidentRegistration(); break;
    case 'events-activity': container.innerHTML = renderPresidentEvents(); break;
    case 'attendance-payment': container.innerHTML = renderPresidentPayments(); break;
    case 'president-feedback': container.innerHTML = renderPresidentFeedback(); break;
    case 'member-directory': container.innerHTML = renderMemberDirectory(); break;
    case 'activities': container.innerHTML = renderMemberActivities(); break;
    case 'payments': container.innerHTML = renderMemberPayments(); break;
    case 'member-feedback': container.innerHTML = renderMemberFeedback(); break;
  }
}

// mpp pages
function renderMPPClubApprovals() {
  const rows = state.clubs.map((club) => `
    <tr>
      <td class="fw-medium">${club.name}</td>
      <td class="text-muted">${club.advisor}</td>
      <td>${statusBadge(club.status)}</td>
      <td>
        <div class="d-flex gap-2">
          <button onclick="updateClubStatus(${club.id}, 'Verified')" class="btn btn-sm btn-outline-umt">Verify</button>
          <button onclick="updateClubStatus(${club.id}, 'Approved')" class="btn btn-sm btn-umt">Approve</button>
        </div>
      </td>
    </tr>`).join('');

  return `
    <div class="mb-4">
      <h2 class="h4 fw-bold mb-1">Club Approvals</h2>
      <p class="small text-muted mb-0">Review pending club registrations to verify details and approve new clubs.</p>
    </div>
    <div class="card border shadow-sm rounded-3 overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light small text-uppercase text-muted">
            <tr><th>Club Name</th><th>Advisor</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

function updateClubStatus(id, status) {
  const club = state.clubs.find((c) => c.id === id);
  if (!club) return;
  club.status = status;
  renderActiveView();
  showToast(`${club.name} marked as ${status}.`);
}

function renderMPPGlobalReports() {
  const approvedCount = state.clubs.filter((c) => c.status === 'Approved').length;
  return `
    <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
      <div>
        <h2 class="h4 fw-bold mb-1">Global Reports</h2>
        <p class="small text-muted mb-0">Live summary metrics across all registered UMT clubs and activities.</p>
      </div>
      <button onclick="showToast('Global report CSV download started.', 'info')" class="btn btn-umt">Export Global Report</button>
    </div>
    <div class="row g-4">
      <div class="col-sm-4"><div class="card border shadow-sm rounded-3 p-4"><div class="small text-muted fw-medium">Total Clubs</div><div class="display-6 fw-bold text-umt my-1">${72 + approvedCount}</div><small class="text-muted">Active across UMT campus</small></div></div>
      <div class="col-sm-4"><div class="card border shadow-sm rounded-3 p-4"><div class="small text-muted fw-medium">Total Members</div><div class="display-6 fw-bold text-umt my-1">4,280</div><small class="text-muted">Registered student members</small></div></div>
      <div class="col-sm-4"><div class="card border shadow-sm rounded-3 p-4"><div class="small text-muted fw-medium">Active Events</div><div class="display-6 fw-bold text-umt my-1">${state.events.length + 27}</div><small class="text-muted">Upcoming &amp; ongoing programmes</small></div></div>
    </div>`;
}

// club president pages
function renderPresidentManageClub() {
  return `
    <div class="mb-4">
      <h2 class="h4 fw-bold mb-1">Manage Club Details</h2>
      <p class="small text-muted mb-0">Update core club information to keep your MPP verification record up to date.</p>
    </div>
    <div class="card border shadow-sm rounded-3 p-4" style="max-width: 680px;">
      <form onsubmit="saveClubDetails(event)">
        <div class="mb-3">
          <label class="form-label small fw-medium">Club Name</label>
          <input id="clubNameInput" type="text" class="form-control" value="${state.clubProfile.name}" required>
        </div>
        <div class="mb-3">
          <label class="form-label small fw-medium">Mission</label>
          <textarea id="clubMissionInput" rows="4" class="form-control" required>${state.clubProfile.mission}</textarea>
        </div>
        <div class="mb-4">
          <label class="form-label small fw-medium">Advisor</label>
          <input id="clubAdvisorInput" type="text" class="form-control" value="${state.clubProfile.advisor}" required>
        </div>
        <button type="submit" class="btn btn-umt px-4">Save &amp; Verify</button>
      </form>
    </div>`;
}

function saveClubDetails(e) {
  e.preventDefault();
  state.clubProfile.name = document.getElementById('clubNameInput').value.trim();
  state.clubProfile.mission = document.getElementById('clubMissionInput').value.trim();
  state.clubProfile.advisor = document.getElementById('clubAdvisorInput').value.trim();
  showToast('Club details saved and submitted for verification.');
}

function renderPresidentRegistration(query = '') {
  const filtered = state.registrations.filter((r) =>
    r.member.toLowerCase().includes(query.toLowerCase()) ||
    r.activity.toLowerCase().includes(query.toLowerCase()) ||
    r.status.toLowerCase().includes(query.toLowerCase())
  );
  const rows = filtered.length
    ? filtered.map((r) => `
      <tr>
        <td class="fw-medium">${r.member}</td>
        <td class="text-muted">${r.activity}</td>
        <td>${statusBadge(r.status)}</td>
        <td><button onclick="viewRegistrationDetail(${r.id})" class="btn btn-sm btn-outline-umt">View</button></td>
      </tr>`).join('')
    : '<tr><td colspan="4" class="text-center py-4 text-muted">No matching applications found.</td></tr>';

  return `
    <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
      <div>
        <h2 class="h4 fw-bold mb-1">Member &amp; Activity Overview</h2>
        <p class="small text-muted mb-0">Search and review student membership and activity registrations.</p>
      </div>
      <input type="text" class="form-control form-control-sm" style="max-width: 260px;" placeholder="Search member or activity..." value="${query}" oninput="filterRegistrations(this.value)">
    </div>
    <div class="card border shadow-sm rounded-3 overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light small text-uppercase text-muted">
            <tr><th>Member</th><th>Activity</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

function filterRegistrations(q) {
  document.getElementById('dashboardView').innerHTML = renderPresidentRegistration(q);
  const input = document.querySelector('#dashboardView input[type="text"]');
  if (input) {
    input.focus();
    input.setSelectionRange(q.length, q.length);
  }
}

function viewRegistrationDetail(id) {
  const r = state.registrations.find((i) => i.id === id);
  if (!r) return;
  openModal('Registration Details', `
    <div class="d-flex justify-content-between border-bottom py-2"><span>Member:</span><strong class="text-dark">${r.member}</strong></div>
    <div class="d-flex justify-content-between border-bottom py-2"><span>Matric No:</span><strong class="text-dark">${r.matric}</strong></div>
    <div class="d-flex justify-content-between border-bottom py-2"><span>Activity:</span><strong class="text-dark">${r.activity}</strong></div>
    <div class="d-flex justify-content-between border-bottom py-2"><span>Date Applied:</span><strong class="text-dark">${r.date}</strong></div>
    <div class="d-flex justify-content-between py-2 align-items-center"><span>Status:</span>${statusBadge(r.status)}</div>`);
}

function renderPresidentEvents() {
  const rows = state.events.map((ev) => `
    <tr>
      <td class="fw-medium">${ev.title}</td>
      <td class="text-muted">${ev.date}</td>
      <td class="text-muted">${ev.venue}</td>
      <td class="text-muted">${ev.fee}</td>
      <td>
        <div class="d-flex gap-2">
          <button onclick="showToast('Edit mode opened for ${ev.title}.', 'info')" class="btn btn-sm btn-outline-secondary">Edit</button>
          <button onclick="deleteEvent(${ev.id})" class="btn btn-sm btn-outline-danger">Delete</button>
        </div>
      </td>
    </tr>`).join('');

  return `
    <div class="mb-4">
      <h2 class="h4 fw-bold mb-1">Events &amp; Activity</h2>
      <p class="small text-muted mb-0">Create new club events and manage existing programmes.</p>
    </div>
    <div class="card border shadow-sm rounded-3 p-4 mb-4">
      <h3 class="h6 fw-semibold mb-3">Add New Event</h3>
      <form onsubmit="addEvent(event)" class="row g-2">
        <div class="col-md-3"><input id="evTitle" type="text" class="form-control form-control-sm" placeholder="Event Title" required></div>
        <div class="col-md-2"><input id="evDate" type="date" class="form-control form-control-sm" required></div>
        <div class="col-md-3"><input id="evVenue" type="text" class="form-control form-control-sm" placeholder="Venue" required></div>
        <div class="col-md-2"><input id="evFee" type="text" class="form-control form-control-sm" placeholder="Fee (Free / RM 10)" required></div>
        <div class="col-md-2"><button type="submit" class="btn btn-umt btn-sm w-100">Add Event</button></div>
      </form>
    </div>
    <div class="card border shadow-sm rounded-3 overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light small text-uppercase text-muted">
            <tr><th>Event Title</th><th>Date</th><th>Venue</th><th>Fee</th><th>Actions</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

function addEvent(e) {
  e.preventDefault();
  state.events.push({
    id: Date.now(),
    title: document.getElementById('evTitle').value.trim(),
    date: document.getElementById('evDate').value,
    venue: document.getElementById('evVenue').value.trim(),
    fee: document.getElementById('evFee').value.trim(),
    status: 'Open'
  });
  renderActiveView();
  showToast('Event added successfully.');
}

function deleteEvent(id) {
  state.events = state.events.filter((e) => e.id !== id);
  renderActiveView();
  showToast('Event removed.', 'info');
}

function renderPresidentPayments() {
  const rows = state.payments.map((p) => `
    <tr>
      <td class="fw-medium">${p.member}</td>
      <td class="text-muted">${p.activity}</td>
      <td class="fw-medium">${p.amount}</td>
      <td class="text-umt text-decoration-underline">${p.receipt}</td>
      <td>${statusBadge(p.status)}</td>
      <td>
        <div class="d-flex gap-2">
          <button onclick="updatePaymentStatus(${p.id}, 'Verified')" class="btn btn-sm btn-umt">Verify</button>
          <button onclick="updatePaymentStatus(${p.id}, 'Rejected')" class="btn btn-sm btn-outline-danger">Reject</button>
        </div>
      </td>
    </tr>`).join('');

  return `
    <div class="mb-4">
      <h2 class="h4 fw-bold mb-1">Attendance &amp; Payment</h2>
      <p class="small text-muted mb-0">Verify or reject uploaded programme fee receipts.</p>
    </div>
    <div class="card border shadow-sm rounded-3 overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light small text-uppercase text-muted">
            <tr><th>Member</th><th>Activity</th><th>Amount</th><th>Receipt</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

function updatePaymentStatus(id, status) {
  const p = state.payments.find((i) => i.id === id);
  if (!p) return;
  p.status = status;
  renderActiveView();
  showToast(`Payment receipt for ${p.member} marked as ${status}.`);
}

function renderPresidentFeedback() {
  const cards = state.feedbacks.map((f) => `
    <div class="card border shadow-sm rounded-3 p-4 mb-3">
      <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
        <div>
          <div class="d-flex align-items-center gap-2 flex-wrap mb-1">
            <strong class="small">${f.member}</strong>
            <span class="text-muted">&bull;</span>
            <span class="small text-umt fw-medium">${f.event}</span>
            ${statusBadge(f.status)}
          </div>
          <p class="small text-muted mb-0">${f.comment}</p>
        </div>
        ${f.status === 'Pending'
          ? `<button onclick="markFeedbackReviewed(${f.id})" class="btn btn-sm btn-umt text-nowrap">Mark Reviewed</button>`
          : '<span class="small text-muted fw-medium">Reviewed</span>'}
      </div>
    </div>`).join('');

  return `
    <div class="mb-4">
      <h2 class="h4 fw-bold mb-1">Member Feedback</h2>
      <p class="small text-muted mb-0">Review post-event feedback submitted by club members.</p>
    </div>
    ${cards}`;
}

function markFeedbackReviewed(id) {
  const f = state.feedbacks.find((i) => i.id === id);
  if (!f) return;
  f.status = 'Reviewed';
  renderActiveView();
  showToast('Feedback marked as reviewed.');
}

// club member pages
function renderMemberDirectory(query = '') {
  const filtered = state.directory.filter((m) =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.club.toLowerCase().includes(query.toLowerCase()) ||
    m.position.toLowerCase().includes(query.toLowerCase())
  );
  const rows = filtered.length
    ? filtered.map((m) => `
      <tr>
        <td class="fw-medium">${m.name}</td>
        <td class="text-muted">${m.club}</td>
        <td class="text-muted">${m.position}</td>
        <td class="text-umt">${m.contact}</td>
      </tr>`).join('')
    : '<tr><td colspan="4" class="text-center py-4 text-muted">No members found.</td></tr>';

  return `
    <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
      <div>
        <h2 class="h4 fw-bold mb-1">Member Directory</h2>
        <p class="small text-muted mb-0">Browse committee members and fellow students in your club.</p>
      </div>
      <input type="text" class="form-control form-control-sm" style="max-width: 260px;" placeholder="Search member or position..." value="${query}" oninput="filterDirectory(this.value)">
    </div>
    <div class="card border shadow-sm rounded-3 overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light small text-uppercase text-muted">
            <tr><th>Member</th><th>Club</th><th>Position</th><th>Contact</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

function filterDirectory(q) {
  document.getElementById('dashboardView').innerHTML = renderMemberDirectory(q);
  const input = document.querySelector('#dashboardView input[type="text"]');
  if (input) {
    input.focus();
    input.setSelectionRange(q.length, q.length);
  }
}

function renderMemberActivities() {
  const rows = state.memberActivities.map((act) => `
    <tr>
      <td class="fw-medium">${act.activity}</td>
      <td class="text-muted">${act.date}</td>
      <td>${statusBadge(act.status)}</td>
      <td>
        ${act.status === 'Registered'
          ? '<span class="small text-muted">Already Joined</span>'
          : `<button onclick="joinActivity(${act.id})" class="btn btn-sm btn-umt">Join Activity</button>`}
      </td>
    </tr>`).join('');

  return `
    <div class="mb-4">
      <h2 class="h4 fw-bold mb-1">Activities</h2>
      <p class="small text-muted mb-0">Explore upcoming club activities and register online.</p>
    </div>
    <div class="card border shadow-sm rounded-3 overflow-hidden">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light small text-uppercase text-muted">
            <tr><th>Activity</th><th>Date</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

function joinActivity(id) {
  const act = state.memberActivities.find((a) => a.id === id);
  if (!act) return;
  act.status = 'Registered';
  renderActiveView();
  showToast(`Registered for "${act.activity}".`);
}

function renderMemberPayments() {
  return `
    <div class="mb-4">
      <h2 class="h4 fw-bold mb-1">Payments</h2>
      <p class="small text-muted mb-0">View your outstanding fee balance and upload your payment receipt.</p>
    </div>
    <div class="card border shadow-sm rounded-3 p-4" style="max-width: 560px;">
      <div class="d-flex align-items-center justify-content-between p-3 rounded-3 bg-umt-soft border border-umt mb-4">
        <div>
          <div class="small fw-semibold text-umt text-uppercase">Fee Balance</div>
          <div class="h4 fw-bold mb-0">RM ${state.memberFeeBalance.toFixed(2)}</div>
        </div>
        ${statusBadge(state.memberFeeStatus)}
      </div>
      <form onsubmit="submitMemberPayment(event)">
        <div class="mb-3">
          <label class="form-label small fw-medium">Upload Payment Receipt (PDF / JPG / PNG)</label>
          <input id="receiptFile" type="file" accept=".pdf,.jpg,.jpeg,.png" class="form-control" ${state.memberFeeBalance === 0 ? 'disabled' : 'required'}>
        </div>
        <button type="submit" class="btn btn-umt px-4" ${state.memberFeeBalance === 0 ? 'disabled' : ''}>Pay Now</button>
      </form>
    </div>`;
}

function submitMemberPayment(e) {
  e.preventDefault();
  state.memberFeeBalance = 0;
  state.memberFeeStatus = 'Paid';
  renderActiveView();
  showToast('Payment receipt uploaded. Pending Club President verification.');
}

function renderMemberFeedback() {
  return `
    <div class="mb-4">
      <h2 class="h4 fw-bold mb-1">Feedback</h2>
      <p class="small text-muted mb-0">Share your thoughts about an event you have attended.</p>
    </div>
    <div class="card border shadow-sm rounded-3 p-4" style="max-width: 560px;">
      <form onsubmit="submitMemberFeedback(event)">
        <div class="mb-3">
          <label class="form-label small fw-medium">Attended Event</label>
          <select id="feedbackEvent" class="form-select" required>
            <option value="">Select an event...</option>
            <option value="Cybersecurity Intro Talk">Cybersecurity Intro Talk (14 Jan 2027)</option>
            <option value="Web Design Workshop">Web Design Workshop (05 Feb 2027)</option>
            <option value="UMT Tech Hackathon 2027">UMT Tech Hackathon 2027 (28 Jan 2027)</option>
          </select>
        </div>
        <div class="mb-4">
          <label class="form-label small fw-medium">Your Feedback</label>
          <textarea id="feedbackText" rows="4" class="form-control" placeholder="Write your comments or suggestions here..." required></textarea>
        </div>
        <button type="submit" class="btn btn-umt px-4">Submit Feedback</button>
      </form>
    </div>`;
}

function submitMemberFeedback(e) {
  e.preventDefault();
  const ev = document.getElementById('feedbackEvent').value;
  const comment = document.getElementById('feedbackText').value.trim();
  if (!ev || !comment) return;
  state.feedbacks.unshift({ id: Date.now(), member: 'Current Student', event: ev, comment, status: 'Pending' });
  e.target.reset();
  showToast('Thank you! Your feedback has been submitted.');
}
