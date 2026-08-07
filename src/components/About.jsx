import { FaReact, FaMapMarkerAlt, FaGraduationCap, FaBriefcase, FaCode } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

function About() {
    return (
        <div className="w-[90%] lg:w-[80%] mx-auto py-8" id="about">
            <ScrollReveal as="h2" direction="up" duration={650} className="text-4xl font-bold text-center mb-16 text-[#172033]">About Me</ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="space-y-5">
                    <ScrollReveal as="div" direction="up" duration={650} delay={80} className="flex items-center gap-4 bg-[#FFFFFF] border border-[#D6DEE8] rounded-xl p-5 hover:border-[#2F6F9F] hover:shadow-[0_10px_25px_rgba(23,32,51,0.08)] transition-all duration-300">
                        <FaBriefcase className="text-[#2F6F9F] text-3xl" />
                        <div>
                            <h3 className="font-semibold text-lg text-[#172033]">Experience</h3>
                            <p className="text-[#5B6575] text-sm">1 Year PHP Developer</p>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal as="div" direction="up" duration={650} delay={160} className="flex items-center gap-4 bg-[#FFFFFF] border border-[#D6DEE8] rounded-xl p-5 hover:border-[#2F6F9F] hover:shadow-[0_10px_25px_rgba(23,32,51,0.08)] transition-all duration-300">
                        <FaGraduationCap className="text-[#2F6F9F] text-3xl" />
                        <div>
                            <h3 className="font-semibold text-lg text-[#172033]">Education</h3>
                            <p className="text-[#5B6575] text-sm">Bachelor of Computer Applications</p>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal as="div" direction="up" duration={650} delay={240} className="flex items-center gap-4 bg-[#FFFFFF] border border-[#D6DEE8] rounded-xl p-5 hover:border-[#2F6F9F] hover:shadow-[0_10px_25px_rgba(23,32,51,0.08)] transition-all duration-300">
                        <FaMapMarkerAlt className="text-[#2F6F9F] text-3xl" />
                        <div>
                            <h3 className="font-semibold text-lg text-[#172033]">Location</h3>
                            <p className="text-[#5B6575] text-sm">Tiruppur, Tamil Nadu</p>
                        </div>
                    </ScrollReveal>
                </div>
                <ScrollReveal as="div" direction="up" duration={700} delay={120} className="lg:col-span-2 bg-[#FFFFFF] border border-[#D6DEE8] rounded-2xl p-8 hover:border-[#2F6F9F] hover:shadow-[0_12px_30px_rgba(23,32,51,0.08)] transition-all duration-300">
                    <div className="flex items-center gap-3 mb-6">
                        <FaReact className="text-4xl text-[#2F6F9F]" />
                        <h3 className="text-3xl font-semibold text-[#172033]">Who Am I?</h3>
                    </div>
                    <p className="text-[#5B6575] leading-9 text-justify">
                        I'm a passionate <span className="text-[#2F6F9F] font-semibold">Web Developer</span> who enjoys turning ideas into responsive and user-friendly web applications. My primary focus is on building modern interfaces using <span className="text-[#2F6F9F]">React.js</span>, JavaScript, HTML, CSS, and Tailwind CSS.
                        <br /><br />
                        Along with front-end development, I have experience working with PHP and MySQL, giving me a solid understanding of complete web application development. I believe in writing clean, maintainable, and scalable code that delivers both performance and a great user experience.
                        <br /><br />
                        I'm always exploring new technologies, improving my skills, and taking on new challenges to grow as a developer while creating digital products that make a meaningful impact.
                    </p>
                </ScrollReveal>
            </div>
        </div>
    );
};

export default About;