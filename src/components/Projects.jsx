
const Projects = () => {

    const projects = [
        {
            id: 1,
            title: "Personal Portfolio",
            description:
                "A modern and responsive personal portfolio website to showcase my skills, projects, and experience.",
            image: "https://placehold.co/600x400/111827/22d3ee?text=Portfolio+Website",
            technologies: ["React", "Tailwind CSS", "JavaScript"],
            demo: "#",
            github: "#",
        },
        {
            id: 2,
            title: "E-Commerce Website",
            description:
                "An online shopping website with a clean design, product cards, and a user-friendly interface.",
            image: "https://placehold.co/600x400/111827/22d3ee?text=E-Commerce",
            technologies: ["HTML", "CSS", "JavaScript"],
            demo: "#",
            github: "#",
        },
        {
            id: 3,
            title: "Weather App",
            description:
                "A weather application that displays weather information with a simple and responsive design.",
            image: "https://placehold.co/600x400/111827/22d3ee?text=Weather+App",
            technologies: ["React", "CSS", "API"],
            demo: "#",
            github: "#",
        },
    ];

    return (
        <section
            id="projects"
            className="bg-[#0a0f1c] text-white py-24 px-6"
        >
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-16">

                    <p className="text-cyan-400 uppercase tracking-[4px] font-semibold mb-3">
                        My Recent Work
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        My <span className="text-cyan-400">Projects</span>
                    </h2>

                    <div className="w-20 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>

                    <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                        Here are some projects I have created while learning
                        and improving my web development skills.
                    </p>

                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                    {projects.map((project) => (

                        <div
                            key={project.id}
                            className="group bg-[#111827] rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
                        >

                            {/* Project Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            {/* Project Content */}
                            <div className="p-6">

                                <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition">
                                    {project.title}
                                </h3>

                                <p className="text-gray-400 leading-7 text-sm mb-5">
                                    {project.description}
                                </p>

                                {/* Technologies */}
                                <div className="flex flex-wrap gap-2 mb-6">

                                    {project.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="text-xs font-medium text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-3 py-1.5 rounded-full"
                                        >
                                            {tech}
                                        </span>
                                    ))}

                                </div>

                                {/* Buttons */}
                                <div className="flex gap-4">

                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-1 text-center py-2.5 bg-cyan-400 text-[#0a0f1c] font-bold rounded-lg hover:bg-cyan-300 transition"
                                    >
                                        Live Demo
                                    </a>

                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="flex-1 text-center py-2.5 border border-cyan-400 text-cyan-400 font-bold rounded-lg hover:bg-cyan-400 hover:text-[#0a0f1c] transition"
                                    >
                                        GitHub
                                    </a>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </section>
    );
};

export default Projects;
