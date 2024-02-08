import { useEffect, useState } from "react";
import "./App.css";
import { IoLink } from "react-icons/io5";
import ProjectSection from './projects';
import CertificationsSection from './certificates'
const ExperienceDetails = ({ company, role, description }) => (
<div className="">
  <h3 className="text-2xl font-bold text-blue-700 mb-3">{company}</h3>
  <p className="text-lg font-semibold mb-2">{role}</p>
  <div className="border-t border-gray-300 pt-3">
    <p className="text-base mt-3">{description}</p>
  </div>
</div>

);

const ProfessionalExperience = () => {
  const [selectedExperience, setSelectedExperience] = useState(null);

  const experiences = [
    { company: 'Provast', role: 'Front End Developer', description: 'A team of 6 developers, building the entire version 2 of this startup companyContributing as a Full Stack Developer for constructing "Resume-Builder" and "job portal".Benefiting 1600+ users from 2 different colleges.' },
    { company: 'Salesforce', role: 'Developer', description: 'Gained practical knowledge and skills on Salesforce Environment.Designed a HIV website utilizing this platform' },
    { company: 'TTPOC', role: 'Front End Developer', description: 'Developing web pages from scratch as a freelance web developer, utilizing HTML, CSS, and JavaScript.Building a live application of TTPOC utilized by all placement officers across Telangana.' },
  ];

  const handleExperienceClick = (index) => {
    setSelectedExperience(index === selectedExperience ? null : index);
  };

  return (
    <div className="bg-gray-100  mx-1 lg:mx-10 mt-1 p-4 md:p-8 rounded-lg shadow-lg">
  <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-gray-800 font-serif tracking-wider">
    Professional Experience
  </h2>
  <div className="flex flex-wrap justify-center gap-4">
    {experiences.map((experience, index) => (
      <div
        key={index}
        className={`cursor-pointer border p-2 md:p-4 ${
          selectedExperience === index ? 'border-blue-500' : 'border-gray-300'
        }`}
        onClick={() => handleExperienceClick(index)}
      >
        <h3 className="text-base md:text-lg text-center font-semibold mb-1 md:mb-2">
          {experience.company}
        </h3>
      </div>
    ))}
  </div>
  {selectedExperience !== null && (
    <div className="mt-4 mx-1 ld:mx-10 md:mt-6">
      <ExperienceDetails {...experiences[selectedExperience]} />
    </div>
  )}
</div>


  
  );
};


function App() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrollY]);
  const projects = [
    {
      projectName: 'AcademeAdvice Hub',
      description: 'This project utilizes a Random Forest Classifier to predict whether students will pass or fail their fourth semester. Achieving an accuracy of 89.6%, the model serves as a valuable tool for early identification of at-risk students, enabling educational institutions to provide focused interventions and support to prevent academic challenges.',
      techStack: 'Machine Learning, python',
    },
    {
      projectName: 'College management system',
      description: 'Designed a NextJS, Tailwind CSS application web application to facilitate colleges and students with circular distribution, leave letter submission, and attendance management.',
      techStack: 'Next JS, Tailwind CSS',
    },
    {
      projectName: 'Localisation and Classification of Pomegranate Disease Using Deep Learning Techniques',
      description: 'Helps farmers to detect the promegranate fruit disease using this web application, Developing the model using YOLOV8',
      techStack: 'Deep Learning, Streamlit, Python',
    },
    // Add more projects as needed
  ];
  return (
    <div className="App min-h-screen">
      {/* Image */}
      <div className="relative w-full h-screen overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center fixed bg-gray-800 opacity-75"
          style={{
            backgroundImage:
              "url(https://res.cloudinary.com/dbenkbws8/image/upload/v1707322322/richi_l0hr0a_792b11.jpg)",
          }}
        >
          <div
            className="absolute top-0 left-0 w-full h-full bg-gray-800 opacity-75 transition-opacity"
            style={{ opacity: scrollY < 100 ? 0.75 : 0 }}
          ></div>
          <div
            className="absolute bottom-0 left-0 w-full p-4 text-white transition-transform"
            style={{ transform: `translateY(${scrollY}px)` }}
          >
            <p className="text-xl font-bold mb-2">Richitha Reddy</p>
            <p className="text-sm">Front-End Developer</p>
            <p className="text-sm">richithareddie@gmail.com</p>
          </div>
        </div>
      </div>
      <div className="absolute w-full">
        {/* Skills */}
        <div className="  bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-gray-800 font-serif tracking-wider">
            Skills
          </h2>
          <ul className="list-disc pl-4 text-gray-700 font-serif">
            <li className="text-base mb-2">UI/UX Designer</li>
            <li className="text-base mb-2">Tailwind CSS</li>
            <li className="text-base mb-2">React JS</li>
            <li className="text-base mb-2">Machine Learning</li>
            <li className="text-base mb-2">Deep Learning</li>
            <li className="text-base mb-2">MERN Stack</li>
          </ul>
        </div>
        {/* links */}
        <div className="bg-white my-2 p-4  rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-gray-800 font-serif tracking-wider">
            Details
          </h2>
          <div className="flex w-full mx-auto">
            <div className="w-[50%] flex mb-2">
              <IoLink className="text-blue-600 mr-2 mt-1" />
              <a
                href="https://www.linkedin.com/in/richitha-reddy-657b08220/"
                className="text-blue-600  underline"
              >
                LinkedIn
              </a>
            </div>
            <div className="w-[50%] flex mb-2">
              <IoLink className="text-blue-600 mr-2 mt-1 " />
              <a
                href="https://github.com/RichithaaReddy"
                className="text-blue-600  underline"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="bg-white  rounded-lg shadow-lg pb-6">
          <h2 className="text-3xl pt-8 font-bold mb-4 text-gray-800 font-serif tracking-wider">
            Education
          </h2>
          <div className="flex w-[100%] px-3 ">
            <div className="w-[32%]">
              <img src="https://upload.wikimedia.org/wikipedia/en/4/4c/Cvrh.ibp.jpg" />
            </div>
            <div className="w-[68%] pt-2">
              <p className="text-[15px] font-semibold">
                CVR College of Engineering
              </p>
              <p className="text-[14px]">Bachelor of Technology</p>
              <p className="text-[14px]">Information Technology</p>
            </div>
          </div>
          <div className="m-3 border-2 py-4 border-blue-100 bg-blue-50">
            <p className="text-xl font-semibold pb-3">Achievements</p>
            <p>IEEE CVR SB - Marketing Lead</p>
            <p>LDC STP - Core Committee Member</p>
            <p>Game Devz - Social Media Lead</p>
            <p>Sankeethika 2023 - Winner</p>
            <p>Inter College Debate Competiton Winner</p>
          </div>
        </div>
        {/* experience */}
          <div className="  bg-white mt-2 p-8 rounded-lg shadow-lg">
            <ProfessionalExperience />

          </div>
        {/* Project */}
        <div className="bg-white my-2 p-4  rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold mb-4 text-gray-800 font-serif tracking-wider">
            Projects
          </h2>
          <ProjectSection />

        </div>
        {/* Certification */}
        <div className="bg-white my-2 p-4  rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold mb-4 text-gray-800 font-serif tracking-wider">
    Certifications
  </h2>
  <CertificationsSection />
        </div>
      </div>
    </div>
  );
}

export default App;
