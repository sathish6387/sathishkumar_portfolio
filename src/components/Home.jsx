import React from 'react';
import sathish_img from '../assets/sathish_image.png';
import resume from '../assets/resume.pdf';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import ScrollReveal from './ScrollReveal';

function Home() {
    return (
        <div id="home" className="w-[90%] lg:w-[80%] mx-auto min-h-screen flex flex-col-reverse lg:flex-row items-center justify-between gap-16 py-5 lg:-mt-10">
            <ScrollReveal as="div" direction="up" duration={700} className="w-full lg:w-1/2">
                <div className="w-full">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#D6DEE8] bg-[#EEF2F6] mb-6">
                        <span className="w-2 h-2 rounded-full bg-[#2F6F9F] animate-pulse"></span>
                        <span className="text-sm text-[#5B6575]">Available for Work</span>
                    </div>
                    <p className="text-xl text-[#5B6575]">Hello, I'm</p>
                    <h1 className="text-4xl md:text-6xl font-bold mt-2 bg-gradient-to-r from-[#172033] to-[#2F6F9F] bg-clip-text text-transparent">Sathishkumar</h1>
                    <h2 className="text-2xl mt-4 font-semibold text-[#2F6F9F]">Web Developer</h2>
                    <p className="mt-8 text-[#5B6575] leading-8 max-w-xl">
                        I build modern, responsive, and user-friendly web applications using React, JavaScript, and Tailwind CSS. Passionate about creating clean interfaces, writing maintainable code, and delivering seamless digital experiences.
                    </p>
                    <div className="flex flex-wrap gap-5 mt-10">
                        <a href="#contact" className="px-8 py-3 rounded-xl border border-[#D6DEE8] bg-[#FFFFFF] text-[#172033] hover:bg-[#EEF2F6] hover:text-[#2F6F9F] transition-all duration-300">Contact Me</a>
                        <a href={resume} download className="px-8 py-3 rounded-xl bg-[#2F6F9F] text-white hover:bg-[#245A82] transition-all duration-300 shadow-[0_10px_25px_rgba(23,32,51,0.08)]">Resume</a>
                    </div>
                    <div className="flex gap-5 mt-10">
                        <a href='https://github.com/sathish6387' target='_blank' className="w-12 h-12 rounded-full border border-[#D6DEE8] bg-[#FFFFFF] text-[#5B6575] flex justify-center items-center hover:border-[#2F6F9F] hover:text-[#2F6F9F] hover:shadow-[0_8px_20px_rgba(23,32,51,0.08)] transition-all">
                            <FaGithub size={22} />
                        </a>
                        <a href='https://www.linkedin.com/in/sathishkumar-g-sk6380' target='_blank' className="w-12 h-12 rounded-full border border-[#D6DEE8] bg-[#FFFFFF] text-[#5B6575] flex justify-center items-center hover:border-[#2F6F9F] hover:text-[#2F6F9F] hover:shadow-[0_8px_20px_rgba(23,32,51,0.08)] transition-all">
                            <FaLinkedin size={22} />
                        </a>
                        <a href='mailto:sathishkumarsk6387@gmail.com' target='_blank' className="w-12 h-12 rounded-full border border-[#D6DEE8] bg-[#FFFFFF] text-[#5B6575] flex justify-center items-center hover:border-[#2F6F9F] hover:text-[#2F6F9F] hover:shadow-[0_8px_20px_rgba(23,32,51,0.08)] transition-all">
                            <HiOutlineMail size={22} />
                        </a>
                    </div>
                </div>
            </ScrollReveal>
            <ScrollReveal as="div" direction="scale" duration={800} delay={80} className="relative">
                <div className="absolute inset-0 rounded-3xl bg-[#2F6F9F]/10 blur-3xl scale-110"></div>
                <img src={sathish_img} alt="Sathishkumar" className="relative w-[340px] md:w-[420px] rounded-3xl border border-[#D6DEE8] shadow-[0_15px_35px_rgba(23,32,51,0.08)] hover:scale-105 transition duration-500" />
            </ScrollReveal>
        </div>
    )
}

export default Home;
