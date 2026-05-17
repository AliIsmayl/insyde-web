import { useState, useEffect } from "react";
import Loader from "../../components/ui/Loader/Loader";
import Navbar from "../../components/layout/Navbar/Navbar";
import Hero from "../../components/sections/Hero/Hero";
import UseSection from "../../components/sections/UseSection/UseSection";
import CardMarquee from "../../components/sections/CardMarquee/CardMarquee";
import Footer from "../../components/layout/Footer/Footer";
import "./HomePage.scss";

function HomePage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="homepage">
      {/* Dark top: navbar + hero */}
      <div className="homepage__top">
        <Navbar />
        <Hero />
      </div>

      {/* Floating white container */}
      <div className="homepage__container">

        <section id="use" className="homepage__section">
          <UseSection />
        </section>

        <section id="cards" className="homepage__section homepage__section--marquee">
          <CardMarquee />
        </section>


      </div>

      <Footer />
    </div>
  );
}

export default HomePage;
