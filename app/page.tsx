import Image from "next/image";
import Navbar from "./components/navbar";
import Banner from "./components/banner";
import About from "./components/about";
import Services from "./components/services";
import Projects from "./components/projects";
import Team from "./components/team";
import Contact from "./components/contact";
import Footer from "./components/footer";
import Testimonials from "./components/testimonial";

export default function Home() {
  return (
    <>
    <Navbar/>
    <Banner/>
    <About/>
    <Services/>
    <Projects/>
    <Team/>
    <Testimonials/>
    <Contact/>
    <Footer/>
    </>
  );
}
