
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Page/Home";
import AboutPage from "./Page/AboutPage";
import SkillsPage from "./Page/SkillsPage";
import ProjectPage from "./Page/ProjectPage";
import ContactPage from "./Page/ContactPage";

const App = () => {
    return (
        <BrowserRouter>
            <div className="bg-[#0a0f1c] min-h-screen text-white">

                <Navbar />

                <Routes>
                    <Route path="/" element={<Navigate to="/home" replace />} />

                    <Route path="/home" element={<Home />} />

                    <Route path="/about" element={<AboutPage />} />

                    <Route path="/skills" element={<SkillsPage />} />

                    <Route path="/projects" element={<ProjectPage />} />

                    <Route path="/contact" element={<ContactPage />} />

                    <Route path="*" element={<Navigate to="/home" replace />} />
                </Routes>

                <Footer />

            </div>
        </BrowserRouter>
    );
};

export default App;
