import About from "../components/About";
import Contacts from "../components/Contacts";
import HeroSection from "../components/HeroSection";
import Projects from "../components/Projects";
import Skills from "../components/Skills";

const Home = () => {
    return (
        <div>
            <HeroSection></HeroSection>
            <About></About>
            <Skills></Skills>
            <Projects></Projects>
            <Contacts></Contacts>
        </div>
    );
};

export default Home;
