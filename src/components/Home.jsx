import React from 'react';
import sathish_img from '../assets/sathish_image.png';
import resume from '../assets/resume.pdf';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';

function Home() {
    return (
        <div id="home" className="w-[90%] lg:w-[80%] mx-auto min-h-screen flex flex-col-reverse lg:flex-row items-center justify-between gap-16 py-5 lg:-mt-10">
            <div className="w-full lg:w-1/2">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#2B5F8D] bg-[#0C1C2B] mb-6">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                    <span className="text-sm text-gray-300">Available for Work</span>
                </div>
                <p className="text-xl text-gray-300">Hello, I'm</p>
                <h1 className="text-4xl md:text-6xl font-bold mt-2 bg-gradient-to-r from-white to-[#5DA9FF] bg-clip-text text-transparent">Sathishkumar</h1>
                <h2 className="text-2xl mt-4 font-semibold text-[#5DA9FF]">Web Developer</h2>
                <p className="mt-8 text-gray-300 leading-8 max-w-xl">
                    I build modern, responsive, and user-friendly web applications using React, JavaScript, and Tailwind CSS. Passionate about creating clean interfaces, writing maintainable code, and delivering seamless digital experiences.
                </p>
                <div className="flex flex-wrap gap-5 mt-10">
                    <a href="#contact" className="px-8 py-3 rounded-xl border border-[#5DA9FF] hover:bg-[#5DA9FF] hover:text-black transition-all duration-300">Contact Me</a>
                    <a href={resume} download="Sathishkumar" className="px-8 py-3 rounded-xl bg-[#105584] hover:bg-[#1b75b8] transition-all duration-300 shadow-[0_0_20px_rgba(93,169,255,.25)]">Resume</a>
                </div>
                <div className="flex gap-5 mt-10">
                    <a href='https://github.com/sathish6387' target='_blank' className="w-12 h-12 rounded-full border border-[#23435F] flex justify-center items-center hover:border-[#5DA9FF] hover:text-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.3)] transition-all">
                        <FaGithub size={22} />
                    </a>
                    <a href='https://www.linkedin.com/in/sathishkumar-g-sk6380' target='_blank' className="w-12 h-12 rounded-full border border-[#23435F] flex justify-center items-center hover:border-[#5DA9FF] hover:text-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.3)] transition-all">
                        <FaLinkedin size={22} />
                    </a>
                    <a href='mailto:sathishkumarsk6387@gmail.com' target='_blank' className="w-12 h-12 rounded-full border border-[#23435F] flex justify-center items-center hover:border-[#5DA9FF] hover:text-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.3)] transition-all">
                        <HiOutlineMail size={22} />
                    </a>
                </div>
            </div>
            <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-[#105584]/20 blur-3xl scale-110"></div>
                <img src={sathish_img} alt="Sathishkumar" className="relative w-[340px] md:w-[420px] rounded-3xl border border-[#23435F] shadow-[0_20px_50px_rgba(0,0,0,.45)] hover:scale-105 transition duration-500" />
            </div>
        </div>
    )
}

export default Home;
