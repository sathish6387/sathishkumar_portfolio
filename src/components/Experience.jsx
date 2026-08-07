import React from "react";
import { experiences } from "../assets/details.jsx";
import { FaBriefcase } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";


function Experience() {
    return (
        <div id="experience" className="w-[90%] lg:w-[80%] mx-auto py-8" >
            <ScrollReveal as="h2" direction="up" duration={650} className="text-4xl font-bold text-center mb-16 text-[#172033]">Experience</ScrollReveal>
            <div className="space-y-8">
                {experiences.map((exp, index) => (
                    <ScrollReveal key={index} as="div" direction="up" duration={700} delay={index * 80} className="bg-[#FFFFFF] border border-[#D6DEE8] rounded-3xl p-8 transition-all duration-300 hover:border-[#2F6F9F] hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(23,32,51,0.08)]">
                        <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:items-start">
                            <div>
                                <div className="inline-flex items-center gap-3 mb-3">
                                    <div className="w-10 h-10 rounded-full bg-[#EEF2F6] flex items-center justify-center text-[#2F6F9F]">
                                        <FaBriefcase className="text-lg" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-semibold text-[#172033]">{exp.role}</h3>
                                        <p className="text-[#2F6F9F] mt-1">{exp.company}</p>
                                    </div>
                                </div>
                            </div>
                            <span className="text-[#5B6575] whitespace-nowrap">{exp.duration}</span>
                        </div>
                        <p className="text-[#5B6575] leading-8 mt-5">{exp.description}</p>
                        <div className="flex flex-wrap gap-3 mt-6">
                            {exp.tech.map((tech, i) => (
                                <span key={i} className="px-4 py-2 rounded-full bg-[#EEF2F6] border border-[#D6DEE8] text-sm text-[#2F6F9F] transition">{tech}</span>
                            ))}
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </div>
    );
};

export default Experience;