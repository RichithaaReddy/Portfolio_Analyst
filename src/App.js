// App.js
import { useEffect, useState } from "react";
import "./App.css";
import ProjectSection from "./projects";
import CertificationsSection from "./certificates";
import ProfessionalExperience from "./ProfessionalExperience";
import Skills from "./Skills";
import Details from "./Details";
import ContactMe from "./ContactMe";

function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="App min-h-screen">

      {/* HERO IMAGE */}
      <div className="relative w-full h-full overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center fixed"
          style={{
            backgroundImage:
              "url(https://res.cloudinary.com/dbenkbws8/image/upload/v1707322322/richi_l0hr0a_792b11.jpg)",
          }}
        >
          <div
            className="absolute top-0 left-0 w-full h-full bg-gray-800 transition-opacity"
            style={{ opacity: scrollY < 100 ? 0.7 : 0 }}
          />

          <div
            className="absolute bottom-0 left-0 w-full p-4 md:p-10 text-white"
            style={{ transform: `translateY(${scrollY}px)` }}
          >
            <p className="text-xl md:text-3xl lg:text-4xl font-bold">
              Richitha Reddy
            </p>
            <p className="text-sm md:text-lg">Front-End Developer</p>
            <p className="text-xs md:text-sm">richithareddie@gmail.com</p>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="relative w-full px-2 md:px-6 lg:px-20 lg:grid lg:grid-cols-[35%_65%] lg:gap-8 mt-[100vh]">

        {/* LEFT COLUMN */}
        <div>
          <Skills />
          <Details />

          {/* EDUCATION */}
          <div className="bg-white/60 backdrop-blur-lg p-8 rounded-2xl font-serif shadow-lg border border-white/40 hover:shadow-xl transition duration-300">
            <h2 className="text-3xl font-bold mb-10 text-gray-800 animate-fadeInUp">
              Education
            </h2>

            <div className="space-y-10">
              <div className="flex flex-col items-center gap-4 p-6 bg-white/60 backdrop-blur-lg rounded-2xl shadow-lg border border-white/40 hover:shadow-2xl hover:scale-105 transition-transform duration-500 ease-out animate-fadeInUp">
                <img
                  src="https://www.buffalo.edu/content/www/brand/identity/university-logo-and-marks/_jcr_content/par/image_13.img.209.auto.jpg/1762790476044.jpg"
                  className="w-28 h-28 object-contain rounded-lg animate-fadeInUp"
                  alt="University at Buffalo"
                />
                <div className="text-center animate-fadeInUp delay-150">
                  <p className="text-2xl font-semibold text-gray-800">
                    University at Buffalo
                  </p>
                  <p className="text-gray-700 mt-1">Master of Science</p>
                  <p className="text-gray-500 text-sm mt-1">
                    Data Science and Applications
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div>

          <div className="backdrop-blur-lg bg-white/60 mt-2 p-8 rounded-lg shadow-lg">
            <ProfessionalExperience />
          </div>

          <div className="backdrop-blur-lg bg-white/60 my-2 p-4 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold mb-4 text-gray-800 font-serif tracking-wider">
              Projects
            </h2>
            <ProjectSection />
          </div>

          <div className="backdrop-blur-lg bg-white/60 my-2 p-3 rounded-lg shadow-lg">
            <h2 className="text-3xl font-bold mb-4 text-gray-800 font-serif tracking-wider">
              Certifications
            </h2>
            <CertificationsSection />
          </div>

          {/* CONTACT ME */}
          <div className="backdrop-blur-lg bg-white/60 my-2 p-3 rounded-lg shadow-lg">
            <ContactMe />
          </div>

        </div>

      </div>
    </div>
  );
}

export default App;