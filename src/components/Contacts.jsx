
const Contacts = () => {

    const telegramUsername = "pheaprothanapersonalacc";

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;

        const name = form.name.value;
        const email = form.email.value;
        const subject = form.subject.value;
        const message = form.message.value;

        const text = `
Hello Rotha! 👋

👤 Name: ${name}
📧 Email: ${email}
📝 Subject: ${subject}

💬 Message:
${message}
        `;

        const telegramURL = `https://t.me/${telegramUsername}?text=${encodeURIComponent(text)}`;

        window.open(telegramURL, "_blank");

        form.reset();
    };

    return (
        <section
            id="contact"
            className="bg-[#0a0f1c] text-white py-24 px-6"
        >
            <div className="max-w-7xl mx-auto">

                {/* Section Heading */}
                <div className="text-center mb-16">

                    <p className="text-cyan-400 uppercase tracking-[4px] font-semibold mb-3">
                        Get In Touch
                    </p>

                    <h2 className="text-4xl md:text-5xl font-bold">
                        Contact <span className="text-cyan-400">Me</span>
                    </h2>

                    <div className="w-20 h-1 bg-cyan-400 mx-auto mt-5 rounded-full"></div>

                    <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                        Have a project or an opportunity?
                        Feel free to contact me anytime.
                    </p>

                </div>

                {/* Contact Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                    {/* Left Information */}
                    <div>

                        <h3 className="text-3xl font-bold mb-6">
                            Let's Work <span className="text-cyan-400">Together</span>
                        </h3>

                        <p className="text-gray-400 leading-8 mb-10">
                            I'm always interested in new opportunities,
                            creative projects, and collaborations.
                            Send me a message and let's create something amazing!
                        </p>

                        {/* Email */}
                        <div className="flex items-center gap-4 mb-7">

                            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 text-2xl">
                                ✉
                            </div>

                            <div>
                                <h4 className="font-semibold text-white">
                                    Email
                                </h4>

                                <p className="text-gray-400 text-sm">
                                    pheaprothana12kh@gmail.com
                                </p>
                            </div>

                        </div>

                        {/* Telegram */}
                        <div className="flex items-center gap-4">

                            <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400 text-2xl">
                                ✈
                            </div>

                            <div>
                                <h4 className="font-semibold text-white">
                                    Telegram
                                </h4>

                                <a
                                    href="https://t.me/pheaprothanapersonalacc"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-400 text-sm hover:text-cyan-400 transition"
                                >
                                    @pheaprothanapersonalacc
                                </a>
                            </div>

                        </div>

                    </div>

                    {/* Right Contact Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="bg-[#111827] border border-gray-800 rounded-2xl p-6 md:p-8 space-y-5 shadow-xl"
                    >

                        {/* Name */}
                        <div>
                            <label className="block text-gray-300 mb-2">
                                Your Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter your name"
                                required
                                className="w-full bg-[#0a0f1c] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400 transition"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-gray-300 mb-2">
                                Your Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                required
                                className="w-full bg-[#0a0f1c] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400 transition"
                            />
                        </div>

                        {/* Subject */}
                        <div>
                            <label className="block text-gray-300 mb-2">
                                Subject
                            </label>

                            <input
                                type="text"
                                name="subject"
                                placeholder="Enter subject"
                                required
                                className="w-full bg-[#0a0f1c] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400 transition"
                            />
                        </div>

                        {/* Message */}
                        <div>
                            <label className="block text-gray-300 mb-2">
                                Message
                            </label>

                            <textarea
                                name="message"
                                rows="5"
                                placeholder="Write your message..."
                                required
                                className="w-full bg-[#0a0f1c] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-cyan-400 transition resize-none"
                            ></textarea>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-cyan-400 text-[#0a0f1c] font-bold py-3 rounded-lg hover:bg-cyan-300 hover:scale-[1.02] transition duration-300"
                        >
                            Send Message →
                        </button>

                    </form>

                </div>
            </div>
        </section>
    );
};

export default Contacts;
