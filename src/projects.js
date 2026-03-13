"use client";

import React from "react";
import { motion } from "motion/react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    projectName: "AcademeAdvice Hub",
    description:
      "Machine learning system predicting students at academic risk using a Random Forest model with 89.6% accuracy.",
    techStack: ["Python", "Machine Learning", "Random Forest"],
    github: "#",
    live: "#",
  },
  {
    projectName: "College Management System",
    description:
      "Full-stack platform managing attendance, circulars and leave approvals built using NextJS and Tailwind.",
    techStack: ["NextJS", "Tailwind", "Full Stack"],
    github: "#",
    live: "#",
  },
  {
    projectName: "Pomegranate Disease Detection",
    description:
      "Computer vision system using YOLOv8 to detect fruit diseases from farm images.",
    techStack: ["Python", "YOLOv8", "Deep Learning", "Streamlit"],
    github: "#",
    live: "#",
  },
];

export default function ProjectSection() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

      {projects.map((project, index) => (
        <motion.div
          key={index}

          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}

          transition={{
            duration: 0.45,
            delay: index * 0.12,
            ease: "easeOut",
          }}

          whileHover={{
            y: -8,
          }}

          className="group p-6 bg-white/70 backdrop-blur-lg border border-gray-200 rounded-xl 
          shadow-sm hover:shadow-xl transition-all duration-300 ease-out"
        >

          {/* Title */}
          <h3 className="text-lg font-semibold text-gray-800 
          group-hover:text-black transition-colors duration-300">
            {project.projectName}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 mt-3 leading-relaxed">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mt-4">

            {project.techStack.map((tech, i) => (
              <motion.span
                key={i}
                whileHover={{ scale: 1.08 }}
                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-md
                transition duration-200"
              >
                {tech}
              </motion.span>
            ))}

          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gray-200 my-5"></div>

          {/* Links */}
          <div className="flex justify-between items-center text-sm">

            <a
              href={project.github}
              className="flex items-center gap-2 text-gray-600 
              hover:text-black transition-all duration-200 group-hover:translate-x-1"
            >
              <FaGithub size={15} />
              Source Code
            </a>

            <a
              href={project.live}
              className="flex items-center gap-2 text-gray-600 
              hover:text-black transition-all duration-200 group-hover:translate-x-1"
            >
              <FaExternalLinkAlt size={13} />
              Live Demo
            </a>

          </div>

        </motion.div>
      ))}

    </div>
  );
}