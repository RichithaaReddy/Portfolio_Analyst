import React from "react";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { IoOpenOutline } from "react-icons/io5";

const detailsLinks = [
  {
    name: "LinkedIn",
    description: "Connect with me professionally",
    url: "https://www.linkedin.com/in/richitha-reddy-657b08220/",
    icon: <FaLinkedin />,
    color: "hover:bg-blue-50",
  },
  {
    name: "GitHub",
    description: "Explore my projects and code",
    url: "https://github.com/RichithaaReddy",
    icon: <FaGithub />,
    color: "hover:bg-gray-100",
  },
];

const Details = () => {
  return (
    <div className="bg-white/70 backdrop-blur-lg my-4 p-6 rounded-2xl shadow-lg border border-gray-100">
      
      <h2 className="text-2xl font-semibold font-serif text-gray-800 mb-5 tracking-wide">
        Connect With Me
      </h2>

      <div className="flex flex-col gap-4">
        {detailsLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group flex items-center justify-between p-4 rounded-xl border border-gray-200 
            transition-all duration-300 ${link.color} hover:shadow-md`}
          >
            
            <div className="flex items-center gap-4">
              
              {/* Icon */}
              <div className="text-2xl text-gray-700 group-hover:scale-110 transition">
                {link.icon}
              </div>

              {/* Text */}
              <div>
                <p className="font-semibold text-gray-800">{link.name}</p>
                <p className="text-sm text-gray-500">{link.description}</p>
              </div>

            </div>

            {/* Arrow */}
            <IoOpenOutline className="text-xl text-gray-500 group-hover:translate-x-1 transition" />
          </a>
        ))}
      </div>
    </div>
  );
};

export default Details;