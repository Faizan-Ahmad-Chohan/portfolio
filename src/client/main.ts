import '@fontsource-variable/dm-sans'
import '@fontsource-variable/fraunces'
import './style.css'
import { profile, projects, skills } from './content'

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"]/g,
    (char) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char] ?? char,
  )
const external = (href: string) =>
  href.startsWith('mailto:') ? '' : ' target="_blank" rel="noreferrer noopener"'

const links = [
  `<a href="mailto:${escapeHtml(profile.email)}">Email</a>`,
  ...profile.links.map(
    (link) =>
      `<a href="${escapeHtml(link.href)}"${external(link.href)}>${escapeHtml(link.label)}</a>`,
  ),
].join('')

const projectRows = projects
  .map(
    (project) => `
          <li class="project">
            <span class="project-year">${escapeHtml(project.year)}</span>
            <div class="project-head">
              <h3 class="project-title"><a href="${escapeHtml(project.href)}"${external(project.href)}>${escapeHtml(project.title)}</a></h3>
              <p class="project-summary">${escapeHtml(project.summary)}</p>
            </div>
            <div class="project-body">
              <p>${escapeHtml(project.detail)}</p>
              <ul class="project-tags">${project.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join('')}</ul>
              <a class="project-link" href="${escapeHtml(project.href)}"${external(project.href)}>${escapeHtml(project.linkLabel)}</a>
            </div>
          </li>`,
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

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="shell">
    <header class="site-header">
      <a class="identity" href="#top">
        <span class="identity-name">${escapeHtml(profile.name)}</span>
        <span class="identity-role">${escapeHtml(profile.role)}</span>
      </a>
      <nav class="contact-nav" aria-label="Contact and profiles">${links}</nav>
    </header>
  </div>

  <main id="top">
    <section class="hero" aria-label="Introduction">
      <div class="shell">
        <div class="intro">
          <h1 class="statement">${escapeHtml(profile.statement)}</h1>
          <figure class="portrait">
            <img src="${escapeHtml(import.meta.env.BASE_URL + profile.photo)}" alt="${escapeHtml(profile.photoAlt)}" decoding="async" />
          </figure>
          <p class="intro-meta">
            <span>${escapeHtml(profile.location)}</span>
            <span>${escapeHtml(profile.availability)}</span>
          </p>
          <p class="intro-body">${escapeHtml(profile.intro)}</p>
        </div>
      </div>
    </section>

    <div class="shell">
      <section class="work" aria-labelledby="work-heading">
        <div class="section-head">
          <h2 id="work-heading">Selected work</h2>
          <p>${escapeHtml(profile.workNote)}</p>
        </div>
        <ul class="projects">${projectRows}
        </ul>
      </section>

      <section class="skills" aria-labelledby="skills-heading">
        <div class="section-head">
          <h2 id="skills-heading">Toolkit</h2>
          <p>${escapeHtml(profile.skillNote)}</p>
        </div>
        <div class="skill-grid">${skillGroups}
        </div>
      </section>
    </div>

    <section class="contact" aria-labelledby="contact-heading">
      <div class="shell">
        <h2 id="contact-heading" class="contact-lead">${escapeHtml(profile.contactLead)}</h2>
        <a class="contact-email" href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>
        <p class="contact-note">${escapeHtml(profile.contactNote)}</p>
      </div>
    </section>
  </main>

  <div class="shell">
    <footer class="site-footer">
      <p>© ${new Date().getFullYear()} ${escapeHtml(profile.name)}</p>
      <p>TypeScript, Vite, hand-written CSS</p>
    </footer>
  </div>
`
