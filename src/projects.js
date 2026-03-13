import React, { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

const ProjectSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      projectName: "AcademeAdvice Hub",
      description:
        "Random Forest model predicting students at risk with 89.6% accuracy.",
      techStack: ["Python", "Machine Learning"],
      image:
        "https://res.cloudinary.com/dvcc1dknd/image/upload/v1773348275/Screenshot_2026-03-12_163258_pg73cl.png",
      github: "#",
      live: "#",
    },
    {
      projectName: "College Management System",
      description:
        "NextJS + Tailwind app for attendance, circulars and leave system.",
      techStack: ["NextJS", "Tailwind"],
      image:
        "https://res.cloudinary.com/dvcc1dknd/image/upload/v1773348267/Screenshot_2026-03-12_164336_zmrzxy.png",
      github: "#",
      live: "#",
    },
    {
      projectName: "Pomegranate Disease Detection",
      description:
        "YOLOv8 model detecting fruit diseases using computer vision.",
      techStack: ["Python", "Deep Learning", "Streamlit"],
      image:
        "https://res.cloudinary.com/dvcc1dknd/image/upload/v1773292467/Pomo_detetion_smou2b.png",
      github: "#",
      live: "#",
    },
  ];

  return (
    <div className="w-full py-6">

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {projects.map((project, index) => (
          <div
            key={index}
            onClick={() => setSelectedProject(project)}
            className="group relative rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition duration-300"
          >

            {/* Image */}
            <img
              src={project.image}
              alt={project.projectName}
              className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

            {/* Icons */}
            <div className="absolute top-4 right-4 flex gap-2 z-10">

              <a
                href={project.github}
                onClick={(e) => e.stopPropagation()}
                className="bg-black/40 backdrop-blur text-white p-2 rounded-full hover:bg-black/60 transition"
              >
                <FaGithub size={14} />
              </a>

              <a
                href={project.live}
                onClick={(e) => e.stopPropagation()}
                className="bg-black/40 backdrop-blur text-white p-2 rounded-full hover:bg-black/60 transition"
              >
                <FaExternalLinkAlt size={12} />
              </a>

            </div>

            {/* Bottom project info */}
            <div className="absolute bottom-0 p-5 text-white z-10">

              <h3 className="text-lg font-semibold">
                {project.projectName}
              </h3>

              <p className="text-sm text-gray-200 mt-1 line-clamp-2">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-3">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs bg-white/20 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>

          </div>
        ))}

      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">

          <div className="bg-white rounded-xl max-w-xl w-full p-6 relative animate-[fadeIn_.25s_ease]">

            {/* Close */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <FaTimes />
            </button>

            {/* Image */}
            <img
              src={selectedProject.image}
              alt={selectedProject.projectName}
              className="w-full h-56 object-cover rounded-lg mb-5"
            />

            <h3 className="text-xl font-semibold mb-2">
              {selectedProject.projectName}
            </h3>

            <p className="text-gray-600 text-sm mb-4">
              {selectedProject.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {selectedProject.techStack.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs bg-gray-100 px-2 py-1 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-6 text-sm font-medium">

              <a
                href={selectedProject.github}
                className="flex items-center gap-2 hover:text-black"
              >
                <FaGithub /> Code
              </a>

              <a
                href={selectedProject.live}
                className="flex items-center gap-2 hover:text-black"
              >
                <FaExternalLinkAlt /> Demo
              </a>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default ProjectSection;