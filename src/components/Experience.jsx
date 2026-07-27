import React from "react";
import { experiences } from "../assets/details.jsx";
import { FaBriefcase } from "react-icons/fa";


function Experience(){
    return (
        <div id="experience" className="w-[90%] lg:w-[80%] mx-auto py-8" >
            <h2 className="text-4xl font-bold text-center mb-16">Experience</h2>
            <div className="relative border-l-2 border-[#2B5F8D] ml-4">
                {experiences.map((exp, index) => (
                    <div key={index} className="relative pl-10 pb-14">
                        <div className="absolute -left-[17px] top-2 w-8 h-8 rounded-full bg-[#105584] flex items-center justify-center shadow-[0_0_15px_rgba(93,169,255,.5)]">
                            <FaBriefcase className="text-white text-sm" />
                        </div>
                        <div className="bg-[#0C1C2B] border border-[#23435F] rounded-2xl p-6 transition-all duration-300 hover:border-[#5DA9FF] hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(93,169,255,.3)] ">
                            <div className="flex flex-col md:flex-row md:justify-between md:items-center">
                                <div>
                                    <h3 className="text-2xl font-semibold">{exp.role}</h3>
                                    <p className="text-[#5DA9FF] mt-1">{exp.company}</p>
                                </div>
                                <span className="text-gray-400 mt-2 md:mt-0">{exp.duration}</span>
                            </div>
                            <p className="text-gray-300 leading-8 mt-5">{exp.description}</p>
                            <div className="flex flex-wrap gap-3 mt-6">
                                {exp.tech.map((tech, i) => (
                                    <span key={i} className="px-4 py-2 rounded-full bg-[#16304D] border border-[#2B5F8D] text-sm hover:border-[#5DA9FF] transition">{tech}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Experience;