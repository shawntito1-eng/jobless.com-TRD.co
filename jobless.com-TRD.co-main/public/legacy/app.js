/* ===== A. SETTINGS: change your business details here ===== */
const SITE = {
  phoneShown: '+256 742 898 566', phoneLink: '+256742898566', whatsappNumber: '256742898566',
  whatsappMessage: 'Hello JOBLESS.COM, I would like assistance with finding a job.',
  email: '',                                  // put the real business email here, e.g. 'hello@jobless.com'. While empty, the email line is hidden.
  place: 'Entebbe Road, Kampala, Uganda',       // placeholder: add the street address when you have it
  // MAP PICTURES. OpenStreetMap's free server is meant for small projects and blocks sites that break its rules (you see grey "Access blocked" squares).
  // For a real launch, get a free key from a map provider (MapTiler, Stadia Maps or Thunderforest) and paste its tile address here, for example:
  //   url: 'https://api.maptiler.com/maps/streets-v2/256/{z}/{x}/{y}.png?key=YOUR_KEY', attribution: '&copy; MapTiler &copy; OpenStreetMap contributors'
  // PICTURES. To use your own photo, put it in the images folder and change the matching line, e.g. hero: 'images/hero.jpg'.
  images: {hero: 'images/hero.svg', about: 'images/about.svg', employers: 'images/employers.svg'},
  mapTiles: {url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '&copy; OpenStreetMap contributors', maxZoom: 19}
};
const WA_LINK = 'https://wa.me/' + SITE.whatsappNumber + '?text=' + encodeURIComponent(SITE.whatsappMessage);

/* ===== B. JOB DATA: add a job by copying one line and changing the words =====
   payType is 'hour', 'day' or 'month'.  d = days from today (0 = today).  */
const CATEGORIES = ['Casual Work','Technology','Hospitality','Construction','Transport','Agriculture','Retail','Healthcare','Education','Cleaning','Marketing','General Labour'];
const LOCATIONS = [ // places on the map. Employers can also type any other place.
  {name:'Kampala CBD',lat:0.3136,lng:32.5811},{name:'Entebbe Road',lat:0.25,lng:32.56},{name:'Nakawa',lat:0.33,lng:32.62},
  {name:'Ntinda',lat:0.36,lng:32.615},{name:'Makindye',lat:0.275,lng:32.59},{name:'Kira',lat:0.398,lng:32.641},
  {name:'Wakiso',lat:0.4,lng:32.459},{name:'Entebbe',lat:0.0512,lng:32.4637},{name:'Kampala',lat:0.3476,lng:32.5825}];
const dayFromNow = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const SAMPLE_JOBS = [
  {id:'j1',title:'Event Assistant',employer:'Sample Events Ltd',location:'Kampala',category:'Casual Work',payType:'hour',pay:5000,hours:6,d:2,duration:'1 day',description:'Help set up chairs, tables and decorations for a wedding reception.',experience:'Not required',cvRequired:false,immediate:true,weekend:true},
  {id:'j2',title:'Car Wash Helper',employer:'Sample Shine Wash',location:'Entebbe Road',category:'Cleaning',payType:'hour',pay:3000,hours:8,d:0,duration:'1 day',description:'Wash and dry cars at a busy roadside wash bay.',experience:'Not required',cvRequired:false,immediate:true,weekend:false},
  {id:'j3',title:'Loading and Offloading',employer:'Sample Movers',location:'Nakawa',category:'General Labour',payType:'day',pay:35000,hours:8,d:1,duration:'2 days',description:'Carry boxes and furniture onto a truck for a house move.',experience:'Not required',cvRequired:false,immediate:true,weekend:true},
  {id:'j4',title:'Gardener',employer:'Sample Homes',location:'Ntinda',category:'Casual Work',payType:'day',pay:25000,hours:6,d:3,duration:'1 day',description:'Cut grass, trim hedges and clear leaves in a family compound.',experience:'Not required',cvRequired:false,immediate:false,weekend:true},
  {id:'j5',title:'Kitchen Assistant',employer:'Sample Lakeside Grill',location:'Entebbe',category:'Hospitality',payType:'hour',pay:4000,hours:7,d:1,duration:'3 days',description:'Wash dishes and help the cook prepare food.',experience:'Not required',cvRequired:false,immediate:true,weekend:true},
  {id:'j6',title:'Delivery Assistant',employer:'Sample Logistics',location:'Entebbe Road',category:'Transport',payType:'day',pay:30000,hours:8,d:0,duration:'1 week',description:'Ride along on a delivery van and help hand over parcels.',experience:'Not required',cvRequired:false,immediate:true,weekend:false},
  {id:'j7',title:'Promotional Assistant',employer:'Sample Brand Agency',location:'Kampala CBD',category:'Marketing',payType:'hour',pay:6000,hours:5,d:4,duration:'1 day',description:'Hand out flyers and talk to shoppers about a new drink.',experience:'Not required',cvRequired:false,immediate:false,weekend:true},
  {id:'j8',title:'Farm Worker',employer:'Sample Agri Farm',location:'Wakiso',category:'Agriculture',payType:'day',pay:20000,hours:8,d:2,duration:'2 weeks',description:'Plant, weed and harvest vegetables.',experience:'Not required',cvRequired:false,immediate:false,weekend:false},
  {id:'j9',title:'Shop Attendant',employer:'Sample Mini Mart',location:'Kira',category:'Retail',payType:'month',pay:450000,hours:8,d:5,duration:'Permanent',description:'Serve customers, use the till and keep shelves full.',experience:'1 year',cvRequired:true,immediate:false,weekend:false},
  {id:'j10',title:'Junior Web Developer',employer:'Sample Tech Hub',location:'Kampala',category:'Technology',payType:'month',pay:1800000,hours:8,d:7,duration:'Permanent',description:'Build and fix pages using HTML, CSS, JavaScript and React.',experience:'2 years',cvRequired:true,immediate:false,weekend:false},
  {id:'j11',title:'Teaching Assistant',employer:'Sample Academy',location:'Makindye',category:'Education',payType:'month',pay:600000,hours:6,d:6,duration:'Permanent',description:'Help the class teacher with reading and maths.',experience:'1 year',cvRequired:true,immediate:false,weekend:false},
  {id:'j12',title:'Warehouse Helper',employer:'Sample Stores',location:'Nakawa',category:'General Labour',payType:'hour',pay:3500,hours:8,d:1,duration:'1 week',description:'Count, pack and move stock in a warehouse.',experience:'Not required',cvRequired:false,immediate:true,weekend:false}
].map(j => { const p = LOCATIONS.find(l => l.name === j.location); return {...j, date: dayFromNow(j.d), lat: p.lat, lng: p.lng, sample: true}; });

/* ===== C. STORAGE: the ONLY place that uses localStorage =====
   TO ADD A BACKEND LATER: keep these function names, but change what is inside
   to use fetch('/api/...'). The rest of the page will keep working.
   NEVER store National ID numbers here. Real IDs need a secure server. */
const db = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {} }
};
const getPostedJobs = () => db.get('jobless_jobs', []);
const getApplications = () => db.get('jobless_applications', []);
const getSaved = () => db.get('jobless_saved', []);
const allJobs = () => [...getPostedJobs(), ...SAMPLE_JOBS];

/* ===== D. SMALL HELPERS ===== */
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); // stops bad text breaking the page
const money = n => 'UGX ' + Number(n).toLocaleString('en-UG');
const payText = j => money(j.pay) + ' per ' + j.payType;
const total = j => j.payType === 'hour' ? j.pay * j.hours : j.payType === 'day' ? j.pay : null;
const samePhone = (x, y) => { const n = s => String(s).replace(/\s/g, '').replace(/^\+?256/, '0'); return n(x) === n(y); };
const isSmall = j => j.payType === 'hour' || j.payType === 'day';
// Work type: employers choose it. Older jobs without it: monthly pay + 8 hours or more = full-time, everything else = part-time.
const workTypeOf = j => j.workType || ((j.payType === 'month' && j.hours >= 8) ? 'full' : 'part');
// When a job was posted (used by "Sort: Newest"). Sample jobs count as oldest.
const createdOf = j => j.created || (String(j.id).charAt(0) === 'p' ? Number(String(j.id).slice(1)) || 0 : 0);
const isWeekendDate = s => { const d = new Date(s + 'T00:00:00').getDay(); return d === 0 || d === 6; };
const monthly = j => j.payType === 'hour' ? j.pay*j.hours*26 : j.payType === 'day' ? j.pay*26 : j.pay;
const options = (list, first) => (first ? '<option value="">' + first + '</option>' : '') + list.map(x => '<option>' + esc(x) + '</option>').join('');
const LOGO_SVG = light => '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="' + (light ? '#F4BD50' : '#164B3C') + '"/><path d="M11 8h10v11a5 5 0 0 1-5 5h-1" stroke="' + (light ? '#164B3C' : '#F4BD50') + '" stroke-width="4" fill="none" stroke-linecap="round"/></svg><span>JOBLESS<b>.COM</b></span>';

