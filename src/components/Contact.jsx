import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";
import ScrollReveal from "./ScrollReveal";

function Contact() {
    return (
        <div id="contact" className="w-[90%] lg:w-[80%] mx-auto py-8">
            <ScrollReveal as="h2" direction="up" duration={650} className="text-4xl font-bold text-center mb-16 text-[#172033]">Contact Me</ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <ScrollReveal as="div" direction="up" duration={700} delay={80} className="bg-[#FFFFFF] border border-[#D6DEE8] rounded-2xl p-8 hover:border-[#2F6F9F] hover:shadow-[0_12px_30px_rgba(23,32,51,0.08)] transition-all">
                    <h3 className="text-2xl font-semibold mb-6 text-[#172033]">Let's Connect</h3>
                    <p className="text-[#5B6575] leading-8 mb-8">
                        I'm currently looking for Web Developer opportunities.
                        Feel free to contact me for internships, full-time
                        roles, or freelance projects.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-[#EEF2F6] flex justify-center items-center flex-shrink-0">
                                <FaEnvelope className="text-[#2F6F9F]" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-[#5B6575] text-sm">Email</p>
                                <p className="break-all text-[#172033]">sathishkumarsk6387@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-[#EEF2F6] flex justify-center items-center">
                                <FaPhoneAlt className="text-[#2F6F9F]" />
                            </div>
                            <div>
                                <p className="text-[#5B6575] text-sm">Phone</p>
                                <p className="text-[#172033]">+91 63801 87887</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-[#EEF2F6] flex justify-center items-center">
                                <FaMapMarkerAlt className="text-[#2F6F9F]" />
                            </div>
                            <div>
                                <p className="text-[#5B6575] text-sm">Location</p>
                                <p className="text-[#172033]">Tiruppur, Tamil Nadu</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-5 mt-10">
                        <a href="https://github.com/sathish6387" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[#D6DEE8] bg-[#FFFFFF] text-[#5B6575] flex justify-center items-center hover:border-[#2F6F9F] hover:text-[#2F6F9F] hover:shadow-[0_8px_20px_rgba(23,32,51,0.08)] transition-all">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/sathishkumar-g-sk6380" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[#D6DEE8] bg-[#FFFFFF] text-[#5B6575] flex justify-center items-center hover:border-[#2F6F9F] hover:text-[#2F6F9F] hover:shadow-[0_8px_20px_rgba(23,32,51,0.08)] transition-all">
                            <FaLinkedin />
                        </a>
                    </div>
                </ScrollReveal>
                <ScrollReveal as="form" direction="up" duration={700} delay={120} className="bg-[#FFFFFF] border border-[#D6DEE8] rounded-2xl p-8 hover:border-[#2F6F9F] hover:shadow-[0_12px_30px_rgba(23,32,51,0.08)] transition-all">
                    <div className="space-y-6">
                        <input type="text" placeholder="Your Name" className="w-full bg-[#EEF2F6] border border-[#D6DEE8] rounded-xl p-4 outline-none text-[#172033] focus:border-[#2F6F9F]" />
                        <input type="email" placeholder="Your Email" className="w-full bg-[#EEF2F6] border border-[#D6DEE8] rounded-xl p-4 outline-none text-[#172033] focus:border-[#2F6F9F]" />
                        <textarea rows="6" placeholder="Message" className="w-full bg-[#EEF2F6] border border-[#D6DEE8] rounded-xl p-4 outline-none resize-none text-[#172033] focus:border-[#2F6F9F] " />
                        <button className="w-full bg-[#2F6F9F] rounded-xl py-4 font-semibold text-white transition-all duration-300 hover:bg-[#245A82] hover:shadow-[0_10px_25px_rgba(23,32,51,0.08)] ">
                            Send Message
                        </button>
                    </div>
                </ScrollReveal>
            </div>
        </div>
    );
};

export default Contact;