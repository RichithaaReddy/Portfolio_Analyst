// Details.js
import React from "react";
import { IoLink } from "react-icons/io5";

const detailsLinks = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/richitha-reddy-657b08220/",
  },
  {
    name: "GitHub",
    url: "https://github.com/RichithaaReddy",
  },
];

const Details = () => {
  return (
    <div className="bg-white/70 backdrop-blur-md my-3 p-5 rounded-2xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-semibold font-serif text-gray-800 mb-4 tracking-wide">
        Details
      </h2>

      <div className="flex flex-col gap-3">
        {detailsLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            className="flex items-center justify-between bg-blue-50 text-blue-900 px-4 py-3 rounded-xl 
            transition-all duration-300 hover:bg-blue-100 active:scale-95"
          >
            <div className="flex items-center gap-3">
              <IoLink className="text-lg" />
              <span className="font-medium">{link.name}</span>
            </div>
            <span className="text-sm opacity-70">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Details;