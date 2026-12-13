import { ArrowUpRight } from 'lucide-react'

export default function Navigation() {
  return <header className="mast">
    <a className="brand" href="#home" aria-label="Rafi home">MR<span>.</span></a>
    <nav><a href="#projects">Work</a><a href="#about">About</a><a href="#experience">Experience</a></nav>
    <a href="#contact">Get in touch <ArrowUpRight size={17}/></a>
  </header>
}
