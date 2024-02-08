// Projects.js
import React, { useState } from 'react';

const ProjectSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      projectName: 'AcademeAdvice Hub',
      description: 'This project utilizes a Random Forest Classifier to predict whether students will pass or fail their fourth semester. Achieving an accuracy of 89.6%, the model serves as a valuable tool for early identification of at-risk students, enabling educational institutions to provide focused interventions and support to prevent academic challenges.',
      techStack: 'Machine Learning, python',
    },
    {
      projectName: 'College Management System',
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

  const handleProjectClick = (index) => {
    setSelectedProject(index === selectedProject ? null : index);
  };

  return (
    <div>
      <div className="flex space-x-4 justify-center mx-16">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`cursor-pointer  border px-2 py-2 ${
              selectedProject === index ? 'border-blue-500' : 'border-gray-300'
            }`}
            onClick={() => handleProjectClick(index)}
          >
            <h3 className="text-[10px] text-center mx-2 font-semibold">{index + 1}</h3>
          </div>
        ))}
      </div>
      {selectedProject !== null && (
        <div className="mt-4">
          {/* Render details of the selected project here */}
          <h3 className='font-bold font-serif text-lg text-blue-700'>{projects[selectedProject].projectName}</h3>
          <h4 className='font-semibold p-2 tracking-wide'>{projects[selectedProject].techStack}</h4>
          <p>{projects[selectedProject].description}</p>
          {/* Add other details as needed */}
        </div>
      )}
    </div>
  );
};

export default ProjectSection;
