import './style.css'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Theme toggle
const themeToggleButton = document.getElementById('themeToggle')
if (themeToggleButton) {
  themeToggleButton.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark')
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light') } catch {}
  })
}

// Scroll reveal for cards
const cards = document.querySelectorAll('#roles .card')
cards.forEach((card, i) => {
  gsap.from(card, {
    opacity: 0,
    y: 24,
    rotateX: -8,
    duration: 0.7,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: card,
      start: 'top 85%',
    },
    delay: i * 0.08,
  })
})
