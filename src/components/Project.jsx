import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import { projects } from "../assets/details.jsx";

function Project() {
    return (
        <div id="projects" className="w-[90%] lg:w-[80%] mx-auto py-8">
            <h2 className="text-4xl font-bold text-center mb-16">Projects</h2>
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
                {projects.map((project, index) => (
                    <div key={index} className="bg-[#0C1C2B] border border-[#23435F] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-[#5DA9FF] hover:shadow-[0_0_30px_rgba(93,169,255,.3)] ">
                        <img src={project.image} alt={project.title} className="w-full h-52 object-cover" />
                        <div className="p-6">
                            <h3 className="text-2xl font-semibold">{project.title}</h3>
                            <p className="text-gray-400 mt-4 leading-7">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mt-5">
                                {project.tech.map((tech, i) => (
                                    <span key={i} className="px-3 py-1 rounded-full bg-[#16304D] border border-[#2B5F8D] text-sm ">{tech}</span>
                                ))}
                            </div>
                            <div className="flex gap-4 mt-6">
                                <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#2B5F8D] hover:border-[#5DA9FF] hover:bg-[#16304D] transition ">
                                    <FaGithub />
                                    GitHub
                                </a>
                                <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#105584] hover:bg-[#1A73B8] transition ">
                                    <FiExternalLink />
                                    Live
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Project;