/* ===== E. FILL IN THE BUSINESS DETAILS, LOGO AND IMAGE SLOTS ===== */
$('logoTop').innerHTML = LOGO_SVG(false); $('logoFoot').innerHTML = LOGO_SVG(true);
document.querySelectorAll('.waLink').forEach(a => a.href = WA_LINK);
document.querySelectorAll('.phoneLink').forEach(a => a.href = 'tel:' + SITE.phoneLink);
document.querySelectorAll('.phoneShown').forEach(e => e.textContent = SITE.phoneShown);
if (SITE.email) { $('emailRow').hidden = false; $('emailShown').innerHTML = '<a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + '</a>'; }
$('placeShown').textContent = SITE.place;
document.querySelectorAll('.placeShown').forEach(e => e.textContent = SITE.place);
// IMAGE SLOTS: each picture comes from the SITE.images setting at the top of this file.
// If a picture is missing or fails to load, a dashed box with its file name shows instead.
document.querySelectorAll('.slot-holder').forEach(box => {
  const n = box.dataset.name, ratio = box.dataset.ratio, key = box.dataset.file.replace(/\.[^.]+$/, ''), src = SITE.images && SITE.images[key];
  const empty = () => { box.innerHTML = '<div class="slot slot-empty" style="aspect-ratio:' + ratio + '" role="img" aria-label="Picture goes here: ' + esc(n) + '">🖼️<b>[' + esc(n) + ']</b><span>Put your picture in the images folder and set it in SITE.images (' + esc(key) + ')</span></div>'; };
  if (!src) return empty();
  const img = new Image(); img.className = 'slot'; img.style.aspectRatio = ratio; img.alt = box.dataset.alt || '';
  img.onload = () => { box.innerHTML = ''; box.appendChild(img); };
  img.onerror = empty;
  img.src = src;
});

/* ===== F. JOB CARDS ===== */
function cardHtml(j) {
  const t = total(j), saved = getSaved().includes(j.id);
  return '<article class="card"><div style="display:flex;justify-content:space-between"><span class="tag">' + esc(j.category) + '</span>' + (j.sample ? '<span class="tag x">Sample</span>' : '') + '</div>' +
    '<h3>' + esc(j.title) + '</h3><div class="row"><span>🏢 ' + esc(j.employer) + '</span><span>📍 ' + esc(j.location) + '</span></div>' +
    '<div class="pay">' + payText(j) + '</div><div class="row"><span>⏱ ' + j.hours + ' hours</span><span>📅 ' + esc(j.date) + '</span><span>Duration: ' + esc(j.duration) + '</span></div>' +
    (t ? '<div style="font-size:.86rem">Total potential earnings: <b>' + money(t) + '</b></div>' : '') +
    '<div class="tags">' + (j.cvRequired ? '<span class="tag x">CV required</span>' : '<span class="tag g">NO CV REQUIRED</span>') + '<span class="tag x">Experience: ' + esc(j.experience) + '</span>' + (j.immediate ? '<span class="tag">Start now</span>' : '') + '</div>' +
    '<p class="muted" style="font-size:.9rem">' + esc(j.description) + '</p>' +
    '<div class="actions"><button class="btn green" data-apply="' + j.id + '">Apply</button><button class="btn line-btn" data-save="' + j.id + '">' + (saved ? '♥ Saved' : '♡ Save') + '</button></div></article>';
}
function showHome() {
  $('homeJobs').innerHTML = allJobs().filter(isSmall).slice(0, 3).map(cardHtml).join('');
}

/* ===== G. FILTERS AND SORTING (Jobs page) ===== */
function showJobs() {
  const q = $('fQ').value.toLowerCase(), jobs = allJobs().filter(j => {
    const text = (j.title + ' ' + j.employer + ' ' + j.description + ' ' + j.category + ' ' + j.duration).toLowerCase();
    return (!q || text.includes(q)) && (!$('fWhere').value || j.location === $('fWhere').value) && (!$('fCat').value || j.category === $('fCat').value) &&
      (!$('fPay').value || j.payType === $('fPay').value) && (!$('fType').value || workTypeOf(j) === $('fType').value) && ($('fExp').value !== 'none' || j.experience === 'Not required') &&
      (!$('fNow').checked || j.immediate) && (!$('fWeekend').checked || j.weekend) && (!$('fSmall').checked || isSmall(j)) &&
      (!$('fHours').value || j.hours <= Number($('fHours').value));
  });
  if ($('fSort').value === 'new') jobs.sort((x, y) => createdOf(y) - createdOf(x));
  if ($('fSort').value === 'pay') jobs.sort((a, b) => monthly(b) - monthly(a));
  if ($('fSort').value === 'soon') jobs.sort((a, b) => a.date.localeCompare(b.date));
  $('count').textContent = jobs.length + ' job(s) found.';
  $('jobList').innerHTML = jobs.length ? jobs.map(cardHtml).join('') : '<p class="panel">No jobs match. Try fewer filters.</p>';
}
function fillFilterLists() {
  const keep = $('fWhere').value; $('fWhere').innerHTML = options([...new Set(allJobs().map(j => j.location))].sort(), 'All locations'); $('fWhere').value = keep;
  $('fCat').innerHTML = options(CATEGORIES, 'All categories');
}
function clearFilters() { ['fQ','fWhere','fCat','fPay','fType','fExp','fHours'].forEach(id => $(id).value = ''); $('fSort').value = 'new'; ['fNow','fWeekend','fSmall'].forEach(id => $(id).checked = false); }
function openJobs(small, preset) {
  fillFilterLists(); clearFilters(); $('fSmall').checked = small;
  if (preset) for (const k in preset) { const el = $(k); if (el.type === 'checkbox') el.checked = preset[k]; else el.value = preset[k]; }
  $('jobsTitle').textContent = small ? 'Hourly and daily jobs' : 'Find jobs';
  $('jobsSub').textContent = small ? 'Cleaning, loading, events, gardening, kitchen help and more. No CV needed for most jobs. Just bring your National ID.' : 'Search, filter and sort every job on JOBLESS.COM.';
  $('thanks').hidden = true; $('placeNote').hidden = true; go('jobs'); showJobs();
}

/* ===== H. MAP (Leaflet + OpenStreetMap). Only needs jobs with lat and lng. ===== */
let map, markerLayer, mapPlace = '';
function startMap() {
  if (typeof L === 'undefined') { $('map').textContent = 'The map needs an internet connection to load.'; return; }
  $('map').textContent = ''; $('map').style.display = 'block'; $('map').style.padding = '0';
  map = L.map('map', {scrollWheelZoom: false}).setView([0.27, 32.58], 11); // starts at Kampala / Entebbe Road
  const T = SITE.mapTiles;
  // Opened straight from a file (address starts with file://)? Map servers refuse such pages, so skip them and show the plain map.
  if (location.protocol === 'file:') { markerLayer = L.layerGroup().addTo(map); return usePlainMap(null); }
  const tiles = L.tileLayer(T.url, {attribution: T.attribution, maxZoom: T.maxZoom || 19, referrerPolicy: 'strict-origin-when-cross-origin'}).addTo(map);
  markerLayer = L.layerGroup().addTo(map); drawMarkers();
  // Ask the map server for one test picture. If it says "blocked" (403) or "too many requests" (429), switch to the plain map.
  fetch(tileTestUrl(T.url), {mode: 'cors'}).then(r => { if (r.status === 403 || r.status === 429) usePlainMap(tiles); }).catch(() => {});
}
function tileTestUrl(tpl) { // the address of one map picture over Kampala
  const z = 11, n = 2 ** z, rad = 0.27 * Math.PI / 180;
  const x = Math.floor((32.58 + 180) / 360 * n), y = Math.floor((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n);
  return tpl.replace('{z}', z).replace('{x}', x).replace('{y}', y).replace('{s}', 'a').replace('{r}', '');
}
// PLAIN MAP: used when the street pictures are not available. Pins and place names still work.
let plainMap = false, plainLabels = [];
// Put each place name where it does not cover another one: try a few spots around its pin and use the first free one.
function placeLabels() {
  const spots = [[0, 6], [0, 30], [0, 54], [90, -14], [-90, -14], [90, 18], [-90, 18], [0, 78], [0, 102], [150, 6], [-150, 6]];
  // start with the pins themselves as "taken" areas, so a name never sits on top of a pin
  const used = plainLabels.map(l => { const q = map.latLngToContainerPoint(l.m.getLatLng()); return {x1: q.x - 16, x2: q.x + 16, y1: q.y - 40, y2: q.y + 2}; });
  plainLabels.forEach(l => {
    const el = l.m.getElementById ? null : l.m.getElement(), span = el && el.firstChild, pt = map.latLngToContainerPoint(l.m.getLatLng());
    if (!span) return;
    const free = spots.find(([dx, dy]) => { const r = {x1: pt.x + dx - l.w / 2, x2: pt.x + dx + l.w / 2, y1: pt.y + dy, y2: pt.y + dy + 22};
      if (used.some(u => r.x1 < u.x2 && r.x2 > u.x1 && r.y1 < u.y2 && r.y2 > u.y1)) return false; used.push(r); return true; });
    span.style.setProperty('--dx', (free ? free[0] : 0) + 'px'); span.style.setProperty('--dy', (free ? free[1] : 6) + 'px'); span.style.opacity = free ? 1 : 0;
  });
}
function usePlainMap(tiles) {
  if (tiles) map.removeLayer(tiles);
  plainMap = true; $('map').classList.add('map-plain');
  const note = L.control({position: 'topright'});
  note.onAdd = () => { const d = L.DomUtil.create('div', 'map-note'); d.textContent = 'Street map not available right now. Pins show where the jobs are.'; return d; };
  note.addTo(map); map.on('zoomend', placeLabels); drawMarkers();
}
function drawMarkers() {
  if (!map) return; markerLayer.clearLayers();
  const inPlace = allJobs().filter(j => !mapPlace || j.location === mapPlace);
  const jobs = inPlace.filter(j => LOCATIONS.some(l => l.name === j.location)); // only places with a known map spot get a pin
  const unpinned = inPlace.length - jobs.length;
  $('mapNote').hidden = !unpinned;
  $('mapNote').textContent = unpinned + ' job(s) in other places are not shown on the map. Find them in the Find Jobs list.';
  jobs.forEach(j => {
    const box = document.createElement('div'); // built with textContent so job text can never break the page
    [['strong', j.title], ['div', j.employer], ['div', j.location], ['div', payText(j)]].forEach(([tag, text]) => { const n = document.createElement(tag); n.textContent = text; if (tag === 'strong') n.style.display = 'block'; box.appendChild(n); });
    const b = document.createElement('button'); b.className = 'btn green small'; b.textContent = 'View Job'; b.style.marginTop = '6px';
    b.onclick = () => openJobs(false, {fQ: j.title}); box.appendChild(b);
    L.marker([j.lat, j.lng], {title: j.title, icon: L.divIcon({className: '', html: '<div class="pin"></div>', iconSize: [26, 26], iconAnchor: [13, 26], popupAnchor: [0, -26]})}).bindPopup(box).addTo(markerLayer);
  });
  if (plainMap) { // no street names on the plain map, so write each place name (and how many jobs) next to its pins
    const counts = {}; jobs.forEach(j => { counts[j.location] = (counts[j.location] || 0) + 1; });
    plainLabels = Object.keys(counts).map(name => { const p = LOCATIONS.find(l => l.name === name), text = name + ' · ' + counts[name];
      const m = L.marker([p.lat, p.lng], {interactive: false, keyboard: false, zIndexOffset: -500, icon: L.divIcon({className: 'place-label', html: '<span>' + esc(text) + '</span>', iconSize: [0, 0]})}).addTo(markerLayer);
      return {m, w: text.length * 6.6 + 24}; });
    placeLabels();
  }
  if (jobs.length) map.fitBounds(jobs.map(j => [j.lat, j.lng]), {padding: [40, 40], maxZoom: 13});
}
function drawPlaceChips() {
  $('placeChips').innerHTML = ['', ...LOCATIONS.map(l => l.name)].map(p => '<button class="btn small ' + (mapPlace === p ? 'green' : 'line-btn') + '" data-place="' + esc(p) + '">' + (p || 'All places') + '</button>').join('');
}

/* ===== I. APPLY FORM =====
   We do NOT ask for or save the National ID number or a photo of the ID in this demo.
   We only save a yes/no tick. A real backend should check IDs securely later. */
function openApply(job) {
  const pr = db.get('jobless_profile', {name: '', phone: '', location: ''});
  $('modalRoot').innerHTML = '<div class="overlay" id="ov"><form class="modal" id="applyForm" role="dialog" aria-modal="true" novalidate>' +
    '<div style="display:flex;justify-content:space-between"><h2 style="font-size:1.4rem">Apply: ' + esc(job.title) + '</h2><button type="button" class="menu-btn" style="display:block" id="xClose" aria-label="Close">✕</button></div>' +
    '<p class="muted" style="margin-bottom:12px">' + esc(job.employer) + ' · ' + payText(job) + '. ' + (job.cvRequired ? 'This job asks for a CV: add your experience below.' : 'No CV needed.') + '</p>' +
    '<label class="field">Full name<input class="input" id="aName" value="' + esc(pr.name) + '"></label>' +
    '<label class="field">Phone number<input class="input" id="aPhone" inputmode="tel" value="' + esc(pr.phone) + '"></label>' +
    '<label class="field">Where do you live?<input class="input" id="aLoc" value="' + esc(pr.location) + '"></label>' +
    '<label class="field">When are you free?<select class="input" id="aFree"><option value="">Choose…</option><option>Right now</option><option>Today</option><option>This week</option><option>Weekends only</option></select></label>' +
    (job.cvRequired ? '<label class="field">Your experience (short)<textarea class="input" id="aNote" rows="3"></textarea></label>' : '') +
    '<div class="notice"><b>Why do we ask about your National ID?</b> Employers want to know that workers are real people. Bring your National ID on the first day. This demo only asks you to confirm you have one. It does <b>not</b> collect or check your ID number.</div>' +
    '<label style="display:flex;gap:8px;font-size:.88rem;font-weight:700"><input type="checkbox" id="aId"> I have a valid National ID and will show it to the employer.</label>' +
    '<div class="error" id="aErr" style="margin-top:8px"></div><button class="btn green" style="width:100%;margin-top:12px">Send application</button></form></div>';
  const close = () => $('modalRoot').innerHTML = '';
  $('xClose').onclick = close; $('ov').onclick = e => { if (e.target.id === 'ov') close(); };
  $('applyForm').onsubmit = e => {
    e.preventDefault(); const bad = [];
    if ($('aName').value.trim().length < 2) bad.push('Please write your full name.');
    if (!/^(\+?256|0)7\d{8}$/.test($('aPhone').value.replace(/\s/g, ''))) bad.push('Use a Ugandan number like 0742 898 566.');
    if (!$('aLoc').value.trim()) bad.push('Please write where you live.');
    if (!$('aFree').value) bad.push('Please choose when you are free.');
    if (!$('aId').checked) bad.push('Please confirm you have a National ID.');
    if (!bad.length && getApplications().some(x => x.jobId === job.id && samePhone(x.phone, $('aPhone').value))) bad.push('You already applied for this job with this phone number.');
    $('aErr').innerHTML = bad.map(esc).join('<br>'); if (bad.length) return;
    db.set('jobless_applications', [{id: 'a' + Date.now(), jobId: job.id, jobTitle: job.title, employer: job.employer, name: $('aName').value.trim(), phone: $('aPhone').value.trim(),
      location: $('aLoc').value.trim(), availability: $('aFree').value, note: $('aNote') ? $('aNote').value.trim() : '', idConfirmed: true, status: 'Submitted', date: dayFromNow(0)}, ...getApplications()]);
    close(); $('thanks').hidden = false; $('thanks').scrollIntoView({block: 'nearest'});
  };
}

/* ===== J. EMPLOYER PAGE ===== */
function showEmployer() {
  const co = db.get('jobless_company', {name: '', phone: ''}); $('coName').value = co.name; $('coPhone').value = co.phone;
  $('pPlace').innerHTML = options([...LOCATIONS.map(l => l.name), 'Other']); $('pCat').innerHTML = options(CATEGORIES);
  const mine = getPostedJobs();
  $('myJobs').innerHTML = mine.length ? mine.map(j => '<div class="list-row"><div><b>' + esc(j.title) + '</b><div class="muted">' + esc(j.location) + ' · ' + payText(j) + '</div></div><button class="btn line-btn small" data-del="' + j.id + '">Delete</button></div>').join('') : '<p class="muted">You have not posted any jobs yet.</p>';
  const ids = mine.map(j => j.id), got = getApplications().filter(a => ids.includes(a.jobId));
  $('myApps').innerHTML = got.length ? got.map(a => '<div class="list-row"><div><b>' + esc(a.name) + '</b> for ' + esc(a.jobTitle) + '<div class="muted">' + esc(a.phone) + ' · ' + esc(a.location) + ' · free: ' + esc(a.availability) + (a.idConfirmed ? ' · ID confirmed (demo)' : '') + '</div></div>' +
    '<select class="input" style="width:auto" data-status="' + a.id + '" aria-label="Application status">' + ['Submitted', 'Shortlisted', 'Hired', 'Declined'].map(s => '<option' + (s === a.status ? ' selected' : '') + '>' + s + '</option>').join('') + '</select></div>').join('') : '<p class="muted">No applications yet for your jobs.</p>';
}

/* ===== K. JOB SEEKER DASHBOARD ===== */
function showDashboard() {
  const apps = getApplications(); $('dApps').innerHTML = apps.length ? apps.map(a => '<div class="list-row"><div><b>' + esc(a.jobTitle) + '</b><div class="muted">' + esc(a.employer) + ' · applied ' + esc(a.date) + '</div></div><span class="tag">' + esc(a.status) + '</span></div>').join('') : '<p class="muted">No applications yet. <a href="#" data-go="hourly" style="cursor:pointer;font-weight:800">Find a job</a>.</p>';
  const saved = allJobs().filter(j => getSaved().includes(j.id));
  $('dSaved').innerHTML = saved.length ? saved.map(j => '<div class="list-row"><div><b>' + esc(j.title) + '</b><div class="muted">' + esc(j.location) + ' · ' + payText(j) + '</div></div><button class="btn line-btn small" data-save="' + j.id + '">Remove</button></div>').join('') : '<p class="muted">No saved jobs yet. Tap “Save” on any job.</p>';
  const p = db.get('jobless_profile', {name: '', phone: '', location: ''}); $('prName').value = p.name; $('prPhone').value = p.phone; $('prLoc').value = p.location;
}

/* ===== L. PAGE SWITCHER: shows one page at a time ===== */
function go(view, scrollTo) {
  document.querySelectorAll('[data-view]').forEach(v => v.hidden = v.id !== 'view-' + view);
  if (view === 'home') { showHome(); if (map) setTimeout(() => map.invalidateSize(), 50); }
  if (view === 'employers') showEmployer();
  if (view === 'dashboard') showDashboard();
  $('links').classList.remove('open');
  if (scrollTo) setTimeout(() => $(scrollTo).scrollIntoView(), 30); else window.scrollTo(0, 0);
}

/* ===== M. CLICKS AND FORMS ===== */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-apply],[data-save],[data-place],[data-q],[data-del],#menuBtn,#clear'); if (!t) return;
  if (t.tagName === 'A') e.preventDefault();
  if (t.id === 'menuBtn') return $('links').classList.toggle('open');
  if (t.id === 'clear') { clearFilters(); return showJobs(); }
  if (t.dataset.apply) { const job = allJobs().find(j => j.id === t.dataset.apply); if (!job) { showJobs(); return; } return openApply(job); }
  if (t.dataset.save) { const s = getSaved(); db.set('jobless_saved', s.includes(t.dataset.save) ? s.filter(x => x !== t.dataset.save) : [...s, t.dataset.save]); showHome(); if (!$('view-jobs').hidden) showJobs(); if (!$('view-dashboard').hidden) showDashboard(); return; }
  if (t.dataset.place !== undefined) { mapPlace = t.dataset.place; drawPlaceChips(); return drawMarkers(); }
  if (t.dataset.del) { db.set('jobless_jobs', getPostedJobs().filter(j => j.id !== t.dataset.del)); showEmployer(); drawMarkers(); return; }
  if (t.dataset.q) { // quick filter chips on the hero
    const m = {hour: {fPay: 'hour'}, day: {fPay: 'day'}, part: {fType: 'part'}, month: {fType: 'full'}, weekend: {fWeekend: true}, noexp: {fExp: 'none'}};
    return openJobs(t.dataset.q === 'hour' || t.dataset.q === 'day', m[t.dataset.q]);
  }
  if (t.dataset.go === 'jobs') return openJobs(false);
  if (t.dataset.go === 'hourly') return openJobs(true);
  go(t.dataset.go, t.dataset.scroll);
});
['fQ','fWhere','fCat','fPay','fType','fExp','fHours','fSort','fNow','fWeekend','fSmall'].forEach(id => $(id).addEventListener('input', showJobs));
document.addEventListener('change', e => { if (e.target.dataset.status) db.set('jobless_applications', getApplications().map(a => a.id === e.target.dataset.status ? {...a, status: e.target.value} : a)); });
$('heroSearch').onsubmit = e => {
  e.preventDefault(); openJobs(false, {fQ: $('heroWhat').value.trim()});
  const typed = $('heroWhere').value.trim(), w = typed.toLowerCase();
  if (!w) return;
  const hit = [...$('fWhere').options].find(o => o.value && o.value.toLowerCase().includes(w));
  if (hit) { $('fWhere').value = hit.value; showJobs(); }
  else { $('placeNote').textContent = 'No jobs in "' + typed + '" yet, so we are showing jobs from all places.'; $('placeNote').hidden = false; }
};
$('saveCo').onclick = () => { db.set('jobless_company', {name: $('coName').value.trim(), phone: $('coPhone').value.trim()}); $('coMsg').textContent = ' Saved ✓'; };
$('saveProfile').onclick = () => { db.set('jobless_profile', {name: $('prName').value.trim(), phone: $('prPhone').value.trim(), location: $('prLoc').value.trim()}); $('prMsg').textContent = ' Saved ✓'; };
$('pPlace').onchange = () => $('pOtherBox').hidden = $('pPlace').value !== 'Other';
$('postForm').onsubmit = e => {
  e.preventDefault(); const co = db.get('jobless_company', {name: '', phone: ''}), bad = [];
  if (!co.name) bad.push('First save your company name above.');
  if ($('pTitle').value.trim().length < 3) bad.push('Write a job title.');
  if ($('pDesc').value.trim().length < 10) bad.push('Write a short description (10+ letters).');
  if (!(Number($('pPay').value) > 0)) bad.push('Write the pay as a number.');
  if (!(Number($('pHours').value) > 0)) bad.push('Write the number of hours.');
  if (!$('pDate').value) bad.push('Choose the job date.');
  if ($('pPlace').value === 'Other' && !$('pOther').value.trim()) bad.push('Type the place name.');
  $('pErr').innerHTML = bad.map(esc).join('<br>'); if (bad.length) return;
  // A typed "Other" place has no known map spot, so it gets no pin (it still shows in the job list) until a place-lookup service is added.
  const known = LOCATIONS.find(l => l.name === $('pPlace').value);
  db.set('jobless_jobs', [{id: 'p' + Date.now(), title: $('pTitle').value.trim(), employer: co.name, description: $('pDesc').value.trim(), location: known ? known.name : $('pOther').value.trim(),
    lat: known ? known.lat : null, lng: known ? known.lng : null, category: $('pCat').value, payType: $('pType').value, pay: Number($('pPay').value), hours: Number($('pHours').value),
    date: $('pDate').value, duration: $('pDur').value, experience: $('pExp').value, cvRequired: $('pCv').checked, immediate: $('pNow').checked || $('pDate').value <= dayFromNow(0), weekend: isWeekendDate($('pDate').value), workType: $('pWork').value, created: Date.now(), workers: Number($('pWorkers').value)}, ...getPostedJobs()]);
  $('postForm').reset(); $('pOtherBox').hidden = true; showEmployer(); drawMarkers();
};
$('contactForm').onsubmit = e => {
  e.preventDefault();
  if ($('cName').value.trim().length < 2 || $('cMsg').value.trim().length < 5) { $('cErr').textContent = 'Please write your name and a short message.'; return; }
  db.set('jobless_messages', [{name: $('cName').value, phone: $('cPhone').value, message: $('cMsg').value, date: new Date().toISOString()}, ...db.get('jobless_messages', [])]);
  $('cErr').textContent = ''; $('cOk').hidden = false; $('contactForm').reset();
};

/* ===== N. START ===== */
$('catGrid').innerHTML = CATEGORIES.map(c => '<button class="cat" data-go="jobs" data-cat="' + esc(c) + '">' + esc(c) + '</button>').join('');
// Keyboard: Enter or Space on the logo works like a click
$('logoTop').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go('home'); } });
$('catGrid').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (b) { e.stopPropagation(); openJobs(false, {fCat: b.dataset.cat}); } }, true);
drawPlaceChips(); showHome(); startMap();
