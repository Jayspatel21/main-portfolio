const data = window.PORTFOLIO_DATA;
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-menu');
const navLinks = [...document.querySelectorAll('.nav-link')];
document.documentElement.classList.add('nav-ready');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const makeTags = (items = []) => items.map((item) => `<span>${escapeHtml(item)}</span>`).join('');

function populatePortfolio() {
    if (!data) return;
    const { personal } = data;
    document.querySelectorAll('[data-personal-summary]').forEach((element) => { element.textContent = personal.summary; });
    document.querySelectorAll('[data-resume-link]').forEach((element) => { element.href = personal.resume; });
    document.querySelectorAll('[data-github-link]').forEach((element) => { element.href = personal.github; });
    document.querySelectorAll('[data-linkedin-link]').forEach((element) => { element.href = personal.linkedin; });
    document.querySelectorAll('[data-email-link]').forEach((element) => { element.href = `mailto:${personal.email}`; element.textContent ||= personal.email; });
    const availability = document.querySelector('[data-availability]');
    if (availability) {
        availability.hidden = !personal.availability.visible;
        availability.querySelector('span:last-child').textContent = personal.availability.text;
    }
    const year = document.getElementById('current-year');
    if (year) year.textContent = String(new Date().getFullYear());
    const experienceYears = document.querySelector('[data-years-experience]');
    if (experienceYears) experienceYears.textContent = personal.yearsExperience;
    const experienceHighlights = document.querySelector('[data-experience-highlights]');
    if (experienceHighlights) experienceHighlights.innerHTML = makeTags(data.personal.experienceHighlights);

    const skills = document.querySelector('[data-skills]');
    if (skills) skills.innerHTML = data.skills.map((group, index) => `<article class="skill-group reveal"><div class="skill-group-heading"><span class="skill-symbol" aria-hidden="true">${escapeHtml(group.icon)}</span><div><p class="mono-label">${String(index + 1).padStart(2, '0')} / TECHNOLOGY</p><h3>${escapeHtml(group.category)}</h3></div></div><div class="skill-list">${makeTags(group.items)}</div></article>`).join('');

    const projects = document.querySelector('[data-projects]');
    if (projects) projects.innerHTML = data.projects.map((project, index) => `<article class="project-card project-card-compact reveal"><div class="project-card-header"><p class="mono-label">${escapeHtml(project.eyebrow)}</p><span class="project-number">${String(index + 1).padStart(2, '0')}</span></div><h3>${escapeHtml(project.title)}</h3><p class="project-description">${escapeHtml(project.description)}</p><details class="project-more"><summary>Technical overview <span aria-hidden="true">+</span></summary><ul>${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></details><div class="skill-list">${makeTags(project.technologies)}</div></article>`).join('');

    document.querySelector('[data-headscale]').textContent = data.security.headscale;
    document.querySelector('[data-vault]').textContent = data.security.vault;
    document.querySelector('[data-security-tech]').innerHTML = makeTags(data.security.technologies);
    document.querySelector('[data-cost-description]').textContent = data.costFlow.description;
    document.querySelector('[data-cost-providers]').innerHTML = data.costFlow.providers.map((provider) => `<span>${escapeHtml(provider)}</span>`).join('');
    document.querySelector('[data-cost-destination]').textContent = data.costFlow.destination;

    const experience = document.querySelector('[data-experience]');
    if (experience) experience.innerHTML = data.experience.map((role, index) => `<article class="timeline-entry reveal"><span class="timeline-marker" aria-hidden="true"></span><div class="timeline-heading"><div><p class="mono-label">${escapeHtml(role.dates)}</p><h3>${escapeHtml(role.role)}</h3><p class="timeline-company">${escapeHtml(role.company)}</p></div><span class="timeline-count">0${index + 1}</span></div><p class="timeline-summary">${escapeHtml(role.summary)}</p><details class="experience-more"><summary>Responsibilities <span aria-hidden="true">+</span></summary><ul>${role.responsibilities.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul></details></article>`).join('');

    const education = data.education;
    document.querySelector('[data-education-degree]').textContent = education.degree;
    document.querySelector('[data-education-specialization]').textContent = education.specialization;
    document.querySelector('[data-education-institution]').textContent = education.institution;
    document.querySelector('[data-education-dates]').textContent = education.dates;
    document.querySelector('[data-education-result]').textContent = education.result;
    const certifications = document.querySelector('[data-certifications]');
    if (certifications) certifications.innerHTML = data.certifications.map((certificate, index) => `<article class="certification-card reveal"><span>${String(index + 1).padStart(2, '0')}</span><h3>${escapeHtml(certificate.name)}</h3><p>${certificate.issuer ? escapeHtml(certificate.issuer) : ''}</p></article>`).join('');
}

function closeMenu() {
    menu?.classList.remove('is-open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Open navigation');
}

menuToggle?.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    menu?.classList.toggle('is-open', !isOpen);
});
navLinks.forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && menu?.classList.contains('is-open')) { closeMenu(); menuToggle?.focus(); } });
document.addEventListener('click', (event) => {
    if (menu?.classList.contains('is-open') && !menu.contains(event.target) && !menuToggle?.contains(event.target)) closeMenu();
});
window.addEventListener('scroll', () => header?.classList.toggle('is-scrolled', window.scrollY > 16), { passive: true });
header?.classList.toggle('is-scrolled', window.scrollY > 16);

function observePage() {
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.reveal').forEach((item) => item.classList.add('is-visible'));
        return;
    }
    const sections = [...document.querySelectorAll('main section[id]')];
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            navLinks.forEach((link) => {
                const active = link.getAttribute('href') === `#${entry.target.id}`;
                link.classList.toggle('active-link', active);
                if (active) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-28% 0px -62% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));

    const revealItems = document.querySelectorAll('.reveal');
    if (reduceMotion) {
        revealItems.forEach((item) => item.classList.add('is-visible'));
        return;
    }
    document.documentElement.classList.add('js-ready');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach((item) => revealObserver.observe(item));
}

populatePortfolio();
observePage();
