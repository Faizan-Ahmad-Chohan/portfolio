import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/dm-sans'
import './style.css'
import { profile, projects, skills, capabilities, services, notes } from './content'

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>\"]/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '\"': '&quot;' })[char] ?? char,
  )
const external = (href: string) =>
  href.startsWith('mailto:') ? '' : ' target="_blank" rel="noreferrer noopener"'

const iconSvg = (key: string) => {
  const common = 'width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
  const icons: Record<string, string> = {
    ai: `<svg ${common}><path d="M12 2l2.4 7.2H22l-6.2 4.5 2.4 7.3-6.2-4.5-6.2 4.5 2.4-7.3L2 9.2h7.6z"/></svg>`,
    code: `<svg ${common}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    layout: `<svg ${common}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    practice: `<svg ${common}><path d="M3 12h4l3-9 4 18 3-9h4"/></svg>`,
  }
  return icons[key] ?? ''
}

const navLinks = ['Home', 'About', 'Work']
  .map((label) => `<a href="#${label.toLowerCase()}">${label}</a>`)
  .join('')

const links = [
  `<a class="nav-icon" href="https://github.com/Faizan-Ahmad-Chohan" target="_blank" rel="noreferrer noopener" aria-label="GitHub">GitHub</a>`,
  `<a class="contact-pill" href="#contact">Contact <span aria-hidden="true">→</span></a>`,
].join('')

const projectCards = projects
  .map(
    (project) => `
      <article class="project-card${project.image ? ' project-card-featured' : ''}">
        ${project.image ? `<figure class="project-image"><img src="${escapeHtml(import.meta.env.BASE_URL + project.image)}" alt="${escapeHtml(project.imageAlt ?? '')}" loading="eager" decoding="async" /></figure>` : ''}
        <div class="project-card-top">
          <span class="project-year">${escapeHtml(project.year)}</span>
          <ul class="project-tags">${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}</ul>
        </div>
        <h3 class="project-title"><a href="${escapeHtml(project.href)}"${external(project.href)}>${escapeHtml(project.title)}</a></h3>
        <p class="project-summary">${escapeHtml(project.summary)}</p>
        <p class="project-detail">${escapeHtml(project.detail)}</p>
        <a class="pill-link" href="${escapeHtml(project.href)}"${external(project.href)}>${escapeHtml(project.linkLabel)} <span aria-hidden="true">→</span></a>
      </article>`,
  )
  .join('')

const capabilityCards = capabilities
  .map(
    (cap) => `
      <div class="cap-card${cap.visual ? ' cap-visual' : ''}">
        ${cap.visual
          ? `<figure class="cap-figure"><img src="${escapeHtml(import.meta.env.BASE_URL + profile.photo)}" alt="${escapeHtml(profile.photoAlt)}" loading="lazy" decoding="async" /></figure>`
          : `<span class="cap-icon">${iconSvg(cap.icon)}</span>
        <h3 class="cap-title">${escapeHtml(cap.title)}</h3>
        <p class="cap-desc">${escapeHtml(cap.description)}</p>`}
      </div>`,
  )
  .join('')

const skillGroups = skills
  .map(
    (group) => `
      <div class="skill-group">
        <h3>${escapeHtml(group.label)}</h3>
        <ul>${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </div>`,
  )
  .join('')

const serviceRows = services
  .map(
    (service, i) => `
      <div class="service-row" data-index="${i}">
        <button class="service-trigger" type="button" aria-expanded="false" aria-controls="service-panel-${i}">
          <span class="service-title">${escapeHtml(service.title)}</span>
          <span class="service-icon" aria-hidden="true">+</span>
        </button>
        <div class="service-panel" id="service-panel-${i}" hidden>
          <ul>${service.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
        </div>
      </div>`,
  )
  .join('')

