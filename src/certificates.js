import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";

const CertificationsSection = () => {
  const [selected, setSelected] = useState(null);

  const certificates = [
    {
      name: "Deep Learning Certification",
      image:
        "https://res.cloudinary.com/dtkvrpdtp/image/upload/v1698507893/poster_otznzp.jpg",
    },
    {
      name: "Cloud Computing Certification",
      image:
        "https://res.cloudinary.com/dtkvrpdtp/image/upload/v1698507887/cloud_t1gf6r.jpg",
    },
    {
      name: "Machine Learning Certification",
      image:
        "https://res.cloudinary.com/dtkvrpdtp/image/upload/v1698506905/ldc_pd1i3b.jpg",
    },
    {
      name: "Data Analytics Certification",
      image:
        "https://res.cloudinary.com/dtkvrpdtp/image/upload/v1707366205/Screenshot_2024-02-08_095302_peqvro.png",
    },
    {
      name: "AI Certification",
      image:
        "https://res.cloudinary.com/dtkvrpdtp/image/upload/v1707366361/Screenshot_2024-02-08_095539_ddw8py.png",
    },
  ];

  return (
    <section className="p-3 md:px-16 ">


      {/* Mobile Scroll */}
      <div className="flex gap-5 overflow-x-auto md:hidden pb-4">

        {certificates.map((cert, index) => (
          <div
            key={index}
            onClick={() => setSelected(cert)}
            className="min-w-[260px] bg-white rounded-xl shadow-md overflow-hidden"
          >
            <img
              src={cert.image}
              alt={cert.name}
              className="h-32 w-full m-2 object-cover"
            />
            <div className="p-3">
              <p className="font-semibold text-gray-700">{cert.name}</p>
            </div>
          </div>
        ))}

      </div>

      {/* Desktop Grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-8">

        {certificates.map((cert, index) => (
          <div
            key={index}
            onClick={() => setSelected(cert)}
            className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-xl transition"
          >
            <img
              src={cert.image}
              alt={cert.name}
              className="h-48 w-full object-cover rounded-t-xl"
            />
            <div className="p-4">
              <p className="font-semibold text-gray-700">{cert.name}</p>
            </div>
          </div>
        ))}

      </div>

      {/* Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6">

          <div className="relative max-w-4xl w-full">

            <button
              onClick={() => setSelected(null)}
              className="absolute -top-12 right-0 text-white text-2xl"
            >
              <FaTimes />
            </button>

            <img
              src={selected.image}
              alt={selected.name}
              className="rounded-xl w-full max-h-[85vh] object-contain"
            />

            <p className="text-white text-center mt-4 text-lg font-semibold">
              {selected.name}
            </p>

          </div>

        </div>
      )}

    </section>
  );
};

export default CertificationsSection;