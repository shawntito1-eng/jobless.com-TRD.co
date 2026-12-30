/* ===== A. CATEGORIES, LOCATIONS & SAMPLE PROVIDERS =====
   rateType is 'hour', 'day', or 'week'.
   Sample phone numbers are clearly labeled as demo placeholders in the modal. */
const CATEGORIES = [
  'Cleaning', 'Casual Work', 'Gardening', 'Construction',
  'Plumbing & Repairs', 'Transport & Delivery', 'Hospitality',
  'Agriculture', 'Retail', 'Technology', 'Education', 'General Labour'
];

// Simple list of Kampala & Entebbe Road areas (workers can also choose "Other" to type any town).
const LOCATIONS = [
  'Kampala CBD', 'Entebbe Road', 'Nakawa', 'Ntinda',
  'Makindye', 'Kira', 'Wakiso', 'Entebbe', 'Kampala'
];

const RATE_LABELS = {hour: 'hour', day: 'day', week: 'week'};

const SAMPLE_PROVIDERS = [
  {id: 's1', name: 'Grace Nakato', title: 'Home & Office Cleaning', category: 'Cleaning', location: 'Kampala', rateType: 'hour', price: 6000, phone: '0700 100 201', description: 'Deep cleaning for apartments, offices and kitchens. Fast, careful and bring my own basic supplies.'},
  {id: 's2', name: 'Samuel Okello', title: 'Compound Gardening & Hedge Trimming', category: 'Gardening', location: 'Ntinda', rateType: 'day', price: 25000, phone: '0700 100 202', description: 'Cut grass, trim hedges, clear leaves and keep compounds tidy. Available weekdays and Saturdays.'},
  {id: 's3', name: 'David Ssemwogerere', title: 'Loading, Offloading & Moving Help', category: 'General Labour', location: 'Nakawa', rateType: 'day', price: 35000, phone: '0700 100 203', description: 'Reliable help for house moves, shop stock offloading and packing heavy boxes safely.'},
  {id: 's4', name: 'Brenda Namuli', title: 'Event Setup & Waitress Service', category: 'Hospitality', location: 'Kampala CBD', rateType: 'hour', price: 7000, phone: '0700 100 204', description: 'Experienced helping at weddings, introductions and birthdays with chairs, serving and clean-up.'},
  {id: 's5', name: 'Joseph Kato', title: 'Boda Delivery & Errands', category: 'Transport & Delivery', location: 'Entebbe Road', rateType: 'day', price: 30000, phone: '0700 100 205', description: 'Safe parcel deliveries, market shopping runs and document drop-offs along Entebbe Road and Kampala.'},
  {id: 's6', name: 'Peter Mugisha', title: 'Plumbing & Tap Repairs', category: 'Plumbing & Repairs', location: 'Kira', rateType: 'day', price: 45000, phone: '0700 100 206', description: 'Fix leaking taps, blocked sinks, toilet cisterns and simple water pipe installations.'},
  {id: 's7', name: 'Aisha Nabirye', title: 'Car Wash & Detailing Helper', category: 'Cleaning', location: 'Entebbe', rateType: 'hour', price: 4000, phone: '0700 100 207', description: 'Interior vacuuming, outside wash and polishing at your home or workplace.'},
  {id: 's8', name: 'Ronald Twinomugisha', title: 'Masonry & Painting Helper', category: 'Construction', location: 'Makindye', rateType: 'week', price: 180000, phone: '0700 100 208', description: 'House painting, wall patching, bricklaying assistance and small renovations.'},
  {id: 's9', name: 'Esther Akello', title: 'Farm Planting & Weeding', category: 'Agriculture', location: 'Wakiso', rateType: 'week', price: 110000, phone: '0700 100 209', description: 'Hardworking help for planting, weeding, harvesting vegetables and garden maintenance.'},
  {id: 's10', name: 'Brian Wasswa', title: 'Website & Phone Tech Support', category: 'Technology', location: 'Kampala', rateType: 'hour', price: 15000, phone: '0700 100 210', description: 'Help set up business websites, fix slow laptops, install Wi-Fi routers and phone apps.'},
  {id: 's11', name: 'Sarah Nambi', title: 'Primary Maths & Reading Tutor', category: 'Education', location: 'Entebbe Road', rateType: 'week', price: 120000, phone: '0700 100 211', description: 'Patient after-school tutoring for P1–P7 children in English reading and mathematics.'},
  {id: 's12', name: 'Moses Opio', title: 'Temporary Shop Attendant', category: 'Retail', location: 'Nakawa', rateType: 'day', price: 25000, phone: '0700 100 212', description: 'Cover shop shifts, serve customers politely, arrange shelves and record daily sales.'}
].map(p => ({...p, sample: true, created: 0}));

/* ===== C. STORAGE (THE ONLY PLACE THAT USES localStorage) =====
   Later, when we connect a real backend (like Supabase), we only need to update
   these small functions instead of rewriting the whole website. */
const db = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) {}
  },
  remove(key) {
    try { localStorage.removeItem(key); }
    catch (e) {}
  }
};

const getSession = () => db.get('jobless_session', null);
const setSession = s => s ? db.set('jobless_session', s) : db.remove('jobless_session');
const getProviders = () => db.get('jobless_providers', []);
const allProviders = () => [...getProviders(), ...SAMPLE_PROVIDERS];

/* ===== D. SMALL HELPERS ===== */
const $ = id => document.getElementById(id);
// Escape user text so special characters can never break HTML or inject scripts.
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => 'UGX ' + Number(n).toLocaleString('en-UG');
const rateText = p => money(p.price) + ' / ' + (RATE_LABELS[p.rateType] || p.rateType);
// Convert rates to a rough monthly figure so sorting by lowest/highest price is fair across hourly/daily/weekly.
const monthlyEstimate = p => p.rateType === 'hour' ? p.price * 8 * 24 : p.rateType === 'day' ? p.price * 24 : p.price * 4;
const telHref = phone => 'tel:' + String(phone).replace(/[^+\d]/g, '');
const validEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(s).trim());
const validUgPhone = s => /^(\+?256|0)7\d{8}$/.test(String(s).replace(/\s|-/g, ''));
const options = (list, first) => (first ? '<option value="">' + esc(first) + '</option>' : '') + list.map(x => '<option value="' + esc(x) + '">' + esc(x) + '</option>').join('');
const LOGO_SVG = light => '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="' + (light ? '#F4BD50' : '#164B3C') + '"/><path d="M11 8h10v11a5 5 0 0 1-5 5h-1" stroke="' + (light ? '#164B3C' : '#F4BD50') + '" stroke-width="4" fill="none" stroke-linecap="round"/></svg><span>JOBLESS<b>.COM</b></span>';

/* ===== E. SETUP STATIC BRANDING & DROPDOWNS ===== */
$('logoTop').innerHTML = LOGO_SVG(false);
$('logoFoot').innerHTML = LOGO_SVG(true);

$('wLocation').innerHTML = options([...LOCATIONS, 'Other'], 'Choose location…');
$('wCategory').innerHTML = options(CATEGORIES, 'Choose category…');

/* ===== F. NAVIGATION & SESSION UI ===== */
function updateNav() {
  const s = getSession();
  const signedIn = Boolean(s);
  $('navBrowse').hidden = !signedIn;
  $('navProfile').hidden = !signedIn;
  $('navProfile').querySelector('a').textContent = s && s.role === 'worker' ? 'My Listing' : 'My Account';
  $('navSwitch').hidden = !signedIn;
  $('navStart').hidden = signedIn;

  const badge = $('roleBadge');
  if (!signedIn) {
    badge.hidden = true;
  } else {
    badge.hidden = false;
    badge.textContent = s.role === 'worker' ? 'Worker' : 'Customer';
    badge.className = 'role-pill' + (s.role === 'customer' ? ' customer' : '');
  }
}

function go(view) {
  // Keep browse/profile protected behind the role chooser so every user picks a role first.
  if ((view === 'browse' || view === 'profile') && !getSession()) view = 'role';

  document.querySelectorAll('[data-view]').forEach(v => v.hidden = v.id !== 'view-' + view);
  $('links').classList.remove('open');
  $('menuBtn').setAttribute('aria-expanded', 'false');
  updateNav();

  if (view === 'browse') {
    fillFilterLists();
    renderBrowse();
  }
  if (view === 'auth-worker') fillWorkerForm();
  if (view === 'profile') renderProfile();
  window.scrollTo(0, 0);
}

/* ===== G. BROWSE CARDS (PHONE NUMBER IS HIDDEN UNTIL CLICKED) ===== */
function providerCardHtml(p) {
  const s = getSession();
  const isMe = s && s.workerId === p.id;
  return '<article class="card">' +
    '<div class="card-top">' +
      '<span class="tag">' + esc(p.category) + '</span>' +
      (isMe ? '<span class="tag g">Your listing</span>' : (p.sample ? '<span class="tag x">Sample</span>' : '')) +
    '</div>' +
    '<h3>' + esc(p.title) + '</h3>' +
    '<div class="row"><span>👤 ' + esc(p.name) + '</span><span>📍 ' + esc(p.location) + '</span></div>' +
    '<div class="pay">' + esc(rateText(p)) + '</div>' +
    '<p class="muted" style="font-size:.88rem">Click to see full details and phone number.</p>' +
    '<div class="card-actions">' +
      '<button type="button" class="btn green full-btn" data-view-provider="' + esc(p.id) + '">View Details &amp; Call</button>' +
    '</div>' +
  '</article>';
}

function fillFilterLists() {
  const keepLoc = $('fWhere').value;
  const keepCat = $('fCat').value;
  const uniqueLocs = [...new Set(allProviders().map(p => p.location))].sort();
  $('fWhere').innerHTML = options(uniqueLocs, 'All locations');
  $('fWhere').value = keepLoc;
  $('fCat').innerHTML = options(CATEGORIES, 'All categories');
  $('fCat').value = keepCat;
}

function renderBrowse() {
  const s = getSession();
  if (s) {
    if (s.role === 'worker') {
      const me = getProviders().find(p => p.id === s.workerId);
      $('browseGreeting').textContent = 'Signed in as Worker (' + (me ? me.name : s.email) + '). You can also browse and call other service providers here.';
      $('browseEditBtn').hidden = false;
    } else {
      $('browseGreeting').textContent = 'Signed in as Customer (' + s.email + '). Click any provider to reveal their number.';
      $('browseEditBtn').hidden = true;
    }
  }

  const q = $('fQ').value.trim().toLowerCase();
  const where = $('fWhere').value;
  const cat = $('fCat').value;
  const rate = $('fRate').value;
  const sort = $('fSort').value;

  const list = allProviders().filter(p => {
    const text = (p.title + ' ' + p.name + ' ' + p.category + ' ' + p.location + ' ' + p.description).toLowerCase();
    return (!q || text.includes(q)) &&
      (!where || p.location === where) &&
      (!cat || p.category === cat) &&
      (!rate || p.rateType === rate);
  });

  if (sort === 'new') list.sort((a, b) => (b.created || 0) - (a.created || 0));
  if (sort === 'low') list.sort((a, b) => monthlyEstimate(a) - monthlyEstimate(b));
  if (sort === 'high') list.sort((a, b) => monthlyEstimate(b) - monthlyEstimate(a));

  $('count').textContent = list.length + ' service provider(s) found.';
  $('providerList').innerHTML = list.length
    ? list.map(providerCardHtml).join('')
    : '<div class="panel wide">No service providers match your search yet. Try clearing a filter.</div>';
}

/* ===== H. CLICK-TO-REVEAL DETAIL & CALL MODAL ===== */
function openProviderDetail(provider) {
  const safePhone = esc(provider.phone);
  const href = telHref(provider.phone);
  $('modalRoot').innerHTML =
    '<div class="overlay" id="detailOverlay">' +
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
        '<div class="modal-head">' +
          '<div>' +
            '<span class="tag">' + esc(provider.category) + '</span> ' +
            (provider.sample ? '<span class="tag x">Sample</span>' : '') +
            '<h2 id="modalTitle" style="margin-top:8px">' + esc(provider.title) + '</h2>' +
          '</div>' +
          '<button type="button" class="close-btn" id="closeModalBtn" aria-label="Close">✕</button>' +
        '</div>' +
        '<div class="row" style="margin-bottom:6px">' +
          '<span>👤 <b>' + esc(provider.name) + '</b></span>' +
          '<span>📍 ' + esc(provider.location) + '</span>' +
        '</div>' +
        '<div class="pay" style="margin-bottom:10px">' + esc(rateText(provider)) + '</div>' +
        '<p style="margin-bottom:12px">' + esc(provider.description) + '</p>' +
        '<div class="call-box">' +
          '<div class="muted" style="font-size:.82rem;font-weight:700">Direct phone number</div>' +
          '<div class="phone-big">' + safePhone + '</div>' +
          '<div class="call-actions">' +
            '<a class="btn green" href="' + esc(href) + '">📞 Call Now</a>' +
            '<button type="button" class="btn line-btn" id="copyPhoneBtn">Copy Number</button>' +
          '</div>' +
        '</div>' +
        (provider.sample
          ? '<p class="notice" style="margin:0"><b>Sample listing:</b> This is a demo phone number so you can test the call flow. Register as a Worker to add your own real listing in this browser.</p>'
          : '<p class="muted" style="font-size:.82rem">Tip: Agree clearly on the task, time and payment before starting work.</p>') +
      '</div>' +
    '</div>';

  const close = () => { $('modalRoot').innerHTML = ''; };
  $('closeModalBtn').onclick = close;
  $('detailOverlay').onclick = e => { if (e.target.id === 'detailOverlay') close(); };
  $('copyPhoneBtn').onclick = () => {
    const btn = $('copyPhoneBtn');
    const done = () => { btn.textContent = 'Copied ✓'; setTimeout(() => { btn.textContent = 'Copy Number'; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(provider.phone).then(done).catch(() => { btn.textContent = provider.phone; });
    } else {
      btn.textContent = provider.phone;
    }
  };
}

/* ===== I. WORKER FORM & PROFILE ===== */
function fillWorkerForm() {
  const s = getSession();
  const existing = s && s.workerId ? getProviders().find(p => p.id === s.workerId) : null;
  $('workerErr').textContent = '';

  if (existing) {
    $('workerFormTitle').textContent = 'Edit Your Worker Listing';
    $('workerSubmitBtn').textContent = 'Save Changes';
    $('workerBrowseOnlyBtn').hidden = false;
    $('wEmail').value = existing.email || (s ? s.email : '');
    $('wName').value = existing.name;
    $('wPhone').value = existing.phone;
    $('wCategory').value = existing.category;
    $('wTitle').value = existing.title;
    $('wPrice').value = existing.price;
    $('wRateType').value = existing.rateType;
    $('wDesc').value = existing.description;

    const known = LOCATIONS.includes(existing.location);
    $('wLocation').value = known ? existing.location : 'Other';
    $('wOtherBox').hidden = known;
    $('wOtherLoc').value = known ? '' : existing.location;
  } else {
    $('workerFormTitle').textContent = 'Worker Sign In & Registration';
    $('workerSubmitBtn').textContent = 'Register & Continue';
    $('workerBrowseOnlyBtn').hidden = true;
    $('workerForm').reset();
    if (s && s.email) $('wEmail').value = s.email;
    $('wOtherBox').hidden = true;
  }
}

function renderProfile() {
  const s = getSession();
  if (!s) return go('role');

  if (s.role === 'worker') {
    const me = getProviders().find(p => p.id === s.workerId);
    $('profileHeading').textContent = 'My Worker Listing';
    $('profileSummary').textContent = 'Signed in with ' + s.email + ' (kept private).';
    $('workerProfileBox').hidden = false;
    $('customerProfileBox').hidden = true;

    if (me) {
      $('myListingPreview').innerHTML =
        '<div class="card-top" style="margin-bottom:6px"><span class="tag">' + esc(me.category) + '</span><span class="tag g">Active in this browser</span></div>' +
        '<h3>' + esc(me.title) + '</h3>' +
        '<div class="row" style="margin:6px 0"><span>👤 ' + esc(me.name) + '</span><span>📍 ' + esc(me.location) + '</span><span>📞 ' + esc(me.phone) + '</span></div>' +
        '<div class="pay" style="margin-bottom:6px">' + esc(rateText(me)) + '</div>' +
        '<p class="muted">' + esc(me.description) + '</p>';
      $('deleteWorkerListingBtn').hidden = false;
    } else {
      $('myListingPreview').innerHTML = '<p class="muted">You do not have an active listing yet. Click below to add your skills.</p>';
      $('deleteWorkerListingBtn').hidden = true;
    }
  } else {
    $('profileHeading').textContent = 'My Customer Account';
    $('profileSummary').textContent = 'Signed in with ' + s.email + '.';
    $('workerProfileBox').hidden = true;
    $('customerProfileBox').hidden = false;
  }
}

/* ===== J. EVENTS & FORM HANDLERS ===== */
function showNotice(msg) {
  const n = $('savedNotice');
  n.textContent = msg;
  n.hidden = false;
  setTimeout(() => { n.hidden = true; }, 4500);
}

$('menuBtn').onclick = () => {
  const open = $('links').classList.toggle('open');
  $('menuBtn').setAttribute('aria-expanded', String(open));
};

$('logoTop').onclick = () => go(getSession() ? 'browse' : 'role');
$('logoTop').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(getSession() ? 'browse' : 'role'); }
});

$('pickCustomer').onclick = () => { $('custErr').textContent = ''; go('auth-customer'); };
$('pickWorker').onclick = () => go('auth-worker');
$('footCustomer').onclick = e => { e.preventDefault(); go('auth-customer'); };
$('footWorker').onclick = e => { e.preventDefault(); go('auth-worker'); };

function signOutToRole() {
  setSession(null);
  $('savedNotice').hidden = true;
  go('role');
}
$('switchRoleBtn').onclick = e => { e.preventDefault(); signOutToRole(); };
$('profileSignOutBtn').onclick = signOutToRole;
$('editWorkerListingBtn').onclick = () => go('auth-worker');
$('workerBrowseOnlyBtn').onclick = () => go('browse');
$('becomeWorkerBtn').onclick = () => go('auth-worker');

$('deleteWorkerListingBtn').onclick = () => {
  const s = getSession();
  if (!s || !s.workerId) return;
  if (!confirm('Remove your worker listing from this browser?')) return;
  db.set('jobless_providers', getProviders().filter(p => p.id !== s.workerId));
  setSession({...s, workerId: null});
  renderProfile();
};

$('wLocation').onchange = () => { $('wOtherBox').hidden = $('wLocation').value !== 'Other'; };

// Customer Email Sign In
$('customerForm').onsubmit = e => {
  e.preventDefault();
  const email = $('custEmail').value.trim();
  if (!validEmail(email)) {
    $('custErr').textContent = 'Please enter a valid email address (for example: name@gmail.com).';
    return;
  }
  $('custErr').textContent = '';
  setSession({role: 'customer', email, workerId: null});
  go('browse');
};

// Worker Registration / Edit (No CV)
$('workerForm').onsubmit = e => {
  e.preventDefault();
  const email = $('wEmail').value.trim();
  const name = $('wName').value.trim();
  const phone = $('wPhone').value.trim();
  const locPick = $('wLocation').value;
  const locationName = locPick === 'Other' ? $('wOtherLoc').value.trim() : locPick;
  const category = $('wCategory').value;
  const title = $('wTitle').value.trim();
  const price = Number($('wPrice').value);
  const rateType = $('wRateType').value;
  const description = $('wDesc').value.trim();

  const errs = [];
  if (!validEmail(email)) errs.push('Enter a valid email address.');
  if (name.length < 2) errs.push('Enter your full name.');
  if (!validUgPhone(phone)) errs.push('Enter a valid Ugandan phone number (e.g. 0772 123 456).');
  if (!locationName) errs.push('Choose or type your location.');
  if (!category) errs.push('Choose a service category.');
  if (title.length < 3) errs.push('Write a short title for what you offer.');
  if (!(price > 0)) errs.push('Enter your price in UGX as a number.');
  if (description.length < 10) errs.push('Describe briefly what you can do (at least 10 characters).');

  $('workerErr').innerHTML = errs.map(esc).join('<br>');
  if (errs.length) return;

  const current = getSession();
  const providers = getProviders();
  const existingId = (current && current.workerId) ? current.workerId : null;
  const id = existingId || ('w' + Date.now());

  const record = {
    id, email, name, phone, location: locationName,
    category, title, price, rateType, description,
    sample: false, created: Date.now()
  };

  const updated = existingId
    ? providers.map(p => p.id === existingId ? record : p)
    : [record, ...providers];
  db.set('jobless_providers', updated);
  setSession({role: 'worker', email, workerId: id});
  go('browse');
  showNotice(existingId ? 'Your worker listing was updated ✓' : 'Welcome! Your service is now listed at the top (saved in this browser).');
};

// Filters & Sorting
['fQ', 'fWhere', 'fCat', 'fRate', 'fSort'].forEach(id => $(id).addEventListener('input', renderBrowse));
$('clearFiltersBtn').onclick = () => {
  $('fQ').value = '';
  $('fWhere').value = '';
  $('fCat').value = '';
  $('fRate').value = '';
  $('fSort').value = 'new';
  renderBrowse();
};

// Global click delegation for navigation and provider cards
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-view-provider]');
  if (!t) return;
  if (t.tagName === 'A') e.preventDefault();
  if (t.dataset.viewProvider) {
    const p = allProviders().find(x => x.id === t.dataset.viewProvider);
    if (p) openProviderDetail(p);
    return;
  }
  if (t.dataset.go) go(t.dataset.go);
});

// Close modal with Escape key for keyboard users
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('modalRoot').innerHTML) $('modalRoot').innerHTML = '';
});

/* ===== K. START: RESTORE SESSION OR SHOW ROLE CHOOSER FIRST ===== */
const startingSession = getSession();
go(startingSession ? 'browse' : 'role');
