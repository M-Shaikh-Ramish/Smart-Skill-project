// app.js

// 1. Create Advanced Background Animations (Bubbles + Blobs)
function createBackgroundFx() {
  const container = document.getElementById('background-fx');
  if (!container) return;
  container.innerHTML = ''; // Clear prior

  // Add Blobs for morphing color effect
  const blobColors = ['blob-1', 'blob-2', 'blob-3'];
  blobColors.forEach(cls => {
    const blob = document.createElement('div');
    blob.className = `blob ${cls}`;
    container.appendChild(blob);
  });

  // Add Bubbles
  const colors = ['#ff3366', '#00e676', '#00d4ff', '#ffcc00'];
  for (let i = 0; i < 40; i++) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';

    // Properties tailored for vibrant pops
    const size = Math.random() * 80 + 20;
    const left = Math.random() * 100;
    const delay = Math.random() * 15;
    const duration = Math.random() * 10 + 15;
    const color = colors[Math.floor(Math.random() * colors.length)];

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${left}vw`;
    bubble.style.animationDelay = `${delay}s`;
    bubble.style.animationDuration = `${duration}s`;
    bubble.style.background = `radial-gradient(circle at 30% 30%, ${color}, transparent)`;

    container.appendChild(bubble);
  }
}

// 2. State Management with Fake Data Fallbacks
const fakeUser = {
  name: "Ahmad Raza",
  email: "ahmad.raza@example.com",
  title: "Senior Full-Stack Architect",
  about: "I am a passionate and innovative software engineer with over 8 years of experience building scalable web applications. My expertise lies in designing microservices architectures and creating beautifully animated, high-performance user interfaces. I thrive on solving complex problems and transforming ideas into stunning digital realities."
};
const fakeSkills = [
  "JavaScript ES6+", "React.js & Next.js", "Node.js Architecture",
  "UI/UX Animation (Framer Motion)", "MongoDB & PostgreSQL",
  "AWS & Docker", "Python Data Analysis"
];

// Provide fake data if nothing exists locally, ensuring the site looks huge and populated
let curUser = JSON.parse(localStorage.getItem('smartSkillsUser')) || fakeUser;
let skills = JSON.parse(localStorage.getItem('smartSkillsList')) || fakeSkills;

// Update local storage so we immediately use the fake data if we didn't have any
if (!localStorage.getItem('smartSkillsUser')) {
  localStorage.setItem('smartSkillsUser', JSON.stringify(curUser));
  localStorage.setItem('smartSkillsList', JSON.stringify(skills));
}

// 3. Initialize specific logic for the current page
function initPageScripts() {
  // Navigation Links Active State Helper
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.classList.remove('active');
    const pathName = location.pathname.split('/').pop() || 'index.html';
    if (link.getAttribute('href') === pathName) {
      link.classList.add('active');
    }
  });

  // Auth UI Toggle
  const welcomeNameElement = document.getElementById('welcomeName');

  if (welcomeNameElement && curUser) {
    welcomeNameElement.textContent = curUser.name.split(' ')[0]; // Show first name
  }

  // --- Login Page Logic ---
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    // pre-fill with existing so they see it
    if (curUser) {
      document.getElementById('name').value = curUser.name;
      document.getElementById('email').value = curUser.email;
      document.getElementById('title').value = curUser.title;
      document.getElementById('about').value = curUser.about;
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const title = document.getElementById('title').value || 'Professional';
      const about = document.getElementById('about').value || '';

      curUser = { name, email, title, about };
      localStorage.setItem('smartSkillsUser', JSON.stringify(curUser));

      navigateWithTransition('skills.html');
    });
  }

  // --- Skills Page Logic ---
  const skillInput = document.getElementById('skillInput');
  const addSkillBtn = document.getElementById('addSkillBtn');
  const skillList = document.getElementById('skillContainer');

  if (skillInput && addSkillBtn && skillList) {
    renderSkills(skillList);

    addSkillBtn.addEventListener('click', () => {
      if (skillInput.value.trim() !== '') {
        skills.push(skillInput.value.trim());
        localStorage.setItem('smartSkillsList', JSON.stringify(skills));
        skillInput.value = '';
        renderSkills(skillList);
      }
    });

    skillInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') addSkillBtn.click();
    });
  }

  // --- CV Page Logic ---
  const cvContent = document.getElementById('cvContent');
  if (cvContent && curUser) {
    cvContent.innerHTML = `
        <div class="cv-header">
          <h1>${curUser.name}</h1>
          <p>${curUser.email} | ${curUser.title}</p>
        </div>
        <div>
          <h3>Professional Summary</h3>
          <p>${curUser.about}</p>
          
          <h3>Core Competencies</h3>
          <ul style="column-count: 2; column-gap: 3rem;">
            ${skills.map(s => `<li>${s}</li>`).join('')}
          </ul>

          <!-- Extra Fake Data to make CV look bigger -->
          <h3>Professional Experience</h3>
          <div style="margin-bottom: 1.5rem;">
            <div style="display:flex; justify-content:space-between; margin-bottom: 0.5rem;">
                <strong>Lead Developer @ Tech Innovators Inc.</strong>
                <span style="color:#666">2020 - Present</span>
            </div>
            <ul>
                <li>Architected scalable microservices handling over 2M requests/day.</li>
                <li>Led a team of 10 engineers, ensuring quality through rigorous code reviews.</li>
                <li>Optimized front-end rendering performance, reducing load times by 45%.</li>
            </ul>
          </div>
          <div style="margin-bottom: 1.5rem;">
            <div style="display:flex; justify-content:space-between; margin-bottom: 0.5rem;">
                <strong>UI/UX Engineer @ Creative Solutions</strong>
                <span style="color:#666">2017 - 2020</span>
            </div>
            <ul>
                <li>Designed and implemented beautiful, highly-interactive web applications.</li>
                <li>Created custom animation libraries for brand identity.</li>
            </ul>
          </div>

          <h3>Education</h3>
          <div style="display:flex; justify-content:space-between;">
            <strong>M.S. in Computer Science - State University</strong>
            <span style="color:#666">2015 - 2017</span>
          </div>
        </div>
      `;
  }

  // --- Portfolio Page Logic ---
  const portfolioContent = document.getElementById('portfolioContent');
  if (portfolioContent && curUser) {
    portfolioContent.innerHTML = `
        <div class="portfolio-header">
          <h1>${curUser.name}</h1>
          <h2>${curUser.title}</h2>
        </div>
        <div class="portfolio-content">
          <h3>👤 About My Journey</h3>
          <p style="font-size: 1.3rem; line-height: 1.8; color: var(--text-secondary); margin-bottom: 2rem;">${curUser.about}</p>
          
          <h3>🛠️ My Toolkit</h3>
          <div class="portfolio-skills">
            ${skills.map(s => `<div class="portfolio-skill-tag">${s}</div>`).join('')}
          </div>

          <!-- Fake Experience Timeline to bulk up the page -->
          <h3 style="margin-top: 5rem;">🚀 Professional Experience</h3>
          <div class="timeline">
            <div class="timeline-item">
                <span class="timeline-date">2020 - 2024 (Present)</span>
                <div class="timeline-title">Lead Architect</div>
                <p>Heading the core platform architecture with highly interactive View Transitions, state management, and enterprise-grade scalability.</p>
            </div>
            <div class="timeline-item">
                <span class="timeline-date">2017 - 2020</span>
                <div class="timeline-title">Senior Front-End Developer</div>
                <p>Specialized in deep DOM manipulation, WebGL integrations, and building comprehensive design systems for Fortune 500 clients.</p>
            </div>
            <div class="timeline-item">
                <span class="timeline-date">2015 - 2017</span>
                <div class="timeline-title">Creative Technologist</div>
                <p>Bridging the gap between UI/UX design and backend engineering, creating award-winning interactive websites.</p>
            </div>
          </div>
        </div>
      `;
  }
}

// Helper to render skills tags
function renderSkills(container) {
  container.innerHTML = '';
  skills.forEach((skill, index) => {
    const el = document.createElement('div');
    el.className = 'skill-tag';
    el.innerHTML = `
      <span>${skill}</span>
      <i class="remove-skill" data-index="${index}">&times;</i>
    `;
    container.appendChild(el);
  });

  container.querySelectorAll('.remove-skill').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = e.target.getAttribute('data-index');
      skills.splice(idx, 1);
      localStorage.setItem('smartSkillsList', JSON.stringify(skills));
      renderSkills(container);
    });
  });
}

// Note: Removed the logout button logic because we want the site to always feel populated with data for the demo.
window.logout = function () {
  localStorage.removeItem('smartSkillsUser');
  localStorage.removeItem('smartSkillsList');
  curUser = fakeUser;
  skills = fakeSkills;
  navigateWithTransition('index.html');
};

// 4. Client-side Routing with View Transitions for the "Morph PowerPoint" effect
async function navigateWithTransition(url) {
  const response = await fetch(url);
  const htmlText = await response.text();
  const parser = new DOMParser();
  const newDocument = parser.parseFromString(htmlText, 'text/html');

  if (!document.startViewTransition) {
    document.querySelector('main').innerHTML = newDocument.querySelector('main').innerHTML;
    document.title = newDocument.title;
    history.pushState({}, '', url);
    initPageScripts();
    window.scrollTo(0, 0);
    return;
  }

  document.startViewTransition(() => {
    document.querySelector('main').innerHTML = newDocument.querySelector('main').innerHTML;
    document.title = newDocument.title;
    history.pushState({}, '', url);
    initPageScripts();
    window.scrollTo(0, 0);
  });
}

document.addEventListener('click', e => {
  const a = e.target.closest('a');
  // Avoid trapping links that are exactly the same path without hash, or external
  if (a && a.href && a.hostname === location.hostname && !a.hash && a.target !== '_blank') {
    e.preventDefault();
    // Don't transition if we are already on this page exactly
    if (a.href !== location.href) {
      navigateWithTransition(a.href);
    }
  }
});

window.addEventListener('popstate', async () => {
  if (!document.startViewTransition) {
    location.reload();
    return;
  }

  const response = await fetch(location.href);
  const htmlText = await response.text();
  const parser = new DOMParser();
  const newDocument = parser.parseFromString(htmlText, 'text/html');

  document.startViewTransition(() => {
    document.querySelector('main').innerHTML = newDocument.querySelector('main').innerHTML;
    document.title = newDocument.title;
    initPageScripts();
  });
});

// Boot
document.addEventListener('DOMContentLoaded', () => {
  createBackgroundFx();
  initPageScripts();
});
