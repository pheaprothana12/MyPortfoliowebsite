
const About = () => {
    return (
        <section
            id="about"
            className="bg-[#0a0f1c] text-white py-24 px-6"
        >
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-16">
                    <p className="text-cyan-400 uppercase tracking-[4px] font-semibold mb-3">
                        Get To Know Me
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        About <span className="text-cyan-400">Me</span>
                    </h2>

                    <div className="w-20 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>
                </div>

                {/* About Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

                    {/* Left Image */}
                    <div className="flex justify-center">
                        <div className="relative max-w-sm w-full">

                            <div className="absolute -inset-3 border-2 border-cyan-400 rounded-2xl rotate-3 opacity-60"></div>

                            <img
                                src="https://placehold.co/500x600/111827/22d3ee?text=Your+Photo"
                                alt="About Rotha"
                                className="relative w-full `h-[450px] object-cover rounded-2xl border border-gray-700"
                            />

                        </div>
                    </div>

                    {/* Right Content */}
                    <div>

                        <h3 className="text-3xl font-bold mb-5">
                            I'm Rothana, a{" "}
                            <span className="text-cyan-400">
                                Frontend Developer
                            </span>
                        </h3>

                        <p className="text-gray-400 leading-8 mb-6">
                            I am passionate about web development and creating
                            beautiful, responsive, and user-friendly websites.
                            I enjoy learning new technologies and improving
                            my skills to build better digital experiences.
                        </p>

                        <p className="text-gray-400 leading-8 mb-8">
                            My main interests include HTML, CSS, JavaScript,
                            React, and Tailwind CSS. I love turning ideas
                            into real websites through clean code and creative design.
                        </p>

                        {/* Information Cards */}
                        <div className="grid grid-cols-2 gap-4 mb-8">

                            <div className="bg-[#111827] p-5 rounded-xl border border-gray-800 hover:border-cyan-400 transition">
                                <h4 className="text-cyan-400 font-bold text-xl mb-2">
                                    01+
                                </h4>
                                <p className="text-gray-400 text-sm">
                                    Years Learning
                                </p>
                            </div>

                            <div className="bg-[#111827] p-5 rounded-xl border border-gray-800 hover:border-cyan-400 transition">
                                <h4 className="text-cyan-400 font-bold text-xl mb-2">
                                    05+
                                </h4>
                                <p className="text-gray-400 text-sm">
                                    Technologies
                                </p>
                            </div>

                        </div>

                        {/* Button */}
                        <a
                            href="#contact"
                            className="inline-block px-8 py-3 bg-cyan-400 text-[#0a0f1c] font-bold rounded-full hover:bg-cyan-300 hover:scale-105 transition duration-300"
                        >
                            Contact Me
                        </a>

                    </div>

                </div>
            </div>
        </section>
    );
};

export default About;
