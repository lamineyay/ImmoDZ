import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import MainWrapper from "../components/MainWrapper";
import ProprietesSection from "../components/ProprietesSection";
import ServicesSection from "../components/ServiceSection";
import AboutSection from "../components/AboutSection";
import TestimonialsSection from "../components/TestimonialsSection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div style={{backgroundColor : "#181C23"}}>
      <MainWrapper />
      <ProprietesSection/>
      <ServicesSection/>
      <AboutSection/>
      <TestimonialsSection/>
      <ContactSection/>
      <Footer/>
    </div>
  );
}
