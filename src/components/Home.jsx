import portrait from "../assets/sathish-original.png";
import resume from "../assets/resume.pdf";
import { FiArrowDownRight, FiDownload } from "react-icons/fi";
import { Socials } from "./Footer";
import { skills } from "../assets/details";


const stack = [skills[1].items[2], skills[0].items[0], skills[1].items[4], skills[0].items[1], ...skills[2].items, ...skills[3].items, ...skills[1].items.slice(0,2)];

export default function Home() {
  return <section className="wrap hero">
    <div className="hero-copy">
      <p className="availability">Available for work</p>
      <h1 className="w-full max-w-5xl">Sathishkumar<span>.</span><em>Web Developer</em></h1>
      <p className="intro">I build responsive web applications with React, JavaScript, and PHP, from the interface to the database.</p>
      <div className="actions">
        <a className="button dark" href="#projects">View projects <FiArrowDownRight /></a>
        <a className="button" href={resume} download="Sathishkumar-Resume.pdf">Resume <FiDownload /></a>
      </div>
      <Socials />
    </div>
    <figure className="portrait">
      <div className="disc" />
      <div className="crop"><img src={portrait} alt="Sathishkumar" fetchPriority="high" /></div>
      <svg className="rays" viewBox="0 0 80 78" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" aria-hidden="true">
        <path d="M8 36 Q13 19 19 6 M29 49 Q46 30 60 22 M42 69 L74 62" />
      </svg>
      <figcaption>That’s me!
        <svg viewBox="0 0 125 70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 63 C65 65 90 25 63 25 C44 25 64 72 118 6 M99 10 L120 4 L117 24"/>
        </svg>
      </figcaption>
    </figure>
  </section>;
}

export function Marquee() {
  return <div className="ticker" aria-hidden="true">
      {[0,1].map(copy => <div key={copy}>{stack.map(item => <span key={item.name}>{item.icon}{item.name}</span>)}</div>)}
    </div>;
}
