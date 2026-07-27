import React from 'react';
import { skills } from '../assets/details.jsx';

function Skills() {
    return (
        <div className="w-[90%] lg:w-[80%] mx-auto py-8" id="skills">
            <h2 className="text-4xl font-bold text-center mb-16">Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
                {skills.map((category, index) => (
                    <div key={index} className="rounded-2xl border border-[#23435F] bg-[#0C1C2B] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#5DA9FF] hover:shadow-[0_0_30px_rgba(93,169,255,.25)] ">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="text-3xl text-[#5DA9FF]">
                                {category.icon}
                            </div>
                            <h2 className="text-2xl font-semibold">{category.category}</h2>
                        </div>
                        <div className="h-[2px] bg-gradient-to-r from-[#5DA9FF] to-transparent rounded-full mb-6" />
                        <div className="space-y-4">
                            {category.items.map((item, itemIndex) => (
                                <div key={itemIndex} className="flex items-center gap-4 group cursor-pointer transition-all duration-300 hover:translate-x-2">
                                    <div className="text-2xl text-[#5DA9FF] transition-all duration-300 group-hover:scale-125">{item.icon}</div>
                                    <span className="text-lg text-gray-300 transition-colors duration-300 group-hover:text-[#5DA9FF] ">
                                        {item.name}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Skills;