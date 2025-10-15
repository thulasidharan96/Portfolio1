import './style.css'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { animate as anime } from 'animejs'

gsap.registerPlugin(ScrollTrigger)

// Theme toggle with localStorage persistence
const themeToggleButton = document.getElementById('themeToggle')
if (themeToggleButton) {
  themeToggleButton.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark')
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {}
  })
}

// Typewriter effect using Anime.js
const typewriterEl = document.getElementById('typewriter')
if (typewriterEl) {
  const phrases = [
    'Full Stack Developer · AI Engineer · Cybersecurity Specialist',
    'Building scalable web apps and secure systems',
    'Crafting intelligent, elegant user experiences',
  ]
  let index = 0
  function typePhrase() {
    const text = phrases[index]
    typewriterEl.textContent = ''
  anime(typewriterEl, {
    keyframes: [
      { textContent: text, duration: 1.4, ease: 'in-out-quad' },
    ],
    on: {
      complete: () => {
        setTimeout(() => {
          index = (index + 1) % phrases.length
          typePhrase()
        }, 1.2)
      }
    }
  })
  }
  typePhrase()
}

// Subtle animated background using canvas + Anime.js timeline
const canvas = document.getElementById('bg-canvas')
if (canvas) {
  const ctx = canvas.getContext('2d')
  const dpr = Math.max(1, window.devicePixelRatio || 1)
  function resize() {
    canvas.width = Math.floor(window.innerWidth * dpr)
    canvas.height = Math.floor(window.innerHeight * dpr)
  }
  window.addEventListener('resize', resize)
  resize()

  const lines = Array.from({ length: 36 }).map((_, i) => ({
    angle: (i / 36) * Math.PI * 2,
    radius: 40 + Math.random() * 160,
  }))

  anime(lines, {
    radius: l => l.radius + 40,
    direction: 'alternate',
    ease: 'in-out-sine',
    duration: 4,
    loop: true,
    on: {
      update: () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      ctx.translate(canvas.width / 2, canvas.height / 2)
      ctx.scale(dpr, dpr)
      ctx.globalAlpha = 0.6
      lines.forEach((l, idx) => {
        const x = Math.cos(l.angle) * l.radius
        const y = Math.sin(l.angle) * l.radius
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(x, y)
        ctx.strokeStyle = idx % 2 ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.15)'
        ctx.lineWidth = 1
        ctx.stroke()
      })
      ctx.restore()
      }
    }
  })
}

// Entry animation for hero
gsap.from('main section > div', {
  opacity: 0,
  y: 20,
  scale: 0.98,
  duration: 0.8,
  ease: 'power2.out',
})
