
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", to: "/home" },
        { name: "About", to: "/about" },
        { name: "Skills", to: "/skills" },
        { name: "Projects", to: "/projects" },
        { name: "Contact", to: "/contact" },
    ];

    const linkStyle = ({ isActive }) =>
        `font-medium transition duration-300 relative group ${
            isActive
                ? "text-cyan-400"
                : "text-gray-300 hover:text-cyan-400"
        }`;

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a0f1c]/95 backdrop-blur-lg border-b border-gray-800">

            <div className="max-w-7xl mx-auto px-6 lg:px-10">

                <div className="flex items-center justify-between h-20">

                    {/* Logo */}
                    <Link
                        to="/home"
                        onClick={() => setIsOpen(false)}
                        className="text-3xl font-bold text-white tracking-wide"
                    >
                        Pheap Rothana<span className="text-cyan-400">.</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">

                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.to}
                                className={linkStyle}
                            >
                                {link.name}

                                <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
                            </NavLink>
                        ))}

                    </div>

                    {/* Hire Me */}
​                   <a
                        href="https://t.me/pheaprothanapersonalacc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:inline-block px-6 py-2.5 rounded-full border border-cyan-400 text-cyan-400 font-semibold hover:bg-cyan-400 hover:text-[#0a0f1c] transition duration-300"
                    >
                            Contact Me
​                   </a>

                    {/* Mobile Menu */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-cyan-400 text-3xl"
                    >
                        {isOpen ? "×" : "☰"}
                    </button>

                </div>

                {/* Mobile Navigation */}
                <div
                    className={`md:hidden overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-96 pb-6" : "max-h-0"
                    }`}
                >
                    <div className="flex flex-col gap-5 pt-4">

                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.to}
                                onClick={() => setIsOpen(false)}
                                className={linkStyle}
                            >
                                {link.name}
                            </NavLink>
                        ))}

                      <a
                        href="https://t.me/pheaprothanapersonalacc"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden md:inline-block px-6 py-2.5 rounded-full border border-cyan-400 text-cyan-400 font-semibold hover:bg-cyan-400 hover:text-[#0a0f1c] transition duration-300"
                    >
                            Contact Me
​                        </a>
                    </div>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;
