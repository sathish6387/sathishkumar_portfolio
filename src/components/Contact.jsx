import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
    return (
        <div id="contact" className="w-[90%] lg:w-[80%] mx-auto py-8">
            <h2 className="text-4xl font-bold text-center mb-16">Contact Me</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="bg-[#0C1C2B] border border-[#23435F] rounded-2xl p-8 hover:border-[#5DA9FF] hover:shadow-[0_0_25px_rgba(93,169,255,.25)] transition-all">
                    <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
                    <p className="text-gray-400 leading-8 mb-8">
                        I'm currently looking for Web Developer opportunities.
                        Feel free to contact me for internships, full-time
                        roles, or freelance projects.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full bg-[#16304D] flex justify-center items-center flex-shrink-0">
                                <FaEnvelope className="text-[#5DA9FF]" />
                            </div>
                            <div className="min-w-0">
                                <p className="text-gray-400 text-sm">Email</p>
                                <p className="break-all text-white">sathishkumarsk6387@gmail.com</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-[#16304D] flex justify-center items-center">
                                <FaPhoneAlt className="text-[#5DA9FF]" />
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Phone</p>
                                <p>+91 63801 87887</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-[#16304D] flex justify-center items-center">
                                <FaMapMarkerAlt className="text-[#5DA9FF]" />
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm">Location</p>
                                <p>Tiruppur, Tamil Nadu</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-5 mt-10">
                        <a href="https://github.com/sathish6387" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[#23435F] flex justify-center items-center hover:border-[#5DA9FF] hover:text-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.3)] transition-all">
                            <FaGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/sathishkumar-g-sk6380" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-[#23435F] flex justify-center items-center hover:border-[#5DA9FF] hover:text-[#5DA9FF] hover:shadow-[0_0_20px_rgba(93,169,255,.3)] transition-all">
                            <FaLinkedin />
                        </a>
                    </div>
                </div>
                <form className="bg-[#0C1C2B] border border-[#23435F] rounded-2xl p-8 hover:border-[#5DA9FF] hover:shadow-[0_0_25px_rgba(93,169,255,.25)] transition-all">
                    <div className="space-y-6">
                        <input type="text" placeholder="Your Name" className="w-full bg-[#08151D] border border-[#23435F] rounded-xl p-4 outline-none focus:border-[#5DA9FF]" />
                        <input type="email" placeholder="Your Email" className="w-full bg-[#08151D] border border-[#23435F] rounded-xl p-4 outline-none focus:border-[#5DA9FF]" />
                        <textarea rows="6" placeholder="Message" className="w-full bg-[#08151D] border border-[#23435F] rounded-xl p-4 outline-none resize-none focus:border-[#5DA9FF] " />
                        <button className="w-full bg-[#105584] rounded-xl py-4 font-semibold transition-all duration-300 hover:bg-[#1A73B8] hover:shadow-[0_0_25px_rgba(93,169,255,.35)] ">
                            Send Message
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Contact;