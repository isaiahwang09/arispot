const menu = document.querySelector('.menu')
const nav = document.querySelector('#nav')
function expand(open) {
  menu.setAttribute('aria-expanded', String(open))
  nav.classList.toggle('open', open)
  menu.firstChild.textContent = open ? 'Close ' : 'Menu '
}
menu.hidden = false
menu.addEventListener('click', () => expand(!nav.classList.contains('open')))
nav.addEventListener('click', () => expand(false))
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    expand(false)
    menu.focus()
  }
})

const choices = document.querySelector('.choices')
if (choices) {
  const buttons = choices.querySelectorAll('button')
  function choose(button) {
    for (const b of buttons) {
      b.setAttribute('aria-pressed',String(b===button))
      document.getElementById(b.getAttribute('aria-controls')).hidden = b!==button
    }
  }
  for (const b of buttons) b.addEventListener('click', () => choose(b))
  choose(buttons[0])
  choices.hidden = false
}
const copy = document.querySelector('.copy')
const privacy = document.getElementById('privacy')
if (privacy) {
  const revealPrivacy = () => { privacy.open = true }
  if (location.hash === '#privacy') revealPrivacy()
  document.querySelector('a[href="#privacy"]').addEventListener('click', revealPrivacy)
  window.addEventListener('hashchange', () => {
    if (location.hash === '#privacy') revealPrivacy()
  })
}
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
