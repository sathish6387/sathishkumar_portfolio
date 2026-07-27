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
            <div className='w-full flex justify-between items-center p-6 shadow-[0_0_5px_black] rounded-b-2xl' id='top'>
                <div className='flex items-center gap-3 ml-3 cursor-pointer'>
                    <img className='w-10 rounded-lg' src={myLogo} alt="" />
                    <p className='text-lg font-semibold'>Sathishkumar</p>
                </div>
                <div className='hidden lg:block'>
                    <ul className='flex gap-8 justify-around items-center'>
                        <a href="#home" className='cursor-pointer flex items-center gap-2'><IoHomeSharp />Home</a>
                        <a href="#about" className='cursor-pointer flex items-center gap-2'><PiUserCircleFill />About</a>
                        <a href="#skills" className='cursor-pointer flex items-center gap-2'><SiHyperskill />Skills</a>
                        <a href="#experience" className='cursor-pointer flex items-center gap-2'><FaBriefcase />Experience</a>
                        <a href="#projects" className='cursor-pointer flex items-center gap-2'><AiFillProject />Projects</a>
                        <a href="#contact" className='cursor-pointer flex items-center gap-2'><FaPhoneAlt />Contact</a>
                    </ul>
                </div>
                {/* Mobile View */}
                <button className="lg:hidden text-3xl relative" onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <IoClose /> : <IoMenu />}
                </button>
            </div>
            <div className={`lg:hidden overflow-hidden transition-all shadow-[0_8px_12px_-4px_black] duration-300 ${menuOpen ? "max-h-96" : "max-h-0"}`}>
                <ul className='flex flex-col gap-4 p-4'>
                    <a href='#home' className='cursor-pointer flex items-center gap-2 p-2'><IoHomeSharp />Home</a>
                    <a href='#about' className='cursor-pointer flex items-center gap-2 p-2'><PiUserCircleFill />About</a>
                    <a href='#skills' className='cursor-pointer flex items-center gap-2 p-2'><SiHyperskill />Skills</a>
                    <a href='#experience' className='cursor-pointer flex items-center gap-2 p-2'><FaBriefcase />Experience</a>
                    <a href='#projects' className='cursor-pointer flex items-center gap-2 p-2'><AiFillProject />Projects</a>
                    <a href='#contact' className='cursor-pointer flex items-center gap-2 p-2'><FaPhoneAlt />Contact</a>
                </ul>
            </div>
        </>
    )
}

export default Navbar