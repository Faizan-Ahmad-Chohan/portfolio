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
          <a class="hero-button" href="data:application/pdf;base64,JVBERi0xLjQKJZOMi54gUmVwb3J0TGFiIEdlbmVyYXRlZCBQREYgZG9jdW1lbnQgKG9wZW5zb3VyY2UpCjEgMCBvYmoKPDwKL0YxIDIgMCBSIC9GMiAzIDAgUgo+PgplbmRvYmoKMiAwIG9iago8PAovQmFzZUZvbnQgL0hlbHZldGljYSAvRW5jb2RpbmcgL1dpbkFuc2lFbmNvZGluZyAvTmFtZSAvRjEgL1N1YnR5cGUgL1R5cGUxIC9UeXBlIC9Gb250Cj4+CmVuZG9iagozIDAgb2JqCjw8Ci9CYXNlRm9udCAvSGVsdmV0aWNhLUJvbGQgL0VuY29kaW5nIC9XaW5BbnNpRW5jb2RpbmcgL05hbWUgL0YyIC9TdWJ0eXBlIC9UeXBlMSAvVHlwZSAvRm9udAo+PgplbmRvYmoKNCAwIG9iago8PAovQSA8PAovUyAvVVJJIC9UeXBlIC9BY3Rpb24gL1VSSSAobWFpbHRvOmFzaGZhcWZhaXphbjE4QGdtYWlsLmNvbSkKPj4gL0JvcmRlciBbIDAgMCAwIF0gL1JlY3QgWyAxNjkuNjkwNyA3NjcuNjM0IDI2NC44MDg4IDc3Ni44NzQgXSAvU3VidHlwZSAvTGluayAvVHlwZSAvQW5ub3QKPj4KZW5kb2JqCjUgMCBvYmoKPDwKL0EgPDwKL1MgL1VSSSAvVHlwZSAvQWN0aW9uIC9VUkkgKGh0dHBzOi8vZ2l0aHViLmNvbS9GYWl6YW4tQWhtYWQtQ2hvaGFuKQo+PiAvQm9yZGVyIFsgMCAwIDAgXSAvUmVjdCBbIDI3MS4wOTIgNzY3LjYzNCAzOTAuNDg4MiA3NzYuODc0IF0gL1N1YnR5cGUgL0xpbmsgL1R5cGUgL0Fubm90Cj4+CmVuZG9iago2IDAgb2JqCjw8Ci9BIDw8Ci9TIC9VUkkgL1R5cGUgL0FjdGlvbiAvVVJJIChodHRwczovL2ZhaXphbmFobWFkLWNob2hhbi52ZXJjZWwuYXBwLykKPj4gL0JvcmRlciBbIDAgMCAwIF0gL1JlY3QgWyAzOTYuNzcxNCA3NjcuNjM0IDUwNi4zMzQ3IDc3Ni44NzQgXSAvU3VidHlwZSAvTGluayAvVHlwZSAvQW5ub3QKPj4KZW5kb2JqCjcgMCBvYmoKPDwKL0Fubm90cyBbIDQgMCBSIDUgMCBSIDYgMCBSIF0gL0NvbnRlbnRzIDExIDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1LjI3NTYgODQxLjg4OTggXSAvUGFyZW50IDEwIDAgUiAvUmVzb3VyY2VzIDw8Ci9Gb250IDEgMCBSIC9Qcm9jU2V0IFsgL1BERiAvVGV4dCAvSW1hZ2VCIC9JbWFnZUMgL0ltYWdlSSBdCj4+IC9Sb3RhdGUgMCAKICAvVHJhbnMgPDwKCj4+IC9UeXBlIC9QYWdlCj4+CmVuZG9iago4IDAgb2JqCjw8Ci9QYWdlTW9kZSAvVXNlTm9uZSAvUGFnZXMgMTAgMCBSIC9UeXBlIC9DYXRhbG9nCj4+CmVuZG9iago5IDAgb2JqCjw8Ci9BdXRob3IgKEZhaXphbiBBaG1hZCkgL0NyZWF0aW9uRGF0ZSAoRDoyMDI2MTIyNzAyNDkxOCswMCcwMCcpIC9DcmVhdG9yIChcKHVuc3BlY2lmaWVkXCkpIC9LZXl3b3JkcyAoKSAvTW9kRGF0ZSAoRDoyMDI2MTIyNzAyNDkxOCswMCcwMCcpIC9Qcm9kdWNlciAoUmVwb3J0TGFiIFBERiBMaWJyYXJ5IC0gXChvcGVuc291cmNlXCkpIAogIC9TdWJqZWN0IChcKHVuc3BlY2lmaWVkXCkpIC9UaXRsZSAoRmFpemFuIEFobWFkIFwyMDQgUmVzdW1lKSAvVHJhcHBlZCAvRmFsc2UKPj4KZW5kb2JqCjEwIDAgb2JqCjw8Ci9Db3VudCAxIC9LaWRzIFsgNyAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjExIDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDI4MDUKPj4Kc3RyZWFtCkdiITtlRDArSUEmY1NBL1ohWFk2bU5iOExWc1wuWDxAbGcjOjYkJl44TEdPLkpPckROTSdSPEdCTkxjKHBiImdoT3FaIzkpRTFFbSkyZl1TYFQjUWBoYHIuV3BwJipEMyFYXT1KLz4rQWZGQkh1QCFlMUVNXmFUJGNpLzwoMmAmLmdvJ0pec0oxdXFgLi5tIWAqND5WRHJlNGJRI0csZCZAK2k4SD0hMVBpOm8pcE1Kb1lwO18jX1UtLmxhXHREWzJDPlw6L3RnTVpjKT1fb1ksdURkYEEqSG9RRV5NYShWPjFcQytcNiZqYVxrP2I5QlhdRzFXI0pqMSRdO2YjOjxtTCM4U24kTyI2P1pdZFckKUpMOmhzbC1ibSVKRkxZa3RpXDM9ZEUzXE8mc0RGbWwwVSdpY19BbD1gbXJXP2FDKj9ycllxL10tW15JX2ooSXBfO2pBUUklSEhGMDZPQE9lTF9vdFpKYTFVZjs6Ri0/L2o7UCcnMlVXS28jQE9CJCpKb3NGTDlKX1RrQUlJPk0qQmFDLkAiL0JsXjFGYlgmKWU7JV1MTCpBTGsjX3IoSEEsT2owcmc5VGFSMyJjTyhsdCtXV3Q6aXMkIm1hQydJOUdyT0BoSW1FOWI1MXRaZFtjKC50NEYyMyw+WUhkLENiYEc8ZHBENl8qZWE3Jm8hYltuYyJPZUZFSih0O2w/cVJvW0NeZW1uJE9PblJMWkUsLWFpUGQlT1hAbC5uJ1djQG4pQkRfTmouKGYyO3FoUj89IU9HWlFUK1goNXJJSGpNbScqU2Q1KiVQL3RxRG06Nj0mJGtuPTImZWV0NWooJT9nMC4yYmtJSTtUMWBnc2AyQi42YDc0bExITmpuO2Q0X1gvMUFAXGhFTyZqUWAuMlVSWD1aKSlTOVFINXA4aUViUV8rXGFuKWAjLl0hJUFPPy1Yb2Y4Klp1KEA5LjciR2lNS01wY2dyQHVwZkAwQ3IwVi50Ri4rZVcpSWErRF40QkYwU1pzIkxQQio4MjxHKzpcP1RuRiRGUl0wLishInVlTEZAN09mUVAjanFWYkk0KE9nK2VFSGdcOGJcNkwrZ2coVj0ha2NqOSZkWVIpcVhlU2RSM1Q1PjFuZk0zRTVwOTVNanRPaWBecG1ZYEhac0MtXFlNbjxWaSYwM1s1JkxKJ1NDVlVAWiw6VG0iYnQrJDxSUFNtPls4KmhQIkc3c0xLY0hxYm0jY2Ivcks0WDImRyNLRGkzUzIqQ2gwLzFgSlJfamsxKUpjK2JIbTlCTk9VKT1lRWdSMTQjN2MsSzkrVENFLC5GdGVkcyREcFshMFFOMFdmK1RDPzFxJjwvTTUpZFhBV20/SklzQW9nTUgxUFA9YkNyOV1gOmtfN1hnP3ElcU4scFpIbSdlYSIhOmNWZEsiVD8rU2dmcS89clhROF9OXV5rOS5tIjBhUl5oOkkwWjg4ZmMjdFhOPlBBUlhrQiJqbT1nOlgkIUM5PC47XzRpTmUzcWBxN2lFaicvWDlqQC0nXSlISmhUYkI6JzZYa09UUjZsOU5YcW4kL2Vpbk4kXkMkVyxiOHVvYi1qM2BncnFLM0dtNUdrR2tqL19Rci09ZCduRSZsP08zODBwRCdsLGE1VSQwKERmMUEsN11WKT04OnI6aUtDTHFFNFwpZURHOS47O2pfbD5qa2ctY1FaUjxGVlk2bjVuYyg/NmJvMz4xZGE2MmQnXzcvPVxgIlJaT1lqTXA0OE1sOjFZNVk1UllaND1RLSNLXyg/R1ouKUhoJlwpX05UbmJzLilwSmIvPmh0LzU3SDZeIlQqdDk5aDMzQCtRSkh1IWlrNGVQUyJCKFs3NF5LUjY9Q20jWThuU2FcTTdzXzhHLjM7Xkk0SC5mPTNscjRKRkRwK09STEtzbzk+TjpZcz88PUsyVE4iKFJmckVgXVUiUl1VOXAhO0dSais7T1ZcSGsyUl41R19TXTg1MT4vbUhJTUAlJGI3IjBxQC10LSJBTihsOWhFUjpqX0tNKztSVDJfWEh1OT4sNT1SPFJjKV5HS2VvVDRAOlQhKzRRTy0lMCVgOVAiYk0iKk1gdCMmXW1aJnNJYFMmPjQ1bDQ1Ty46OSViZ29KXDEuanJVa0tTRC5xZ0M7SVV0IkVMbiw3U3JjaSMyLms4czMpRDowbDNdJmREJ0heXVtGRmdnNjFpZiRGTVFEUSQtSmgzNmpmTz40ZkUwNm9aaVdQdGlNOl0vZT8jTUUmaj1LJ2AkNnFiJ2w4JU9rRzJebDtSYy9KOWpVbExUTWteNU1VNC89ZEZicjJyLF5ASVNvKjtuazRbP2lbVEo4N3QyNDs3Yl9PcColZzhoITVjbi0pcGxkMnBgZmYkUWdVIWZuVE9HQFZxWSo/QGwkS1tTKmEmSk10LHVZLztlNUNEPmReS2pgTHJvVjlpIz1aNUYhYSd1Rlcpc0BQK1hlUVJxcDZaQ1IvUEYzNWw+OlBITCooUTcsdURSTG91NWFmKiJaTkoiWEplcE5eITowRCZXa2ZGWi0vTyZtZSg/Sj9AOVNrNixoTWsrKy5lLkpDO29hPTQkX1ImOkJXYGdgaWdsODcrWW0/YyVpazEoMmdFaDlqIytAakQrTGlgP0I4RWEqOHJZJGldQFdBVUtvWHQ9RkkhPHJJdVNTblVmUFhfJlI7OCtjUDtYVUAmcmxUTkw1K19nLjJJPlUwcVM+bmZsdDxfTz0oKUN1bjpZKS4kIUBfbm5yWCdYMGtkSVdCUzQpUGBSITN0c1lnaGlaaHBcb3IvJSVvQnMlbkdbJ3E1X1VHNDcyIktAZSt1UlIjSShjKylvLTJjTGhNQW8+PkJkZE4kTnNcb0xEN25qQGAjSGZsN0dsVE9oQXAsT1ErajtYUVhkWSczb0BuLCJHcWZRUSg0LCR1P0haIjloJlRtJ2NLUSM9XUJeYGtcOyEwSmE8aSFNcClhKjFWaTlVKjdYPF9zSls2TFFLMjpILCVSPzloZiI1OmBBUEhpayFZczp0QTc7bWxTOVgvQV1uaHJ1WGoxTEQjVFAvVDAmcD4rXWRnXT9FPCIzWEIuV21KIUlDSEIjVWhLZmQicFFgbmBILzIlM0cuIk4ldW0wKmdFVG0yZldAPDVqTFh1XzJxS2ImPDlvdUAzUileOkEzdTxMLnVgYzFFOGhwbkJScV5ILHNhN2k3TkRNbCcwLy4xXkAlTThycWc0ZUk1JE87OSpXMzVCNk5hOF1LKyQmXU0xdSZXY1VRJlgnJ11ZbTEuV09ATWEuSmQiUlpqSV01IWBaIVxtL2xgVillO25QOTY8WDRpTCZXNkoyNl1MIj8uX2FoJ1BGKT4rRnRKTVhwTVNvSi5AYTgtPkJKaTtJU2xKP0VTTU9TXW10O0UmZ0gpJ2lBJEFCa0gzUSVyR100dFc4RilSX0ZKRmpOPy9FQT9iIjJjRkRHbUJgXltRIkJgayFpbiteN2c/O0lSMVFMTk5bVGk3PUw9QFdAJkdgSS1wYyY0XlVKP0pYSSo1K19jKzxqUF0uaVxYWj1oYmgxWVA8bzYzXVVbKFteVD4+SVspIUtoQ1FbNWo4JFNHNFIscjZhUFphK2ozIVJAMT0+TydrOCgqTV4rRVVBMWFQJ2hDV0pRPFYjMXVZN1VAOyouVjZUMU1nN0c5RGIvLTA1ZGRTKE9jMSksb0FdRFJAVGQwR1EsLEAqXTxiPlVRZzBsYWcxZUMwcnJSMG1EYyR+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDEyCjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTAyIDAwMDAwIG4gCjAwMDAwMDAyMDkgMDAwMDAgbiAKMDAwMDAwMDMyMSAwMDAwMCBuIAowMDAwMDAwNTAyIDAwMDAwIG4gCjAwMDAwMDA2ODkgMDAwMDAgbiAKMDAwMDAwMDg3NyAwMDAwMCBuIAowMDAwMDAxMTEyIDAwMDAwIG4gCjAwMDAwMDExODEgMDAwMDAgbiAKMDAwMDAwMTQ3MSAwMDAwMCBuIAowMDAwMDAxNTMxIDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPGE2MmQyMTNjZDc2NTIzN2NlMzJiOThjNzY3ZjE0YzhjPjxhNjJkMjEzY2Q3NjUyMzdjZTMyYjk4Yzc2N2YxNGM4Yz5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gOSAwIFIKL1Jvb3QgOCAwIFIKL1NpemUgMTIKPj4Kc3RhcnR4cmVmCjQ0MjgKJSVFT0YK" target="_blank" rel="noreferrer noopener">View resume <span aria-hidden="true">↓</span></a>
          <a class="hero-button" href="https://github.com/Faizan-Ahmad-Chohan" target="_blank" rel="noreferrer noopener">GitHub <span aria-hidden="true">→</span></a>
        </div>
        <figure class="hero-visual" id="hero-slider">
          
          
          <div class="hero-slides">
            <div class="hero-slide is-active"><img src="${escapeHtml(import.meta.env.BASE_URL + profile.photo)}" alt="${escapeHtml(profile.photoAlt)}" decoding="async" /></div>
            <div class="hero-slide hero-slide-card"><img src="${escapeHtml(import.meta.env.BASE_URL + 'firewatch-console.svg')}" alt="FireWatch Console, AI fire and smoke detection" decoding="async" /><span class="hero-slide-label">AI Fire &amp; Smoke Detection · 0.764 test mAP50</span></div>
            <div class="hero-slide hero-slide-card"><img src="${escapeHtml(import.meta.env.BASE_URL + 'ids-console-overview.svg')}" alt="IDSConsole overview, AI intrusion detection" decoding="async" /><span class="hero-slide-label">AI Intrusion Detection · 0.967 precision</span></div>
          </div>
          <div class="hero-dots" role="tablist" aria-label="Hero slides"></div>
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
  const restart = () => { window.clearInterval(timer); };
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
