import { useEffect, useState } from "react";
import "./App.css";
import ProjectSection from "./projects";
import CertificationsSection from "./certificates";
import ProfessionalExperience from "./ProfessionalExperience";
import Skills from "./Skills";
import Details from "./Details";
import ContactMe from "./ContactMe";
import Publications from "./Publications";
import Brands from "./Brands";

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="App min-h-screen">

      {/* HERO */}
      <div className="relative w-full h-screen overflow-hidden">

        <div
          className="fixed inset-0 bg-cover bg-center transition-transform duration-700"
          style={{
            backgroundImage:
              "url(https://res.cloudinary.com/dbenkbws8/image/upload/v1707322322/richi_l0hr0a_792b11.jpg)",
            transform: `scale(${1 + scrollY * 0.0003})`
          }}
        >

          {/* overlay */}
          <div
            className="absolute inset-0 bg-black transition-opacity duration-500"
            style={{ opacity: scrollY < 120 ? 0.6 : 0 }}
          />

          {/* TEXT */}
          <div
            className="absolute bottom-0 left-0 w-full p-6 md:p-12 text-white"
            style={{
              transform: `translateY(${scrollY * 0.4}px)`
            }}
          >
            <p className="text-3xl md:text-5xl font-bold tracking-wide">
              Richitha Reddy
            </p>

            <p className="text-md md:text-xl mt-2 opacity-90">
              Front-End Developer
            </p>

            <p className="text-sm opacity-80 mt-1">
              richithareddie@gmail.com
            </p>
          </div>

          {/* scroll indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white animate-bounce opacity-80">
            ↓
          </div>

        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative z-10 w-full px-3 md:px-8 lg:px-20 lg:grid lg:grid-cols-[35%_65%] lg:gap-8 mt-[100vh]">

        {/* LEFT */}
        <div className="space-y-4">

          <Skills />
          <Details />

          {/* EDUCATION */}
          <div className="bg-white/60 backdrop-blur-lg p-6 md:p-8 rounded-2xl font-serif shadow-lg border border-white/40">

            <h2 className="text-xl md:text-3xl font-bold mb-8 text-gray-800">
              Education
            </h2>

            <div className="flex flex-col items-center gap-4 p-6 bg-white/70 backdrop-blur-lg rounded-2xl shadow-md border border-white/40">

              <img
                src="https://www.buffalo.edu/content/www/brand/identity/university-logo-and-marks/_jcr_content/par/image_13.img.209.auto.jpg/1762790476044.jpg"
                className="w-24 h-24 object-contain"
                alt="University at Buffalo"
              />

              <div className="text-center">
                <p className="text-xl font-semibold text-gray-800">
                  University at Buffalo
                </p>

                <p className="text-gray-700 mt-1">
                  Master of Science
                </p>

                <p className="text-gray-500 text-sm">
                  Data Science and Applications
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT */}
        <div className="space-y-4">

          <div className="backdrop-blur-lg bg-white/60 p-6 md:p-8 rounded-lg shadow-lg">
            <ProfessionalExperience />
          </div>

          <div className="backdrop-blur-lg bg-white/60 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl md:text-3xl font-bold mb-4 text-gray-800 font-serif">
              Projects
            </h2>
            <ProjectSection />
          </div>

          <div className="backdrop-blur-lg bg-white/60 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl md:text-3xl font-bold mb-4 text-gray-800 font-serif">
              Brands Collaborated
            </h2>
            <Brands />
          </div>

          <div className="backdrop-blur-lg bg-white/60 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl md:text-3xl font-bold mb-4 text-gray-800 font-serif">
              Publications
            </h2>
            <Publications />
          </div>

          <div className="backdrop-blur-lg bg-white/60 p-6 rounded-lg shadow-lg">
            <h2 className="text-xl md:text-3xl font-bold mb-4 text-gray-800 font-serif">
              Certifications
            </h2>
            <CertificationsSection />
          </div>

          <div className="backdrop-blur-lg bg-white/60 p-6 rounded-lg shadow-lg">
            <ContactMe />
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;