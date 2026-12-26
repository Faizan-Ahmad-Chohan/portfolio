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
          <a class="hero-button" href="data:application/pdf;base64,JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQSA8PAovUyAvVVJJIC9UeXBlIC9BY3Rpb24gL1VSSSAobWFpbHRvOmFzaGZhcWZhaXphbjE4QGdtYWlsLmNvbSkKPj4gL0JvcmRlciBbIDAgMCAwIF0gL1JlY3QgWyAxNTYuODUxIDc2Ny42MzQgMjUxLjk2OTEgNzc2Ljg3NCBdIC9TdWJ0eXBlIC9MaW5rIC9UeXBlIC9Bbm5vdAo+PgplbmRvYmoKNSAwIG9iago8PAovQSA8PAovUyAvVVJJIC9UeXBlIC9BY3Rpb24gL1VSSSAoaHR0cHM6Ly9naXRodWIuY29tL0ZhaXphbi1BaG1hZC1DaG9oYW4pCj4+IC9Cb3JkZXIgWyAwIDAgMCBdIC9SZWN0IFsgMjU4LjI1MjMgNzY3LjYzNCAzNzcuNjQ4NSA3NzYuODc0IF0gL1N1YnR5cGUgL0xpbmsgL1R5cGUgL0Fubm90Cj4+CmVuZG9iago2IDAgb2JqCjw8Ci9BIDw8Ci9TIC9VUkkgL1R5cGUgL0FjdGlvbiAvVVJJIChodHRwczovL2ZhaXphbi1haG1hZC1jaG9oYW4uZ2l0aHViLmlvL3BvcnRmb2xpby8pCj4+IC9Cb3JkZXIgWyAwIDAgMCBdIC9SZWN0IFsgMzgzLjkzMTcgNzY3LjYzNCA1MTkuMTc0NSA3NzYuODc0IF0gL1N1YnR5cGUgL0xpbmsgL1R5cGUgL0Fubm90Cj4+CmVuZG9iago3IDAgb2JqCjw8Ci9Bbm5vdHMgWyA0IDAgUiA1IDAgUiA2IDAgUiBdIC9Db250ZW50cyAxMSAwIFIgL01lZGlhQm94IFsgMCAwIDU5NS4yNzU2IDg0MS44ODk4IF0gL1BhcmVudCAxMCAwIFIgL1Jlc291cmNlcyA8PAovRm9udCAxIDAgUiAvUHJvY1NldCBbIC9QREYgL1RleHQgL0ltYWdlQiAvSW1hZ2VDIC9JbWFnZUkgXQo+PiAvUm90YXRlIDAgCiAgL1RyYW5zIDw8Cgo+PiAvVHlwZSAvUGFnZQo+PgplbmRvYmoKOCAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDEwIDAgUiAvVHlwZSAvQ2F0YWxvZwo+PgplbmRvYmoKOSAwIG9iago8PAovQXV0aG9yIChGYWl6YW4gQWhtYWQpIC9DcmVhdGlvbkRhdGUgKEQ6MjAyNjEyMjYxNTUwMTIrMDAnMDAnKSAvQ3JlYXRvciAoXCh1bnNwZWNpZmllZFwpKSAvS2V5d29yZHMgKCkgL01vZERhdGUgKEQ6MjAyNjEyMjYxNTUwMTIrMDAnMDAnKSAvUHJvZHVjZXIgKFJlcG9ydExhYiBQREYgTGlicmFyeSAtIFwob3BlbnNvdXJjZVwpKSAKICAvU3ViamVjdCAoXCh1bnNwZWNpZmllZFwpKSAvVGl0bGUgKEZhaXphbiBBaG1hZCBcMjA0IFJlc3VtZSkgL1RyYXBwZWQgL0ZhbHNlCj4+CmVuZG9iagoxMCAwIG9iago8PAovQ291bnQgMSAvS2lkcyBbIDcgMCBSIF0gL1R5cGUgL1BhZ2VzCj4+CmVuZG9iagoxMSAwIG9iago8PAovRmlsdGVyIFsgL0FTQ0lJODVEZWNvZGUgL0ZsYXRlRGVjb2RlIF0gL0xlbmd0aCAyODEyCj4+CnN0cmVhbQpHYiE7ZUQwK0lBJmNTQS9aIVhZNkg0aEk6O2cxJGcuW0tFTC1jXzdEVW0kaFJeYSgyYjZrVlReWyZack9IbCFub2FiY2lCTkEiJi4pMmZdU2BUI1FgaGByLldwcCYqRDMhWFtnTERRakhmRkgrQUAhZTFFby1vWF1jaS8wJDJgJi5nbydKXnNKMXVxYC4ubSFgKjQ+VkRyZTRiUSNHLGQmQCtpOEg9ITNnVDpvKXBNSm9ZcDtfI19VLS5sYVx0RFsyQz5cOi90Z28pcStQX29dWkpEZGBBKkhvUUVeb0E9IVUyc0IoaUssVkdCY1wjQykpbSgvJiV0XnE3cEpuUClYZGcmLklVbWVLXW9fKCUkPk4qdS8oPkpBOjohNzxyOERpNjNOZUReTCFFPlNPdW5obFEwPygyPVlabUghV04+MExDVEkySylEa3JscCU7TVVPT2g5X0QzWShHczBrVj47RElFMmdYRSRXTDtLW1ZFJTRvLVJoaF9uXjZFJD4qIyRnWidmI1ghWjZEYUVoTzcyQSVXIThyblwtOCh0YkddWiNBPHRrc010dS5CZWo5NSU8SyVqVFNFQ3E9c0AyRFduc2Zmc0FPZGFNQWZgUUsmL1pybEFLVUdCbC4iJlxnaiQ/PXFsRj1naGE+QjA6S2ExN1YsbWhKPWxqQlteO09HVE1QM18iJ0ZicDxAOWFMMmkkYCZhRmMnJV5rPkVNJEleZFdca2YhXyxiPTZqVT1uLz88MnBqUilQIiIwbmpEYDYuVmtILThIZissT2hqRFtvPm5xZiJgKistL0BBRVxgKD5FNk0pNS87MCtDPzU/PilrZS06IzlVU2IwRDZ1ZWU7cUctKE8tWUpjNUUzNig4Zl90PkBTW1dyX2gyYStyW0lxcWlxLTJzdD11aVdRRUw5PC07SDppLSdoYyckQ05QSm4wQHJJSCJPO2orOzVGTVIiTl84YFg/YTpwPDpdWVkjUjghWDRzPC07PjFLLGlOMlZJSjZdblMyWkZcLltOL1U9Z2NldUFqXVVXN2xzKDZCQnFjNGRaQjElRyZGQzNbRF5RODZNPF0oXEJDNzAna2w2MGFyR1hxMFskOVNAR2s8b1VaZWZdQmUyUC8sKGdmJ1k8NXIoRltrXzJIIyRPLFJkTU1ZZlRedFkmPi5dK11vOTBTbVkjLkQ5ViJAVVo1SXVJNDlCQWE6QS5obD5zPytfNU5iXCdGalJjZiZtLF8haElwJiNnVG4jJEUxTzlxRjQ2L2FJTmJQQCU0TGFqPFlVVl5oISghVmpIRiVVSl8nYDwucHBrRyhVVExWRmdDTUJeOCJLY0QsTnVfWTRmNyk1akhiITArNj1gWF1pRjcrUSlxRU9WLHFWbUtmQFJAPDtlRGE/P042MygkLDtbYzpxOUs6IkIoUEBXNm0kTCYkM1UiamRZWFUxIyhnMitbXVZrQDsrNjEiYT5WQ2VmLz4zQGxeImNFKnRcdUEnVzhUQUk4XEs5IVkkdDNKRS82UDBRNT06YXArWCxcbm0vUFVJKXI4TGVddU9HbnU4R2BjRk8+M0pRWVtoPDEtVGVUJCU+SDRrQ1IoImQ7Ly1PKC9TJGtCMFNdcV8zJT1hL0lqbm1aVV03PnMxSSgoNWRVcFk8JE83Rjo+P2E3Z2djXFIuKFVCOSQwaVYwLEhROD1SL3MpSSJEYSJmXmxmYmdcRTdqJjIuVEUscjRqdWY9VF8/a2p0TkYnXEhaOig0Km4tNj80WyxjM1ZdNF86TTVZZjkyKyhZZklZXyM9VmBhSElgTyI2KF0oRlpla1dlMTVNMC87I3NkNFA5MG4yU0MkSTRHXmdhRzYrMj9TPiVwVi0yNyxQbGNZPiMiWWI5KD1BWjk+RU5dRlJnQEtQSmpGWVtyIm9oOm1ePEp1cltdYHI9XWxYTkEzO2F1J2hpVkAuQiR0KTFLcVxjKSk8SDAiRyRgUThbaStsOi9aW1ZCR0JoaTl0NmsqJUJtJHU+R0EnJzYpSSZzVWRhMSpgKj9OXDJZXDsoYj5jVDAuQzpeWjpVSS8vPzdmKThBKk9lUDg+IjNxXilMcEFibkYmIVIicXAwJzolRy8tVjxOV2JXLmsxVF0pTi1GKEVLcTlfQy81NyElUDlDdGVjJzFqWXRJaiE0JGsjPGdFMy0+ciM3bz03VEQuQidpPEBcbkY/TCwzdFxpPCYidDhCRFhFLVc1T0koMEszdSRXTSktVVFhWz9VKGlHY1tGYTY5MGpXaWs+UTRhTDUzcUpoa0QiMD1iKmVeV0dMIl9ORVFYMzY1OktHbzh0PEswU1I8J21qZ3Q4P0Q9ZW1CaSk3cGgpPm9wc2kpbnI2RlUlNmA7K2ckZiUqKkwoZm9VImBobilfTGUtYTo3J2tVTj5nRi5icjk+UCpmYzFsbD5LaEgvMDNjIXRhI3VTWSVyYVlGLFNGOEhPVDlEO0YoZzlMLSo5LVcjQiYrM0ZaPGonXEw5WD4lYVZbWWIvZDBGVCMocEdjQCtgSzhnMDg+VmF1Ni5LMFBnO2tOMV5xLnFmJUphVmVOInInZW8qclVmPFU9PmlqSVRodCtdNDRVSVJWYio3LzZVZDBgMFFoXmEoSSpXNkNbRWoobERGa2VxbFxqQWlRUj47NSUjWGg/NmRmWTtOJiJFVS47Nkk+OFJmPVQyZTRVND49XSVbMmpMPlIjIUZBOEdmdCVJVURGYCdLTWlVVDtTKlttS3I+MksjRkhJKSloRCsxLjxoZG5GQFBvOCxOPV8mS21RKGRxXiRJOEJAamlzclpfTy85WlAmdXBoS007RWYkQFxuNzRfLjVGRzxlOCI6KyJpRC9TNCJUSjVVRWNmX0xjMERsXDhrSlNASERaJlgpI3JuYm8pblxILjBlajtSZG5nWi9daEtsZVtrWCNCQHBGQj8ybzdoSVBfWFlqNEskJ2RyXTlsYCNfYjwwLnJRZF5jaV0iakErWSFwOD11O0Z1UWZuVmA2UV9BTylaRzZJdT1uYFIwbVNnR0gwIzlCJkJZTStwW0tEMTF0NTdpXlIlTmtNPyhHaUI/WihuOHRgPGdRYnBDXTVmKzBuYXRhWS9tRFEhJlhyYjA+LDhGWSZRSTZnTnNIalNwOSE3PiU2LWQ0W20sZkNXTl9nTVEsL2FNL28nTmlsUWluNidpRz1MI0tyUCUrLCxaYlkhSXIyTjBadSt0JUU+JjpOQHBuKklPKkZGI1d1MmJPQGsqYlRaYlQ9ZDIpU0BoUWZaKWklNXEyOEMkI09OI04/IitVbGpqOF5GVDc9IXNCPGJoamYnQk8laz5UI1ZfY0AjK2o6UjpIY0NtX3MkUGY6VFNrMlYrKTdwSktZUW0rK2BZP15zY1JsYHQ/R0BtXllXLU0xXFIqKGAkamkmdWRJN3VDbExXVHBdbWRLRyg9X2ZQTHB1UEojPChnOUxJL3JyRFhta2I+ITAkb09tW0pKXm8tdWlyXHBrL1BBNignNFNERzMnSUZJRCZPNzUqaXVXOjUsMHJCRWxocjsnbidFa0hMZjsocmBySnVmRG9VIU81JTlPSU5uQ2YtbTFjVS5qVGd1Lm9DOkBVRzUtYl1dckUrS11BQGE6SCNiO0hEO1RcWFloSiRpX0tBNEVFbShcQVhNW1pRbiQkOV4tLFFmXzxpaW0iYSgsKCZlPTZlRGxacz5nR2QwKFk6Ml9WSixwbGg2Q2gnYjYkXkgrNW1gOztzKC1NSTkkNzlnUn4+ZW5kc3RyZWFtCmVuZG9iagp4cmVmCjAgMTIKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDYxIDAwMDAwIG4gCjAwMDAwMDAxMDIgMDAwMDAgbiAKMDAwMDAwMDIwOSAwMDAwMCBuIAowMDAwMDAwMzIxIDAwMDAwIG4gCjAwMDAwMDA1MDEgMDAwMDAgbiAKMDAwMDAwMDY4OSAwMDAwMCBuIAowMDAwMDAwODg3IDAwMDAwIG4gCjAwMDAwMDExMjIgMDAwMDAgbiAKMDAwMDAwMTE5MSAwMDAwMCBuIAowMDAwMDAxNDgxIDAwMDAwIG4gCjAwMDAwMDE1NDEgMDAwMDAgbiAKdHJhaWxlcgo8PAovSUQgCls8Y2I2ZGI0ZWJmZjQ2MWY5MTM0NTIxNjQzMTY5ZjJiZjc+PGNiNmRiNGViZmY0NjFmOTEzNDUyMTY0MzE2OWYyYmY3Pl0KJSBSZXBvcnRMYWIgZ2VuZXJhdGVkIFBERiBkb2N1bWVudCAtLSBkaWdlc3QgKG9wZW5zb3VyY2UpCgovSW5mbyA5IDAgUgovUm9vdCA4IDAgUgovU2l6ZSAxMgo+PgpzdGFydHhyZWYKNDQ0NQolJUVPRgo=" target="_blank" rel="noreferrer noopener">View resume <span aria-hidden="true">↓</span></a>
          <a class="hero-button" href="https://github.com/Faizan-Ahmad-Chohan" target="_blank" rel="noreferrer noopener">GitHub <span aria-hidden="true">→</span></a>
        </div>
        <figure class="hero-visual" id="hero-slider">
          <span class="hero-shape hero-shape-lime" aria-hidden="true"></span>
          <span class="hero-shape hero-shape-violet" aria-hidden="true"></span>
          <div class="hero-slides">
            <div class="hero-slide is-active"><img src="${escapeHtml(import.meta.env.BASE_URL + 'faizan-suit.svg')}" alt="Faizan Ahmad in a blue suit" decoding="async" /></div>
            <div class="hero-slide"><img src="${escapeHtml(import.meta.env.BASE_URL + profile.photo)}" alt="${escapeHtml(profile.photoAlt)}" decoding="async" /></div>
            <div class="hero-slide hero-slide-card"><img src="${escapeHtml(import.meta.env.BASE_URL + 'firewatch-console.svg')}" alt="FireWatch Console, AI fire and smoke detection" decoding="async" /><span class="hero-slide-label">AI Fire &amp; Smoke Detection · 0.764 test mAP50</span></div>
            <div class="hero-slide hero-slide-card"><img src="${escapeHtml(import.meta.env.BASE_URL + 'ids-console-overview.svg')}" alt="IDSConsole overview, AI intrusion detection" decoding="async" /><span class="hero-slide-label">AI Intrusion Detection · 0.967 precision</span></div>
          </div>
          <button class="hero-arrow hero-arrow-prev" type="button" aria-label="Previous slide">‹</button>
          <button class="hero-arrow hero-arrow-next" type="button" aria-label="Next slide">›</button>
          <div class="hero-dots" role="tablist" aria-label="Hero slides"></div>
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
;
// Hero slider: photo -> photo -> project cards, auto-advance + arrows + dots + swipe
(() => {
  const root = document.getElementById('hero-slider');
  if (!root) return;
  const slides = Array.from(root.querySelectorAll('.hero-slide'));
  const dotsBox = root.querySelector('.hero-dots');
  let i = 0, timer = 0;
  const dots = slides.map((_, n) => {
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'hero-dot'; d.setAttribute('aria-label', 'Slide ' + (n + 1));
    d.addEventListener('click', () => { go(n); restart(); });
    dotsBox?.appendChild(d); return d;
  });
  const go = (n: number) => {
    i = (n + slides.length) % slides.length;
    slides.forEach((el, k) => el.classList.toggle('is-active', k === i));
    dots.forEach((el, k) => el.classList.toggle('is-active', k === i));
  };
  const restart = () => { window.clearInterval(timer); timer = window.setInterval(() => go(i + 1), 4000); };
  root.querySelector('.hero-arrow-prev')?.addEventListener('click', () => { go(i - 1); restart(); });
  root.querySelector('.hero-arrow-next')?.addEventListener('click', () => { go(i + 1); restart(); });
  let startX = 0;
  root.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); restart(); }
  }, { passive: true });
  go(0); restart();
})();
