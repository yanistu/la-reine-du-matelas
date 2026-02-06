import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Products from "../components/Products";
import WhyUs from "../components/WhyUs";
import HowToOrder from "../components/HowToOrder";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Products />
      <Testimonials />
      <WhyUs />
      <HowToOrder />
      <Contact />
      <Footer />
    </main>
  );
}