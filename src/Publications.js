import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const publications = [
  {
    title: "MINDCURE: Website to Guide Mental Health using Machine Learning",
    journal: "International Journal of Computer Engineering & Research Trends",
    year: "2023",
    authors: "Richitha Reddy Pisati",
    description:
      "A machine learning powered mental health platform that detects depression, anxiety and stress levels using the DASS21 questionnaire and recommends personalized wellness activities.",
    link: "https://doi.org/10.22362/ijcert/2023/v10/i09/v10i091",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Publications = () => {
  return (
    <div className="space-y-6">
      {publications.map((pub, index) => (
        <motion.div
          key={index}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          whileHover={{ scale: 1.03 }}
          className="p-6 rounded-xl border border-gray-200 bg-white/70 backdrop-blur-lg shadow-sm hover:shadow-xl transition duration-300"
        >
          <motion.h3
            className="text-lg font-semibold text-gray-800"
            whileHover={{ color: "#1f2937" }}
          >
            {pub.title}
          </motion.h3>

          <p className="text-sm text-gray-600 mt-1">{pub.authors}</p>

          <p className="text-sm text-gray-500 mt-1">
            {pub.journal} • {pub.year}
          </p>

          <p className="text-sm text-gray-700 mt-3 leading-relaxed">
            {pub.description}
          </p>

          <motion.a
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 5 }}
            className="inline-flex items-center gap-2 mt-4 text-blue-600 font-medium hover:underline"
          >
            View Publication <FaExternalLinkAlt />
          </motion.a>
        </motion.div>
      ))}
    </div>
  );
};

export default Publications;