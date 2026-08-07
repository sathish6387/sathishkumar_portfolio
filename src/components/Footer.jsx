import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";
import logo from "../assets/myLogo.png";

function Footer() {
    return (
        <ScrollReveal as="div" direction="up" duration={650} className="border-t border-[#D6DEE8] bg-[#FFFFFF] mt-20">
            <div className="w-[90%] lg:w-[80%] mx-auto py-12">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
                    <div className="flex items-center gap-4">
                        <img src={logo} alt="logo" className="w-14 h-14 rounded-xl" />
                        <div>
                            <h2 className="text-2xl font-bold text-[#172033]">Sathishkumar</h2>
                            <p className="text-[#5B6575]">Web Developer</p>
                        </div>
                    </div>
                    <ul className="flex flex-wrap justify-center gap-6 text-[#5B6575]">
                        <li><a href="#home" className="hover:text-[#2F6F9F] transition">Home</a></li>
                        <li><a href="#about" className="hover:text-[#2F6F9F] transition">About</a></li>
                        <li><a href="#skills" className="hover:text-[#2F6F9F] transition">Skills</a></li>
                        <li><a href="#experience" className="hover:text-[#2F6F9F] transition">Experience</a></li>
                        <li><a href="#projects" className="hover:text-[#2F6F9F] transition">Projects</a></li>
                        <li><a href="#contact" className="hover:text-[#2F6F9F] transition">Contact</a></li>
                    </ul>
                    <div className="flex items-center gap-4">
                        <a href="https://github.com/sathish6387" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[#D6DEE8] bg-[#FFFFFF] text-[#5B6575] flex justify-center items-center hover:border-[#2F6F9F] hover:text-[#2F6F9F] hover:shadow-[0_8px_20px_rgba(23,32,51,0.08)] transition-all">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/sathishkumar-g-sk6380" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[#D6DEE8] bg-[#FFFFFF] text-[#5B6575] flex justify-center items-center hover:border-[#2F6F9F] hover:text-[#2F6F9F] hover:shadow-[0_8px_20px_rgba(23,32,51,0.08)] transition-all">
                            <FaLinkedin />
                        </a>
                        <a href="#top" className="w-12 h-12 rounded-full bg-[#2F6F9F] text-white flex justify-center items-center hover:bg-[#245A82] hover:-translate-y-1 transition-all">
                            <FaArrowUp />
                        </a>
                    </div>
                </div>
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D6DEE8] to-transparent my-8" />
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#5B6575]">
                    <p>© {new Date().getFullYear()} Sathishkumar. All Rights Reserved.</p>
                    <p>Designed & Developed with ❤️ using React & Tailwind CSS</p>
                </div>
            </div>
        </ScrollReveal>
    );
};

export default Footer;