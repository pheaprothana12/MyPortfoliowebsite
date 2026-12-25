
const Skills = () => {

    const skills = [
        { name: "HTML5", percentage: 90, icon: "🌐" },
        { name: "CSS3", percentage: 85, icon: "🎨" },
        { name: "JavaScript", percentage: 75, icon: "⚡" },
        { name: "React JS", percentage: 70, icon: "⚛️" },
        { name: "Tailwind CSS", percentage: 85, icon: "💨" },
        { name: "Git & GitHub", percentage: 65, icon: "🐙" },
    ];

    return (
        <section
            id="skills"
            className="bg-[#0a0f1c] text-white py-24 px-6"
        >
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-16">

                    <p className="text-cyan-400 uppercase tracking-[4px] font-semibold mb-3">
                        What I Know
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        My <span className="text-cyan-400">Skills</span>
                    </h2>

                    <div className="w-20 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>

                    <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                        Here are the technologies and tools I use to build
                        modern, responsive, and user-friendly websites.
                    </p>

                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {skills.map((skill) => (

                        <div
                            key={skill.name}
                            className="bg-[#111827] border border-gray-800 rounded-xl p-6 hover:border-cyan-400 hover:-translate-y-1 transition-all duration-300"
                        >

                            {/* Skill Header */}
                            <div className="flex justify-between items-center mb-4">

                                <div className="flex items-center gap-3">

                                    <span className="text-3xl">
                                        {skill.icon}
                                    </span>

                                    <h3 className="text-lg font-semibold">
                                        {skill.name}
                                    </h3>

                                </div>

                                <span className="text-cyan-400 font-bold">
                                    {skill.percentage}%
                                </span>

                            </div>

                            {/* Progress Bar */}
                            <div className="w-full h-2.5 bg-gray-700 rounded-full overflow-hidden">

                                <div
                                    className="h-full `bg-gradient-to-r from-cyan-500 to-cyan-300 rounded-full transition-all duration-1000"
                                    style={{ width: `${skill.percentage}%` }}
                                ></div>

                            </div>

                        </div>

                    ))}

                </div>

                {/* Bottom Text */}
                <div className="text-center mt-14">

                    <p className="text-gray-400">
                        Always learning, always improving.
                        <span className="text-cyan-400 font-semibold">
                            {" "}Building my future through code.
                        </span>
                    </p>

                </div>

            </div>
        </section>
    );
};

export default Skills;
