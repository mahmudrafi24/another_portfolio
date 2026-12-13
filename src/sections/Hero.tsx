import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowDownRight, Download, Github, Linkedin } from 'lucide-react'

const phrases = ['Flutter apps.', 'Android apps.', 'iOS apps.']

function Headline() {
  const text = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = text.current
    if (!node) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number
    let index = 0
    let deleting = false

    function tick() {
      if (!node) return
      const phrase = phrases[index]
      const length = (node.textContent?.length ?? 0) + (deleting ? -1 : 1)
      node.textContent = phrase.slice(0, length)
      if (length === phrase.length) {
        deleting = true
        timer = window.setTimeout(tick, 2000)
      } else {
        if (length === 0) {
          index = (index + 1) % phrases.length
          deleting = false
        }
        timer = window.setTimeout(tick, deleting ? 35 : 100)
      }
    }

    const start = () => {
      window.clearTimeout(timer)
      index = 0
      deleting = false
      node.textContent = motion.matches ? phrases[0] : ''
      if (!motion.matches) timer = window.setTimeout(tick, 500)
    }
    start()
    motion.addEventListener('change', start)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', start)
    }
  }, [])

  return <p>
    <span className="sr-only">Flutter developer building Android and iOS apps.</span>
    <span aria-hidden="true">I build <span className="typed" ref={text}>{phrases[0]}</span></span>
  </p>
}

export default function Hero() {
  return <section id="home" className="poster">
    <div className="portrait" aria-hidden="true" />
    <div className="billing">
      <Headline />
      <h1 aria-label="Md. Modacher Mahmud Rafi">Modacher<br/>Mahmud Rafi</h1>
      <div className="actions">
        <a href="#projects">View work <ArrowDownRight size={19}/></a>
        <a href="/resume/Modacher_Mahmud_Rafi_Resume.pdf" download>Resume <Download size={16}/></a>
      </div>
    </div>
    <div className="credits">
      <a href="#projects"><ArrowDown size={18}/> Scroll to explore</a>
      <div><a href="https://github.com/mahmudrafi24" aria-label="GitHub"><Github size={21}/></a>
      <a href="https://linkedin.com/in/modacher-mahmud-rafi" aria-label="LinkedIn"><Linkedin size={21}/></a></div>
    </div>
  </section>
}
