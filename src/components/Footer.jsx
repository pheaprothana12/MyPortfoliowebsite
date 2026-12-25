
const Footer = () => {

    const currentYear = new Date().getFullYear();

    const footerLinks = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <footer className="bg-[#080d18] text-white border-t border-gray-800">

            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

                    {/* Logo & Description */}
                    <div>
                        <a
                            href="#home"
                            className="text-3xl font-bold"
                        >
                        Pheap Rothana<span className="text-cyan-400">.</span>
                        </a>

                        <p className="text-gray-400 leading-7 mt-5 max-w-sm">
                            I'm a passionate Frontend Developer who loves
                            creating modern, responsive, and user-friendly
                            websites.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-5">
                            Quick <span className="text-cyan-400">Links</span>
                        </h3>

                        <ul className="space-y-3">
                            {footerLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        className="text-gray-400 hover:text-cyan-400 transition duration-300"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h3 className="text-xl font-bold mb-5">
                            Follow <span className="text-cyan-400">Me</span>
                        </h3>

                        <div className="flex gap-4">

                            <a
                                href="https://github.com/pheaprothana12"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                                className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-700 text-gray-300 hover:bg-cyan-400 hover:text-[#080d18] hover:border-cyan-400 transition duration-300"
                            >
                                GH
                            </a>

                            <a
                                href="https://www.linkedin.com/feed/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-700 text-gray-300 hover:bg-cyan-400 hover:text-[#080d18] hover:border-cyan-400 transition duration-300"
                            >
                                in
                            </a>

                            <a
                                href="https://t.me/pheaprothanapersonalacc"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Telegram"
                                className="w-11 h-11 flex items-center justify-center rounded-full border border-gray-700 text-gray-300 hover:bg-cyan-400 hover:text-[#080d18] hover:border-cyan-400 transition duration-300"
                            >
                                ✈
                            </a>

                        </div>

                        <p className="text-gray-500 text-sm mt-5">
                            Let's connect and create something amazing!
                        </p>
                    </div>

                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 mt-12 pt-7">

                    <div className="flex flex-col md:flex-row justify-between items-center gap-5">

                        <p className="text-gray-500 text-sm text-center">
                            © {currentYear} Pheap Rothana. All Rights Reserved.
                        </p>

                        <a
                            href="#home"
                            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition font-medium"
                        >
                            Back to Top
                            <span>↑</span>
                        </a>

                    </div>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
