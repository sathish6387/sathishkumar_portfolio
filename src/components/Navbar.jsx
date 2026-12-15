import { useState, useEffect } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const links = ["Home", "About", "Skills", "Experience", "Projects"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function close(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return <header id="home">
    <div className="wrap bar">
      <a className="logo" href="#home" aria-label="Sathishkumar home" onClick={() => setOpen(false)}>SK<span>.</span></a>
      <nav id="navigation" className={open ? "open" : ""}>
        {links.map(link => <a key={link} href={"#" + link.toLowerCase()} onClick={() => setOpen(false)}>{link}</a>)}
      </nav>
      <a className="button dark talk" href="#contact" onClick={() => setOpen(false)}>Let’s talk <FiArrowUpRight /></a>
      <button className="menu" aria-label="Toggle navigation" aria-controls="navigation" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FiX/> : <FiMenu/>}</button>
    </div>
  </header>;
}
