
const skills = [
  { category: 'Programming',        items: ['Python', 'JavaScript', 'SQL'] },
  { category: 'Web Development',    items: ['HTML & CSS', 'Node.js'] },
  { category: 'Tools & Frameworks', items: ['Git & GitHub', 'VS Code', 'MySQL Workbench'] },
  { category: 'Soft Skills',        items: ['Problem Solving', 'Teamwork', 'Communication', 'Adaptability'] }
];

const projects = [
  {
    name: 'African Literature Map',
    tags: ['React', 'Maps API', 'Node.js'],
    desc: 'An interactive geographic map showing where books are set, author origins and literary movements across Africa.',
    upcoming: true
  },
  {
    name: 'Reading Habit Tracker',
    tags: ['JavaScript', 'LocalStorage', 'CSS'],
    desc: 'Log books, set daily reading goals, track streaks and visualize your reading progress over time.',
    upcoming: true
  },
  {
    name: 'Student Grade Manager',
    tags: ['JavaScript', 'HTML', 'CSS'],
    desc: 'An interactive JavaScript project for managing student grades. Features include adding, editing, deleting and searching students by name or student number, assigning letter grades, pass/fail status, alphabetical sorting and sample data.',
    github: 'https://github.com/josephinaiyambo/Code-Blossom-Student-Grade-Manager'
  },
  {
    name: 'Portfolio Website',
    tags: ['HTML', 'CSS', 'JavaScript'],
    desc: 'A clean, responsive personal portfolio showcasing skills, projects and contact info.',
    github: 'https://github.com/josephinaiyambo/Portfolio-Assignment'
  }
];

const sg = document.getElementById('skillsGrid');

skills.forEach(s => {
  sg.innerHTML += `
    <div class="col-sm-6 col-lg-3">
      <div class="skill-card">
        <div class="skill-category">${s.category}</div>
        <ul class="skill-list">
          ${s.items.map(item => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </div>`;
});

const pg = document.getElementById('projectsGrid');

projects.forEach(p => {
  const ghBtn = p.github
    ? `<a href="${p.github}" target="_blank" class="btn-gh mt-3 d-inline-block">
         <i class="fa-brands fa-github me-1"></i>GitHub
       </a>`
    : '';

  const badge = p.upcoming
    ? `<span class="upcoming-badge">Upcoming</span>`
    : '';

  pg.innerHTML += `
    <div class="col-sm-6 col-lg-3">
      <div class="project-card">
        <div class="card-banner">${p.name} ${badge}</div>
        <div class="card-body">
          <div class="d-flex flex-wrap gap-1 mb-2">
            ${p.tags.map(t => `<span class="badge-tag">${t}</span>`).join('')}
          </div>
          <p class="card-desc">${p.desc}</p>
          ${ghBtn}
        </div>
      </div>
    </div>`;
});

const form = document.getElementById('contactForm');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  let ok = true;

  const get = id => document.getElementById(id);

  function setErr(inputId, msg) {
    const el = get(inputId);
    el.classList.add('is-invalid');
    const fb = el.nextElementSibling;
    if (fb) fb.textContent = msg;
    ok = false;
  }

  function clrErr(inputId) {
    const el = get(inputId);
    el.classList.remove('is-invalid');
    const fb = el.nextElementSibling;
    if (fb) fb.textContent = '';
  }

  clrErr('f-name');
  clrErr('f-email');
  clrErr('f-msg');

  if (!get('f-name').value.trim())
    setErr('f-name', 'Name is required.');

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get('f-email').value.trim()))
    setErr('f-email', 'Enter a valid email.');

  if (get('f-msg').value.trim().length < 10)
    setErr('f-msg', 'Message too short (min 10 chars).');

  if (ok) form.submit();
});

document.getElementById('yr').textContent = new Date().getFullYear();