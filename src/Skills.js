// Skills.js
import React from "react";

const skillsList = [
  "UI / UX Design",
  "Tailwind CSS",
  "React JS",
  "Deep Learning",
  "Machine Learning",
  "MERN Stack",
];

const Skills = () => {
  return (
    <div className="bg-white/60 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/40">
      <h2 className="text-2xl md:text-3xl font-serif font-semibold text-gray-800 mb-6 tracking-wide">
        Skills
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {skillsList.map((skill, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-xl bg-blue-50 font-serif text-blue-900 text-center font-medium 
              cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-md
              opacity-0 animate-fadeUp`}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            {skill}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;