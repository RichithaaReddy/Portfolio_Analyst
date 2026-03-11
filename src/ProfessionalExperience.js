import { useState } from "react";

const ExperienceDetails = ({ company, role, description }) => (
   <div className="bg-white/50 backdrop-blur-lg rounded-2xl p-4 shadow-md border border-white/30 hover:shadow-lg transition-transform duration-300">
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
      <h3 className="text-lg sm:text-xl font-semibold text-blue-600">{company}</h3>
      <span className="text-gray-700 font-medium text-sm sm:text-base">{role}</span>
    </div>
    <p className="mt-2 text-gray-600 text-sm sm:text-base leading-snug">
      {description}
    </p>
  </div>
);

const ProfessionalExperience = () => {
  const [selectedExperience, setSelectedExperience] = useState(null);

  const experiences = [
    {
      company: "Provast",
      role: "Front End Developer",
      description:
        'Worked in a team of 6 developers building version 2 of a startup platform. Contributed to developing a "Resume Builder" and job portal benefiting 1600+ users across 2 colleges.',
    },
    {
      company: "Salesforce",
      role: "Developer",
      description:
        "Gained hands-on experience with Salesforce environment and developed an HIV awareness website.",
    },
    {
      company: "TTPOC",
      role: "Front End Developer",
      description:
        "Built web pages using HTML, CSS and JavaScript and contributed to a live application used by placement officers across Telangana.",
    },
  ];

  const handleExperienceClick = (index) => {
    setSelectedExperience(index === selectedExperience ? null : index);
  };

  return (
    <div className="bg-gray-100 backdrop-blur-lg  mx-1 lg:mx-10 mt-1 p-4 md:p-8 rounded-lg shadow-lg">
      <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 font-serif tracking-wider">
        Professional Experience
      </h2>

      <div className="flex flex-wrap justify-center md:justify-start gap-4">
        {experiences.map((experience, index) => (
          <div
            key={index}
            className={`cursor-pointer border p-2 md:p-4 ${
              selectedExperience === index
                ? "border-blue-500"
                : "border-gray-300"
            }`}
            onClick={() => handleExperienceClick(index)}
          >
            <h3 className="text-base md:text-lg text-center font-semibold">
              {experience.company}
            </h3>
          </div>
        ))}
      </div>

      {selectedExperience !== null && (
        <div className="mt-4 md:mt-6">
          <ExperienceDetails {...experiences[selectedExperience]} />
        </div>
      )}
    </div>
  );
};

export default ProfessionalExperience;