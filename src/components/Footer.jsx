import { FaGithub, FaLinkedin, FaArrowUp } from "react-icons/fa";

import logo from "../assets/myLogo.png";

function Footer () {
    return (
        <div className="border-t border-[#23435F] bg-[#08151D] mt-20">
            <div className="w-[90%] lg:w-[80%] mx-auto py-12">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
                    <div className="flex items-center gap-4">
                        <img src={logo} alt="logo" className="w-14 h-14 rounded-xl" />
                        <div>
                            <h2 className="text-2xl font-bold">Sathishkumar</h2>
                            <p className="text-gray-400">Web Developer</p>
                        </div>
                    </div>
                    <ul className="flex flex-wrap justify-center gap-6 text-gray-400">
                        <li><a href="#home" className="hover:text-[#5DA9FF] transition">Home</a></li>
                        <li><a href="#about" className="hover:text-[#5DA9FF] transition">About</a></li>
                        <li><a href="#skills" className="hover:text-[#5DA9FF] transition">Skills</a></li>
                        <li><a href="#experience" className="hover:text-[#5DA9FF] transition">Experience</a></li>
                        <li><a href="#projects" className="hover:text-[#5DA9FF] transition">Projects</a></li>
                        <li><a href="#contact" className="hover:text-[#5DA9FF] transition">Contact</a></li>
                    </ul>
                    <div className="flex items-center gap-4">
                        <a href="https://github.com/sathish6387" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[#23435F] flex justify-center items-center hover:border-[#5DA9FF] hover:text-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.35)] transition-all">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/sathishkumar-g-sk6380" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[#23435F] flex justify-center items-center hover:border-[#5DA9FF] hover:text-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.35)] transition-all">
                            <FaLinkedin />
                        </a>
                        <a href="#top" className="w-12 h-12 rounded-full bg-[#105584] flex justify-center items-center hover:bg-[#1A73B8] hover:-translate-y-1 transition-all">
                            <FaArrowUp />
                        </a>
                    </div>
                </div>
                <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#5DA9FF] to-transparent my-8" />
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} Sathishkumar. All Rights Reserved.</p>
                    <p>Designed & Developed with ❤️ using React & Tailwind CSS</p>
                </div>
            </div>
        </div>
    );
};

export default Footer;