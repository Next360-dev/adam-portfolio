import Header from "./components/Header";
import Hero from "./components/Hero";
import Works from "./components/Works";
import About from "./components/About";
import Workstation from "./components/Workstation";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="bg-[#f3f2ea] overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Works />
        <About />
        <Workstation />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
