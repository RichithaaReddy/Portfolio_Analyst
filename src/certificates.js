import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';

const CertificationsSection = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const certificates = [
    {
      name: 'Certificate 1',
      image: 'https://res.cloudinary.com/dtkvrpdtp/image/upload/v1698507893/poster_otznzp.jpg',
    },
    {
      name: 'Certificate 2',
      image: 'https://res.cloudinary.com/dtkvrpdtp/image/upload/v1698507887/cloud_t1gf6r.jpg',
    },
    {
      name: 'Certificate 3',
      image: 'https://res.cloudinary.com/dtkvrpdtp/image/upload/v1698506905/ldc_pd1i3b.jpg',
    },
    {
      name: 'Certificate 4',
      image: 'https://res.cloudinary.com/dtkvrpdtp/image/upload/v1707366205/Screenshot_2024-02-08_095302_peqvro.png',
    },
    {
      name: 'Certificate 5',
      image: 'https://res.cloudinary.com/dtkvrpdtp/image/upload/v1707366361/Screenshot_2024-02-08_095539_ddw8py.png',
    },
  ];

  const handleCertificateClick = (index) => {
    setSelectedCertificate(index === selectedCertificate ? null : index);
  };

  return (
    <div className="flex flex-wrap space-y-4 mx-4 sm:mx-8 md:mx-16">
      {certificates.map((certificate, index) => (
        <div
          key={index}
          className={`cursor-pointer relative p-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 mt-4 ${
            selectedCertificate === index ? 'border-blue-500' : 'border-gray-300'
          }`}
          onClick={() => handleCertificateClick(index)}
        >
          {selectedCertificate === index && (
            <div className="fixed top-0 left-0 w-full h-full flex items-center justify-center bg-black">
              <div className="relative max-w-full max-h-full">
                <img
                  src={certificate.image}
                  alt={certificate.name}
                  className="mx-auto max-w-full max-h-full"
                />
                <button
                  className="absolute -top-10 right-0 p-4 text-lg text-red-500"
                  onClick={() => handleCertificateClick(null)}
                >
                  <FaTimes />
                </button>
              </div>
            </div>
          )}
          {selectedCertificate === null && (
            <div className='bg-blue-50 border-blue-200 border rounded-md p-4'>
              <img
                src={certificate.image}
                alt={certificate.name}
                className={`w-full h-40 object-cover transition-opacity ${
                  selectedCertificate !== null ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <p
                className={`absolute bottom-4 left-4 text-white font-bold text-lg transition-opacity ${
                  selectedCertificate !== null ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {certificate.name}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default CertificationsSection;
