import './style.css'
import gsap from 'gsap'

const themeToggleButton = document.getElementById('themeToggle')
if (themeToggleButton) {
  themeToggleButton.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark')
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light') } catch {}
  })
}

const form = document.getElementById('contactForm')
const statusEl = document.getElementById('formStatus')

function setStatus(msg, success) {
  statusEl.textContent = msg
  statusEl.className = success ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
  gsap.fromTo(statusEl, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.4 })
}

form?.addEventListener('submit', async (e) => {
  e.preventDefault()
  const data = Object.fromEntries(new FormData(form))
  try {
    // Stub: replace with EmailJS or serverless endpoint
    await new Promise((res) => setTimeout(res, 600))
    setStatus('Message sent successfully! ✅', true)
    form.reset()
  } catch (err) {
    setStatus('Failed to send message. Please try again.', false)
  }
})
