// Add this to your portfolio and load it with:  <script src="portfolio-api.js" defer></script>
// 1) Change API_URL to your deployed backend URL (no trailing slash).
const API_URL = 'http://localhost:3000';

// ---------- Projects: load from the database ----------
async function loadProjects() {
  const list = document.getElementById('project-list');
  if (!list) return;               // keep your existing hardcoded cards if this element doesn't exist
  try {
    const res = await fetch(`${API_URL}/api/projects`);
    if (!res.ok) throw new Error();
    const projects = await res.json();
    list.textContent = '';
    projects.forEach(p => {
      const card = document.createElement('article');
      card.className = 'project-card';

      const status = document.createElement('span');
      status.className = 'project-status';
      status.textContent = p.status;

      const title = document.createElement('h3');
      title.textContent = p.title;

      const desc = document.createElement('p');
      desc.textContent = p.description;

      const tools = document.createElement('p');
      tools.className = 'project-tools';
      tools.textContent = p.tools.length ? `Tools: ${p.tools.join(', ')}` : '';

      card.append(status, title, desc, tools);
      if (p.link) {
        const a = document.createElement('a');
        a.href = p.link; a.textContent = 'View project'; a.target = '_blank'; a.rel = 'noopener';
        card.append(a);
      }
      list.append(card);
    });
  } catch {
    // Backend asleep or offline: leave whatever is already in the list
    console.warn('Could not load projects from API');
  }
}

// ---------- Contact form ----------
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status');
  const btn = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Sending...';
    btn.disabled = true;
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      status.textContent = 'Thanks! Your message has been sent.';
      form.reset();
    } catch (err) {
      status.textContent = err.message || 'Could not send. Please try again.';
    } finally {
      btn.disabled = false;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => { loadProjects(); setupContactForm(); });
