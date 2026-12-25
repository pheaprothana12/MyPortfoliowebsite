import mypic from "../assets/mypic.jpg"
const HeroSection = () => {
    return (
        <section
            id="home"
            className="min-h-screen bg-[#0a0f1c] text-white flex items-center pt-24 pb-16"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Left Content */}
                    <div className="text-center md:text-left">

                        <p className="text-cyan-400 font-semibold tracking-widest uppercase mb-4">
                            Welcome to my portfolio
                        </p>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                            Hi, I'm <span className="text-cyan-400">Rotha</span>
                        </h1>

                        <h2 className="text-2xl sm:text-3xl font-semibold text-gray-300 mb-6">
                            I'm a <span className="text-cyan-400">Frontend Developer</span>
                        </h2>

                        <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto md:mx-0 mb-8">
                            I create modern, responsive, and user-friendly websites.
                            I enjoy turning creative ideas into beautiful digital
                            experiences using HTML, CSS, JavaScript, React, and Tailwind CSS.
                        </p>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

                            <a
                                href="/cv.pdf"
                                download
                                className="px-8 py-3 bg-cyan-400 text-[#0a0f1c] font-bold rounded-full hover:bg-cyan-300 hover:scale-105 transition duration-300"
                            >
                                Download CV
                            </a>

                            <a
                                href="#projects"
                                className="px-8 py-3 border border-cyan-400 text-cyan-400 font-bold rounded-full hover:bg-cyan-400 hover:text-[#0a0f1c] transition duration-300"
                            >
                                View Projects
                            </a>

                        </div>

                        {/* Social Links */}
                        <div className="flex gap-5 mt-10 justify-center md:justify-start">

                            <a
                                href="https://github.com/"
                                target="_blank"
                                rel="noreferrer"
                                className="w-11 h-11 flex items-center justify-center border border-cyan-400 rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-[#0a0f1c] transition"
                                aria-label="GitHub"
                            >
                                GH
                            </a>

                            <a
                                href="#contact"
                                className="w-11 h-11 flex items-center justify-center border border-cyan-400 rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-[#0a0f1c] transition"
                                aria-label="Contact"
                            >
                                @
                            </a>

                            <a
                                href="#contact"
                                className="w-11 h-11 flex items-center justify-center border border-cyan-400 rounded-full text-cyan-400 hover:bg-cyan-400 hover:text-[#0a0f1c] transition"
                                aria-label="LinkedIn"
                            >
                                in
                            </a>

                        </div>
                    </div>

                    {/* Right Profile Image */}
                    <div className="flex justify-center md:justify-end">

                        <div className="relative w-72 h-72 sm:w-96 sm:h-96">

                            {/* Glow */}
                            <div className="absolute inset-0 bg-cyan-400 rounded-full blur-[80px] opacity-20"></div>

                            {/* Profile Border */}
                            <div className="relative w-full h-full rounded-full border-4 border-cyan-400 p-2 shadow-[0_0_35px_rgba(34,211,238,0.3)]">

                                <img
                                    src={mypic}
                                    alt="Rotha Profile"
                                    className="w-full h-full rounded-full object-cover"
                                />

                            </div>

                            {/* Decorative Circle */}
                            <div className="absolute -top-4 -right-4 w-16 h-16 border-4 border-cyan-400 rounded-full opacity-60"></div>

                            <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50"></div>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default HeroSection;
