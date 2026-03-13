import React from "react";

const brands = [
  {
    name: "Prochal Technologies Pvt Limited",
    link: "#",
  },
  {
    name: "TELANGANA TRAINING & PLACEMENT OFFICERS CONSORTIUM",
    link: "https://www.ttpoconsortium.com/",
  },
  {
    name: "Vayam Designers",
    link: "https://www.vayamdesigners.com/",
  },
];

const Brands = () => {
  const duplicatedBrands = [...brands, ...brands];

  return (
    <div className="relative overflow-hidden w-full py-4">

      {/* fade edges */}
      <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
      <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-white 50 to-transparent z-10"></div>

      {/* moving bar */}
      <div className="flex gap-14 animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">

        {duplicatedBrands.map((brand, index) => (
          <a
            key={index}
            href={brand.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700  underline font-serif font-extrabold text-md hover:text-black transition duration-300"
          >
            {brand.name}
          </a>
        ))}

      </div>

      {/* animation */}
      <style>
        {`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
          width: max-content;
        }
        `}
      </style>

    </div>
  );
};

export default Brands;