const noteCards = notes
  .map(
    (note) => `
      <article class="note-card">
        <span class="note-date">${escapeHtml(note.date)}</span>
        <h3 class="note-title"><a href="${escapeHtml(note.href)}"${external(note.href)}>${escapeHtml(note.title)}</a></h3>
        <p class="note-summary">${escapeHtml(note.summary)}</p>
      </article>`,
  )
  .join('')

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="site-header" id="home">
    <nav class="nav-left" aria-label="Primary">${navLinks}</nav>
    <a class="brand" href="#top" aria-label="Home">
      <span class="brand-mark" aria-hidden="true">◆</span>
      <span class="brand-name">${escapeHtml(profile.name).toUpperCase()}</span>
    </a>
    <div class="nav-right">${links}</div>
  </header>

  <main id="top">
    <section class="hero" aria-label="Introduction">
      <div class="hero-inner">
        <p class="hero-badge"><span class="hero-badge-dot" aria-hidden="true"></span>${escapeHtml(profile.availability)}</p>
        <h1 class="hero-title">${profile.headline.map((line) => `<span>${escapeHtml(line)}</span>`).join('')}</h1>
        <p class="hero-sub">${escapeHtml(profile.statement)}</p>
        <div class="hero-actions">
          <a class="hero-button hero-button-primary" href="#work">View my projects</a>
          <a class="hero-button" href="https://github.com/Faizan-Ahmad-Chohan" target="_blank" rel="noreferrer noopener">GitHub <span aria-hidden="true">→</span></a>
        </div>
        <figure class="hero-visual">
          <span class="hero-shape hero-shape-lime" aria-hidden="true"></span>
          <span class="hero-shape hero-shape-violet" aria-hidden="true"></span>
          <img src="${escapeHtml(import.meta.env.BASE_URL + profile.photo)}" alt="${escapeHtml(profile.photoAlt)}" decoding="async" />
          <span class="hero-accent" aria-hidden="true"></span>
        </figure>
      </div>
    </section>

    <section class="bio" id="about" aria-labelledby="bio-heading">
      <div class="shell">
        <div class="bio-grid">
          <div class="bio-left">
            <p class="eyebrow">${escapeHtml(profile.bioSub)}</p>
            <h2 id="bio-heading" class="bio-heading">${escapeHtml(profile.bioHeading)}</h2>
          </div>
          <div class="bio-right">
            ${profile.bioParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
            <div class="education">
              <p class="eyebrow">${escapeHtml(profile.educationHeading)}</p>
              <p class="education-line"><strong>${escapeHtml(profile.educationProgram)}</strong> · ${escapeHtml(profile.educationSchool)}</p>
              <p class="education-note">${escapeHtml(profile.educationNote)}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="projects-section" id="work" aria-labelledby="projects-heading">
      <div class="shell">
        <div class="section-head">
          <p class="eyebrow">${escapeHtml(profile.projectsEyebrow)}</p>
          <h2 id="projects-heading">${escapeHtml(profile.projectsHeading)}</h2>
          <p class="section-sub">${escapeHtml(profile.projectsSub)}</p>
        </div>
        <div class="projects-grid">${projectCards}</div>
      </div>
    </section>

    <section class="capabilities" aria-labelledby="cap-heading">
      <div class="shell">
        <div class="section-head center">
          <p class="eyebrow">${escapeHtml(profile.capabilitiesEyebrow)}</p>
          <h2 id="cap-heading">${escapeHtml(profile.capabilitiesHeading)}</h2>
        </div>
        <div class="bento">${capabilityCards}</div>
      </div>
    </section>

    <section class="services" aria-labelledby="services-heading">
      <div class="shell">
        <div class="section-head center">
          <p class="eyebrow">${escapeHtml(profile.servicesEyebrow)}</p>
          <h2 id="services-heading">${escapeHtml(profile.servicesHeading)}</h2>
        </div>
        <div class="services-list">${serviceRows}</div>
        <div class="skill-grid">${skillGroups}</div>
      </div>
    </section>

    <section class="notes" aria-labelledby="notes-heading">
      <div class="shell">
        <div class="section-head center">
          <p class="eyebrow">${escapeHtml(profile.notesEyebrow)}</p>
          <h2 id="notes-heading">${escapeHtml(profile.notesHeading)}</h2>
        </div>
        <div class="notes-grid">${noteCards}</div>
      </div>
    </section>

    <section class="contact" id="contact" aria-labelledby="contact-heading">
      <div class="shell">
        <h2 id="contact-heading" class="contact-lead">${escapeHtml(profile.contactLead)}</h2>
        <a class="contact-email" href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>
        <p class="contact-note">${escapeHtml(profile.contactNote)}</p>
        <div class="contact-links">${profile.links.map((l) => `<a class="pill-link" href="${escapeHtml(l.href)}"${external(l.href)}>${escapeHtml(l.label)} <span aria-hidden="true">→</span></a>`).join('')}</div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="shell footer-inner">
      <p>© ${new Date().getFullYear()} ${escapeHtml(profile.name)}</p>
      <p><span class="footer-links">${profile.links.map((l) => `<a href="${escapeHtml(l.href)}"${external(l.href)}>${escapeHtml(l.label)}</a>`).join(' · ')}</span> · <a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></p>
    </div>
  </footer>
`

// Accordion toggle
const triggers = document.querySelectorAll<HTMLButtonElement>('.service-trigger')
triggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const row = trigger.closest('.service-row')
    const panel = row?.querySelector<HTMLElement>('.service-panel')
    const icon = trigger.querySelector<HTMLElement>('.service-icon')
    if (!panel) return
    const open = trigger.getAttribute('aria-expanded') === 'true'
    trigger.setAttribute('aria-expanded', String(!open))
    panel.hidden = open
    if (icon) icon.textContent = open ? '+' : '−'
  })
})
