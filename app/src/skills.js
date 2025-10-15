import './style.css'
import gsap from 'gsap'

const themeToggleButton = document.getElementById('themeToggle')
if (themeToggleButton) {
  themeToggleButton.addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark')
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light') } catch {}
  })
}

const categories = [
  { label: 'Frontend', skills: ['React', 'Next.js', 'TailwindCSS', 'HTML', 'CSS', 'Vite'] },
  { label: 'Backend', skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'GraphQL'] },
  { label: 'AI/ML', skills: ['Python', 'TensorFlow', 'PyTorch', 'Sklearn', 'Transformers'] },
  { label: 'Cybersecurity', skills: ['Kali Linux', 'Nmap', 'Burp Suite', 'Wireshark', 'Metasploit'] },
  { label: 'Tools', skills: ['Docker', 'Git', 'GitHub Actions', 'VSCode', 'Linux'] },
]

function radial(label, percent) {
  const size = 160
  const stroke = 12
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('width', size)
  svg.setAttribute('height', size)
  svg.classList.add('mx-auto')

  const track = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
  track.setAttribute('cx', size / 2)
  track.setAttribute('cy', size / 2)
  track.setAttribute('r', radius)
  track.setAttribute('fill', 'none')
  track.setAttribute('stroke', 'currentColor')
  track.setAttribute('stroke-opacity', '0.15')
  track.setAttribute('stroke-width', stroke)

  const arc = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
  arc.setAttribute('cx', size / 2)
  arc.setAttribute('cy', size / 2)
  arc.setAttribute('r', radius)
  arc.setAttribute('fill', 'none')
  arc.setAttribute('stroke', 'currentColor')
  arc.setAttribute('stroke-width', stroke)
  arc.setAttribute('stroke-dasharray', String(circumference))
  arc.setAttribute('stroke-dashoffset', String(circumference))
  arc.style.transform = 'rotate(-90deg)'
  arc.style.transformOrigin = '50% 50%'

  svg.append(track, arc)

  const wrapper = document.createElement('div')
  wrapper.className = 'card p-6 text-center'
  wrapper.innerHTML = `<h3 class="font-semibold">${label}</h3>`
  wrapper.prepend(svg)

  // Animate arc
  gsap.to(arc, {
    strokeDashoffset: circumference * (1 - percent),
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: wrapper,
      start: 'top 85%',
    },
  })

  return wrapper
}

function mount() {
  const radials = document.getElementById('radials')
  const percents = [0.9, 0.85, 0.8, 0.75, 0.7]
  categories.forEach((c, i) => {
    radials.appendChild(radial(c.label, percents[i % percents.length]))
  })
}

mount()
