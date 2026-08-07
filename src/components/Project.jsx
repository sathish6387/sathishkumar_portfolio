import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { projects } from "../assets/details.jsx";
import ScrollReveal from "./ScrollReveal";

function Project() {
    return (
        <div id="projects" className="w-[90%] lg:w-[80%] mx-auto py-8">
            <ScrollReveal as="h2" direction="up" duration={650} className="text-4xl font-bold text-center mb-16 text-[#172033]">Projects</ScrollReveal>
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
                {projects.map((project, index) => (
                    <ScrollReveal key={index} as="div" direction="up" duration={700} delay={index * 100} className="bg-[#FFFFFF] border border-[#D6DEE8] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-[#2F6F9F] hover:shadow-[0_12px_30px_rgba(23,32,51,0.08)] ">
                        <img src={project.image} alt={project.title} className="w-full h-52 object-cover" />
                        <div className="p-6">
                            <h3 className="text-2xl font-semibold text-[#172033]">{project.title}</h3>
                            <p className="text-[#5B6575] mt-4 leading-7">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mt-5">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="px-3 py-1 rounded-full bg-[#EEF2F6] border border-[#D6DEE8] text-sm text-[#2F6F9F] ">{tech}</span>
                                ))}
                            </div>
                            <div className="flex gap-4 mt-6">
                                <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#D6DEE8] bg-[#FFFFFF] text-[#172033] hover:border-[#2F6F9F] hover:bg-[#EEF2F6] transition ">
                                    <FaGithub />
                                    GitHub
                                </a>
                                <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#2F6F9F] text-white hover:bg-[#245A82] transition ">
                                    <FiExternalLink />
                                    Live
                                </a>
                            </div>
                        </div>
                    </ScrollReveal>
                ))}
            </div>
        </div>
    );
};

export default Project;