document.documentElement.classList.add('js')

// Mobile menu
const menu = document.querySelector('.menu')
const nav = document.querySelector('#nav')
function expand(open) {
  if (!menu || !nav) return
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
  menu.firstChild.textContent = open ? 'Close ' : 'Menu '
}
if (menu && nav) {
  menu.hidden = false
  menu.addEventListener('click', () => expand(!nav.classList.contains('open')))
  nav.addEventListener('click', () => expand(false))
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      expand(false)
      menu.focus()
    }
  })
}

// Header elevation & reading progress bar
const header = document.querySelector('.site-header')
const progressBar = document.querySelector('.scroll-progress span')
function updateScrollUI() {
  const y = window.scrollY || 0
  if (header) header.classList.toggle('scrolled', y > 12)
  if (progressBar) {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
    progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`
  }
}
window.addEventListener('scroll', updateScrollUI, { passive: true })
updateScrollUI()

// Active navigation tracking
const navLinks = [...document.querySelectorAll('#nav a[href^="#"]')]
if (navLinks.length && 'IntersectionObserver' in window) {
  const linkById = new Map(navLinks.map(a => [a.getAttribute('href').slice(1), a]))
  const navObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      for (const a of navLinks) a.classList.remove('is-active')
      const active = linkById.get(entry.target.id)
      if (active) active.classList.add('is-active')
    }
  }, { rootMargin: '-28% 0px -60% 0px' })
  for (const id of linkById.keys()) {
    const section = document.getElementById(id)
    if (section) navObserver.observe(section)
  }
}

// Interactive Hero newspaper cover concept toggle
const kitchen = document.querySelector('.kitchen')
const heroSim = document.querySelector('.hero-sim')
if (kitchen && heroSim) {
  const locatorText = kitchen.querySelector('.locator-text')
  const simLabel = heroSim.querySelector('span')
  heroSim.hidden = false
  heroSim.addEventListener('click', () => {
    const covered = kitchen.dataset.covered !== 'true'
    kitchen.dataset.covered = String(covered)
    heroSim.setAttribute('aria-pressed', String(covered))
    if (simLabel) simLabel.textContent = covered ? 'Lift paper' : 'Cover with paper'
    if (locatorText) locatorText.textContent = covered ? 'Still here · Anchor' : 'Glasses'
  })
}

// Our product: event switcher + side-by-side / drag-compare toggle
const choices = document.querySelector('.choices')
if (choices) {
  const buttons = [...choices.querySelectorAll('button')]
  function choose(button) {
    for (const b of buttons) {
      const selected = b === button
      b.setAttribute('aria-pressed', String(selected))
      const panel = document.getElementById(b.getAttribute('aria-controls'))
      if (panel) panel.hidden = !selected
    }
  }
  for (const b of buttons) b.addEventListener('click', () => choose(b))
  choose(buttons[0])
  choices.hidden = false
}

const viewModes = document.querySelector('.view-modes')
if (viewModes) {
  const modeButtons = [...viewModes.querySelectorAll('button')]
  const events = [...document.querySelectorAll('.event')]
  viewModes.hidden = false
  for (const btn of modeButtons) {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.view
      for (const b of modeButtons) b.setAttribute('aria-pressed', String(b === btn))
      for (const ev of events) ev.dataset.mode = mode
    })
  }
}

// Before/after curtain scrubber sync
for (const range of document.querySelectorAll('.scrub-range')) {
  const scrubber = range.closest('.scrubber')
  const sync = () => {
    if (scrubber) scrubber.style.setProperty('--split', `${range.value}%`)
  }
  range.addEventListener('input', sync)
  sync()
}

// Technology: interactive cue cards linked to 4-step pipeline
const cueCards = [...document.querySelectorAll('.cue-card')]
const cueStatus = document.getElementById('cue-status')
const pipelineSteps = [...document.querySelectorAll('.pipeline li')]
const cueData = {
  covered: {
    steps: ['3', '4'],
    html: '<strong>Covered:</strong> Pixels changed both on and around the old spot, so CAAM holds the existing zone anchor.'
  },
  empty: {
    steps: ['2', '3', '4'],
    html: '<strong>Empty spot:</strong> A nearby reach followed by bare tabletop signals the item moved or left the table.'
  },
  missed: {
    steps: ['1', '3'],
    html: '<strong>Missed detection:</strong> Almost nothing changed at the old spot, so CAAM treats the missing box as a brief detector blip.'
  }
}
if (cueCards.length && cueStatus) {
  for (const card of cueCards) {
    card.addEventListener('click', () => {
      const key = card.dataset.cue
      const info = cueData[key]
      if (!info) return
      for (const c of cueCards) c.setAttribute('aria-pressed', String(c === card))
      cueStatus.innerHTML = info.html
      for (const step of pipelineSteps) {
        step.classList.toggle('step-active', info.steps.includes(step.dataset.step))
      }
    })
  }
}

// Tabletop results: interactive six-zone explorer
const zoneExplorer = document.querySelector('.zone-explorer')
const zoneInfo = document.getElementById('zone-info')
const zoneCopy = {
  A: '<strong>Zone A · Front left:</strong> Starting zone for the Step 28 take-away test shown above.',
  B: '<strong>Zone B · Front right:</strong> Front-right tabletop search zone for items closest to the camera.',
  C: '<strong>Zone C · Middle left:</strong> Where the cardboard box covered the tracked mouse in Steps 6–7.',
  D: '<strong>Zone D · Middle right:</strong> Mid-table shared zone where bottles and mice frequently sit nearby.',
  E: '<strong>Zone E · Back left:</strong> Far-left zone near the top of the camera’s field of view.',
  F: '<strong>Zone F · Back right:</strong> Far-right search zone along the back edge of the table.'
}
if (zoneExplorer && zoneInfo) {
  zoneExplorer.hidden = false
  const zoneButtons = [...zoneExplorer.querySelectorAll('button')]
  for (const btn of zoneButtons) {
    btn.addEventListener('click', () => {
      const z = btn.dataset.zone
      for (const b of zoneButtons) b.setAttribute('aria-pressed', String(b === btn))
      if (zoneCopy[z]) zoneInfo.innerHTML = zoneCopy[z]
    })
  }
}

// Privacy anchor auto-open
const privacy = document.getElementById('privacy')
if (privacy) {
  const revealPrivacy = () => { privacy.open = true }
  if (location.hash === '#privacy') revealPrivacy()
  const privacyLink = document.querySelector('a[href="#privacy"]')
  if (privacyLink) privacyLink.addEventListener('click', revealPrivacy)
  window.addEventListener('hashchange', () => {
    if (location.hash === '#privacy') revealPrivacy()
  })
}

// Copy email address with graceful fallback
const copy = document.querySelector('.copy')
if (copy) {
  copy.hidden = false
  copy.addEventListener('click', async () => {
    const address = copy.previousElementSibling
    const status = copy.parentElement.nextElementSibling
    try {
      await navigator.clipboard.writeText(address.textContent)
      status.textContent = 'Email address copied.'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(address)
      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
      status.textContent = 'Address selected. Use your device’s Copy command.'
    }
  })
}

// Gentle scroll reveals (respecting prefers-reduced-motion)
const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
if (!reducedMotion && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll('.score-card,.reset-card,.tables-card,.member-card,.price,.early,.vision,.contact-card')
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)
      }
    }
  }, { threshold: 0.08 })
  for (const el of targets) {
    el.classList.add('reveal')
    revealObserver.observe(el)
  }
}
