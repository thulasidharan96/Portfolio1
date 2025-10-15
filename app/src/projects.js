import './style.css'
import { animate as anime, stagger as animeStagger } from 'animejs'

const themeToggleButton = document.getElementById('themeToggle')
if (themeToggleButton) {
  themeToggleButton.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark')
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light') } catch {}
  })
}

const projectData = {
  fullstack: [
    { title: 'DevConnect', description: 'A MERN-based developer social network.', tech: ['React', 'MongoDB', 'Express', 'Node.js'], live: '#', repo: '#' },
    { title: 'Ecommerce Admin', description: 'Custom dashboard with charts and order management.', tech: ['React', 'Tailwind', 'Firebase'], live: '#', repo: '#' },
  ],
  aiml: [
    { title: 'Image Classifier', description: 'CNN-based image classification with PyTorch.', tech: ['Python', 'PyTorch', 'Flask'], live: '#', repo: '#' },
    { title: 'ChatGPT App', description: 'Built with OpenAI API and LangChain.', tech: ['Python', 'LangChain', 'Streamlit'], live: '#', repo: '#' },
  ],
  cyber: [
    { title: 'CTF Writeups', description: 'Writeups of challenges solved in HTB/TryHackMe.', tech: ['Markdown', 'Kali Linux'], live: '#', repo: '#' },
    { title: 'Network Scanner', description: 'Custom Nmap wrapper with reporting.', tech: ['Python', 'Socket', 'Scapy'], live: '#', repo: '#' },
  ],
}

function createCard(p) {
  const el = document.createElement('article')
  el.className = 'card p-6 relative overflow-hidden'
  el.innerHTML = `
    <div class="pointer-events-none absolute inset-0 opacity-0 glare"></div>
    <h3 class="font-semibold">${p.title}</h3>
    <p class="mt-2 opacity-80">${p.description}</p>
    <div class="mt-3 flex flex-wrap gap-2 text-xs opacity-70">${p.tech.map(t => `<span class='border rounded px-2 py-1 border-black/15 dark:border-white/15'>${t}</span>`).join('')}</div>
    <div class="mt-4 flex gap-3">
      <a class="btn-secondary" href="${p.live}">Live</a>
      <a class="btn-secondary" href="${p.repo}">Repo</a>
    </div>
  `
  // Hover glare
  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect()
    const glare = el.querySelector('.glare')
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    glare.style.opacity = 0.4
    glare.style.background = `radial-gradient(300px circle at ${x}px ${y}px, rgba(255,255,255,0.6), transparent 40%)`
  })
  el.addEventListener('mouseleave', () => {
    const glare = el.querySelector('.glare')
    glare.style.opacity = 0
  })
  return el
}

function mount() {
  const full = document.getElementById('fullstack-grid')
  const aiml = document.getElementById('aiml-grid')
  const cyber = document.getElementById('cyber-grid')
  projectData.fullstack.forEach(p => full.appendChild(createCard(p)))
  projectData.aiml.forEach(p => aiml.appendChild(createCard(p)))
  projectData.cyber.forEach(p => cyber.appendChild(createCard(p)))

  // Stagger reveal
  const cards = document.querySelectorAll('#project-categories .card')
  anime(cards, {
    opacity: [0, 1],
    translateY: [12, 0],
    delay: animeStagger(0.08),
    duration: 0.5,
    ease: 'out-quad',
  })
}

mount()
