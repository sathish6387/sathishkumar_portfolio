import React, { useState } from 'react'
import { IoMenu, IoClose } from "react-icons/io5";
import { IoHomeSharp } from "react-icons/io5";
import { PiUserCircleFill } from "react-icons/pi";
import { SiHyperskill } from "react-icons/si";
import { FaBriefcase, FaPhoneAlt } from "react-icons/fa";
import { AiFillProject } from "react-icons/ai";
import { IoMdContact } from "react-icons/io";
import myLogo from "../assets/myLogo.png"

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <>
            <div className='w-full flex justify-between items-center p-6 bg-[#FFFFFF] border-b border-[#D6DEE8] shadow-[0_1px_0_rgba(23,32,51,0.04)] rounded-b-2xl' id='top'>
                <div className='flex items-center gap-3 ml-3 cursor-pointer'>
                    <img className='w-10 rounded-lg' src={myLogo} alt="" />
                    <p className='text-lg font-semibold text-[#172033]'>Sathishkumar</p>
                </div>
                <div className='hidden lg:block'>
                    <ul className='flex gap-8 justify-around items-center text-[#5B6575]'>
                        <a href="#home" className='cursor-pointer flex items-center gap-2 hover:text-[#2F6F9F] transition-colors'><IoHomeSharp />Home</a>
                        <a href="#about" className='cursor-pointer flex items-center gap-2 hover:text-[#2F6F9F] transition-colors'><PiUserCircleFill />About</a>
                        <a href="#skills" className='cursor-pointer flex items-center gap-2 hover:text-[#2F6F9F] transition-colors'><SiHyperskill />Skills</a>
                        <a href="#experience" className='cursor-pointer flex items-center gap-2 hover:text-[#2F6F9F] transition-colors'><FaBriefcase />Experience</a>
                        <a href="#projects" className='cursor-pointer flex items-center gap-2 hover:text-[#2F6F9F] transition-colors'><AiFillProject />Projects</a>
                        <a href="#contact" className='cursor-pointer flex items-center gap-2 hover:text-[#2F6F9F] transition-colors'><FaPhoneAlt />Contact</a>
                    </ul>
                </div>
                {/* Mobile View */}
                <button className="lg:hidden text-3xl relative text-[#172033]" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <IoClose /> : <IoMenu />}
                </button>
            </div>
            <div className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-96" : "max-h-0"}`}>
                <ul className='flex flex-col gap-4 p-4 bg-[#FFFFFF] border-b border-[#D6DEE8] shadow-[0_8px_20px_rgba(23,32,51,0.06)]'>
                    <a href='#home' className='cursor-pointer flex items-center gap-2 p-2 text-[#5B6575] hover:text-[#2F6F9F]'><IoHomeSharp />Home</a>
                    <a href='#about' className='cursor-pointer flex items-center gap-2 p-2 text-[#5B6575] hover:text-[#2F6F9F]'><PiUserCircleFill />About</a>
                    <a href='#skills' className='cursor-pointer flex items-center gap-2 p-2 text-[#5B6575] hover:text-[#2F6F9F]'><SiHyperskill />Skills</a>
                    <a href='#experience' className='cursor-pointer flex items-center gap-2 p-2 text-[#5B6575] hover:text-[#2F6F9F]'><FaBriefcase />Experience</a>
                    <a href='#projects' className='cursor-pointer flex items-center gap-2 p-2 text-[#5B6575] hover:text-[#2F6F9F]'><AiFillProject />Projects</a>
                    <a href='#contact' className='cursor-pointer flex items-center gap-2 p-2 text-[#5B6575] hover:text-[#2F6F9F]'><FaPhoneAlt />Contact</a>
                </ul>
            </div>
        </>
    )
}

export default Navbar