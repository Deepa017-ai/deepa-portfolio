// Theme toggle (remembered per browser)
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
try { if (localStorage.getItem('theme') === 'dark') root.setAttribute('data-theme', 'dark'); } catch (e) {}
const syncIcon = () => { toggle.textContent = root.getAttribute('data-theme') === 'dark' ? '☀' : '☾'; };
syncIcon();
toggle.addEventListener('click', () => {
  const dark = root.getAttribute('data-theme') === 'dark';
  if (dark) root.removeAttribute('data-theme'); else root.setAttribute('data-theme', 'dark');
  try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch (e) {}
  syncIcon();
});

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Active nav link on scroll
const links = [...navLinks.querySelectorAll('a')];
const targets = links.map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
targets.forEach(t => t && spy.observe(t));

// Animate skill bars when visible
const skills = document.getElementById('skills');
new IntersectionObserver((entries, obs) => {
  entries.forEach(e => { if (e.isIntersecting) { skills.classList.add('reveal'); obs.disconnect(); } });
}, { threshold: 0.25 }).observe(skills);

// Contact form: opens the visitor's mail app with the message pre-filled
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const subject = encodeURIComponent('Portfolio enquiry from ' + f.get('name'));
  const body = encodeURIComponent(f.get('message') + '\n\n— ' + f.get('name') + ' (' + f.get('email') + ')');
  window.location.href = 'mailto:deepa6380balamurugan@gmail.com?subject=' + subject + '&body=' + body;
});
