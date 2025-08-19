
// Mobile menu
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', !expanded);
    nav.style.display = expanded ? 'none' : 'flex';
  });
}

// Booking demo (localStorage) – replace with real API later
function saveBooking(data) {
  const key = 'agd24_bookings';
  const current = JSON.parse(localStorage.getItem(key) || '[]');
  current.push({ ...data, createdAt: new Date().toISOString(), status: 'new' });
  localStorage.setItem(key, JSON.stringify(current));
  return true;
}

function getBookings() {
  return JSON.parse(localStorage.getItem('agd24_bookings') || '[]');
}

// Form handler (on kontakt.html)
const bookingForm = document.querySelector('#bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(bookingForm);
    const payload = Object.fromEntries(fd.entries());
    // Basic validation
    if (!payload.name || !payload.phone || !payload.device || !payload.date) {
      alert('Uzupełnij wymagane pola: imię i nazwisko, telefon, urządzenie, data.');
      return;
    }
    // Save locally for the demo
    saveBooking(payload);
    // TODO: Replace with real POST (Cloudflare Worker / Supabase / Appwrite)
    // fetch('/api/book', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });

    bookingForm.reset();
    const info = document.querySelector('#bookingInfo');
    if (info) { info.textContent = 'Zgłoszenie przyjęte! Skontaktujemy się, aby potwierdzić termin.'; }
  });
}

// Admin list (on admin.html)
const adminTableBody = document.querySelector('#adminBookings');
if (adminTableBody) {
  function render() {
    const items = getBookings();
    adminTableBody.innerHTML = items.map((b, i) => `
      <tr>
        <td>${i + 1}</td>
        <td><strong>${b.name || ''}</strong><br><span class="small">${b.email || ''}</span></td>
        <td>${b.phone || ''}</td>
        <td>${b.device || ''}<br><span class="small">${b.brand || ''} ${b.model || ''}</span></td>
        <td>${b.date || ''}</td>
        <td><span class="badge">${b.status || 'new'}</span></td>
        <td class="small">${b.issue || ''}</td>
        <td class="small">${new Date(b.createdAt).toLocaleString()}</td>
      </tr>
    `).join('');
  }
  render();
}

// Simple admin login (123 / 123) – purely client-side for demo
const loginForm = document.querySelector('#adminLoginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const u = loginForm.querySelector('[name="user"]').value.trim();
    const p = loginForm.querySelector('[name="pass"]').value.trim();
    if (u === '123' && p === '123') {
      localStorage.setItem('agd24_admin_authed', '1');
      location.href = 'admin.html#ok';
      location.reload();
    } else {
      alert('Błędne dane logowania.');
    }
  });
}

// Guard admin (hide table if not authed)
const adminGuard = document.querySelector('#adminGuard');
if (adminGuard) {
  const ok = localStorage.getItem('agd24_admin_authed') === '1';
  adminGuard.style.display = ok ? 'block' : 'none';
  const loginBox = document.querySelector('#loginBox');
  if (loginBox) loginBox.style.display = ok ? 'none' : 'block';
}
