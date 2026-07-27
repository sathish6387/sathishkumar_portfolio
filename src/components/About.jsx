import { FaReact, FaMapMarkerAlt, FaGraduationCap, FaBriefcase, FaCode } from "react-icons/fa";

function About() {
    return (
        <div className="w-[90%] lg:w-[80%] mx-auto py-8" id="about">
            <h2 className="text-4xl font-bold text-center mb-16">About Me</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="space-y-5">
                    <div className="flex items-center gap-4 bg-[#0C1C2B] border border-[#23435F] rounded-xl p-5 hover:border-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.25)] transition-all duration-300">
                        <FaBriefcase className="text-[#5DA9FF] text-3xl" />
                        <div>
                            <h3 className="font-semibold text-lg">Experience</h3>
                            <p className="text-gray-400 text-sm">1 Year PHP Developer</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-[#0C1C2B] border border-[#23435F] rounded-xl p-5 hover:border-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.25)] transition-all duration-300">
                        <FaGraduationCap className="text-[#5DA9FF] text-3xl" />
                        <div>
                            <h3 className="font-semibold text-lg">Education</h3>
                            <p className="text-gray-400 text-sm">Bachelor of Computer Applications</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 bg-[#0C1C2B] border border-[#23435F] rounded-xl p-5 hover:border-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.25)] transition-all duration-300">
                        <FaMapMarkerAlt className="text-[#5DA9FF] text-3xl" />
                        <div>
                            <h3 className="font-semibold text-lg">Location</h3>
                            <p className="text-gray-400 text-sm">Tiruppur, Tamil Nadu</p>
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-2 bg-[#0C1C2B] border border-[#23435F] rounded-2xl p-8 hover:border-[#5DA9FF] hover:shadow-[0_0_25px_rgba(93,169,255,.25)] transition-all duration-300">
                    <div className="flex items-center gap-3 mb-6">
                        <FaReact className="text-4xl text-[#5DA9FF]" />
                        <h3 className="text-3xl font-semibold">Who Am I?</h3>
                    </div>
                    <p className="text-gray-300 leading-9 text-justify">
                        I'm a passionate <span className="text-[#5DA9FF] font-semibold">Web Developer</span> who enjoys turning ideas into responsive and user-friendly web applications. My primary focus is on building modern interfaces using <span className="text-[#5DA9FF]">React.js</span>, JavaScript, HTML, CSS, and Tailwind CSS.
                        <br /><br />
                        Along with front-end development, I have experience working with PHP and MySQL, giving me a solid understanding of complete web application development. I believe in writing clean, maintainable, and scalable code that delivers both performance and a great user experience.
                        <br /><br />
                        I'm always exploring new technologies, improving my skills, and taking on new challenges to grow as a developer while creating digital products that make a meaningful impact.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;