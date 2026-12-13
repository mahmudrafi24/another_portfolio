import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowDownRight, Download, Github, Linkedin } from 'lucide-react'

const titles = ['Flutter Developer', 'Mobile App Developer', 'Dart Developer']
const name = 'Modacher\nMahmud Rafi'

function Headline() {
  const title = useRef<HTMLSpanElement>(null)
  const heading = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const role = title.current!
    const label = heading.current!
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number

    function start() {
      window.clearTimeout(timer)
      label.textContent = name
      role.textContent = titles[0]
      if (motion.matches) return
      let length = 0
      let index = 0
      let deleting = false
      label.textContent = role.textContent = ''
      function type() {
        if (length < name.length) {
          label.textContent = name.slice(0, ++length)
          timer = window.setTimeout(type, 75)
          return
        }
        const phrase = titles[index]
        const count = (role.textContent?.length ?? 0) + (deleting ? -1 : 1)
        role.textContent = phrase.slice(0, count)
        if (count === phrase.length) {
          deleting = true
          timer = window.setTimeout(type, 2400)
        } else {
          if (!count) {
            deleting = false
            index = (index + 1) % titles.length
          }
          timer = window.setTimeout(type, deleting ? 35 : 85)
        }
      }
      timer = window.setTimeout(type, 200)
    }
    start()
    motion.addEventListener('change', start)
    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', start)
    }
  }, [])

  return <>
    <p><span className="sr-only">Flutter Developer</span>
      <span className="typed" aria-hidden="true" ref={title}>{titles[0]}</span>
    </p>
    <h1 aria-label="Md. Modacher Mahmud Rafi">
      <span aria-hidden="true" className="name-template">Modacher<br/>Mahmud Rafi</span>
      <span aria-hidden="true" className="name-copy" ref={heading}>{name}</span>
    </h1>
  </>
}

export default function Hero() {
  return <section id="home" className="poster">
    <div className="portrait" aria-hidden="true" />
    <div className="billing">
      <Headline />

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
