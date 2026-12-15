import { FiMail, FiArrowUp } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

export function Socials() {
  return <div className="socials">
    <a href="https://github.com/sathish6387" aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
    <a href="https://www.linkedin.com/in/sathishkumar-g-sk6380" aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
    <a href="mailto:sathishkumarsk6387@gmail.com" aria-label="Email Sathishkumar"><FiMail /></a>
  </div>;
}

export default function Footer() {
  return <footer><small>© {new Date().getFullYear()} Sathishkumar</small><Socials /><a href="#home">Back to top <FiArrowUp /></a></footer>;
}
