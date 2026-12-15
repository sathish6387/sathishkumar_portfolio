import { useState } from "react";
import { experiences } from "../assets/details";
import { FiPlus, FiMinus } from "react-icons/fi";

export default function Experience() {
  const [active, setActive] = useState(0);
  return <section className="wrap chapter" id="experience">
    <h2>Work <em>experience</em></h2>
    <div className="jobs">{experiences.map((job, i) =>
      <article key={job.company} className={active === i ? "expanded" : ""}
        onMouseEnter={() => {
          if (window.matchMedia("(hover:hover) and (min-width:900px)").matches) setActive(i);
        }}>
        <button aria-expanded={active === i} aria-controls={"job"+i} onClick={() => setActive(i)}>
          {job.company}{active === i ? <FiMinus/> : <FiPlus/>}
        </button>
        <div id={"job"+i} hidden={active !== i}>
          <h3>{job.role}</h3><small>{job.duration}</small>
          <p>{job.description}</p><small>{job.tech.join(" · ")}</small>
        </div>
      </article>)}</div>
  </section>;
}
