import gsap from 'gsap'

// Theme toggle with persistence
export function initThemeToggle() {
  const button = document.getElementById('themeToggle')
  if (!button) return
  button.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark')
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light') } catch {}
  })
}

// Navbar shrink on scroll
export function initNavbarShrink() {
  const nav = document.querySelector('header nav')
  if (!nav) return
  function apply() {
    const shrink = window.scrollY > 8
    nav.classList.toggle('h-14', shrink)
    nav.classList.toggle('h-16', !shrink)
  }
  window.addEventListener('scroll', apply, { passive: true })
  apply()
}

export function initHeaderReveal() {
  const header = document.querySelector('header')
  if (!header) return
  gsap.from(header, { opacity: 0, y: -12, duration: 0.5, ease: 'power2.out' })
}

initThemeToggle()
initNavbarShrink()
initHeaderReveal()
