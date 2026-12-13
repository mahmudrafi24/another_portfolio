import { ArrowDown, ArrowDownRight, Download, Github, Linkedin } from 'lucide-react'

export default function Hero() {
  return <section id="home" className="poster">
    <div className="billing">
      <p>Flutter Developer</p>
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
