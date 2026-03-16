// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });

  // Close menu when a link is clicked (smooth scroll will happen)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Optional: subtle header background on scroll
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// Skills search/filter + count
const skillSearch = document.getElementById('skillSearch');
const skillCount = document.getElementById('skillCount');
const skillsSection = document.getElementById('skills');

function updateSkillCount() {
  if (!skillCount) return;
  if (!skillsSection) return;
  const visible = Array.from(skillsSection.querySelectorAll('.skill-chips .chip')).filter(chip => {
    const el = chip;
    return el.offsetParent !== null; // visible (not display:none)
  });
  skillCount.textContent = String(visible.length);
}

function applySkillFilter(query) {
  if (!skillsSection) return;
  const q = (query || '').trim().toLowerCase();
  const categories = skillsSection.querySelectorAll('.skill-category');

  categories.forEach(cat => {
    const chips = Array.from(cat.querySelectorAll('.chip'));
    let anyVisible = false;
    chips.forEach(chip => {
      const match = chip.textContent.toLowerCase().includes(q);
      chip.style.display = match ? 'inline-flex' : 'none';
      if (match) anyVisible = true;
    });
    cat.style.display = anyVisible ? 'block' : 'none';
  });

  updateSkillCount();
}

if (skillSearch) {
  // initial count
  updateSkillCount();

  skillSearch.addEventListener('input', (e) => {
    applySkillFilter(e.target.value);
  });
}
