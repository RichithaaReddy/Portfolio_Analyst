// Projects.js
import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

const ProjectSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      projectName: "AcademeAdvice Hub",
      description:
        "Random Forest Classifier predicts students' semester outcomes. Helps early identification of at-risk students. Accuracy: 89.6%",
      techStack: ["Python", "Machine Learning"],
      image:
        "https://images.unsplash.com/photo-1590608897129-79f2be2b1484?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com/yourusername/AcademeAdviceHub",
      live: "#",
    },
    {
      projectName: "College Management System",
      description:
        "NextJS + Tailwind app for colleges: circular distribution, leave submission, attendance tracking.",
      techStack: ["NextJS", "Tailwind CSS"],
      image:
        "https://images.unsplash.com/photo-1581090700227-67c6c1e07f4e?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com/yourusername/CollegeManagementSystem",
      live: "#",
    },
    {
      projectName: "Pomegranate Disease Detection",
      description:
        "Web app helps farmers detect pomegranate fruit diseases using YOLOv8. Localization & classification included.",
      techStack: ["Python", "Deep Learning", "Streamlit"],
      image:
        "https://images.unsplash.com/photo-1571047279780-9c6f2c6e28e7?auto=format&fit=crop&w=800&q=80",
      github: "https://github.com/yourusername/PomegranateDiseaseDetection",
      live: "#",
    },
  ];

  return (
    <div className="w-full flex my-7 flex-col items-center gap-10">


      <div className="grid md:grid-cols-3 gap-6 w-full">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white/60 backdrop-blur-lg rounded-3xl shadow-lg border border-white/30 overflow-hidden cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            onClick={() => setSelectedProject(index)}
          >
            {/* Image */}
            {project.image && (
              <img
                src={project.image}
                alt={project.projectName}
                className="w-full h-48 object-cover rounded-t-3xl"
              />
            )}

            <div className="p-5">
              <h3 className="text-lg md:text-xl font-bold text-blue-700">
                {project.projectName}
              </h3>

              <div className="flex flex-wrap gap-2 mt-2">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-blue-100 text-blue-900 px-2 py-1 rounded-full text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal / Popup */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 relative shadow-2xl animate-fadeInUp">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 transition"
            >
              <FaTimes size={20} />
            </button>

            {/* Project Image */}
            {projects[selectedProject].image && (
              <img
                src={projects[selectedProject].image}
                alt={projects[selectedProject].projectName}
                className="w-full h-56 object-cover rounded-2xl mb-4"
              />
            )}

            <h3 className="text-2xl font-bold text-blue-700 mb-2">
              {projects[selectedProject].projectName}
            </h3>

            <div className="flex flex-wrap gap-2 mb-4">
              {projects[selectedProject].techStack.map((tech, i) => (
                <span
                  key={i}
                  className="bg-blue-100 text-blue-900 px-2 py-1 rounded-full text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="text-gray-700 mb-4">{projects[selectedProject].description}</p>

            <div className="flex gap-4">
              {projects[selectedProject].github && (
                <a
                  href={projects[selectedProject].github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium transition"
                >
                  <FaGithub /> GitHub
                </a>
              )}
              {projects[selectedProject].live && (
                <a
                  href={projects[selectedProject].live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900 font-medium transition"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectSection;