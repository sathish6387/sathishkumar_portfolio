import React from 'react';
import { skills } from '../assets/details.jsx';
import ScrollReveal from './ScrollReveal';

function Skills() {
    return (
        <div className="w-[90%] lg:w-[80%] mx-auto py-8" id="skills">
            <ScrollReveal as="h2" direction="up" duration={650} className="text-4xl font-bold text-center mb-16 text-[#172033]">Skills</ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                {skills.map((category, index) => (
                    <ScrollReveal key={index} as="div" direction="up" duration={700} delay={index * 100} className="rounded-2xl border border-[#D6DEE8] bg-[#FFFFFF] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#2F6F9F] hover:shadow-[0_12px_30px_rgba(23,32,51,0.08)] ">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="text-3xl text-[#2F6F9F]">
                                {category.icon}
                            </div>
                            <h2 className="text-2xl font-semibold text-[#172033]">{category.category}</h2>
                        </div>
                        <div className="h-[2px] bg-gradient-to-r from-[#2F6F9F] to-transparent rounded-full mb-6" />
                        <div className="space-y-4">
                            {category.items.map((item, itemIndex) => (
                                <div key={itemIndex} className="flex items-center gap-4 group cursor-pointer transition-all duration-300 hover:translate-x-2">
                                    <div className="text-2xl text-[#2F6F9F] transition-all duration-300 group-hover:scale-125">{item.icon}</div>
                                    <span className="text-lg text-[#5B6575] transition-colors duration-300 group-hover:text-[#2F6F9F] ">
                                        {item.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </div>
    )
}

export default Skills;