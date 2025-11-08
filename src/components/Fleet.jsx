import React, { useState, useEffect } from "react";

const Fleet = () => {
  const fleetData = [
    {
      name: "Sedan",
      desc: "Comfortable and efficient for city rides.",
      img: "/pardo.jpeg",
    },
    {
      name: "SUV",
      desc: "Spacious and powerful for long rides.",
      img: "/pardo.jpeg",
    },
    {
      name: "Minivan",
      desc: "Ideal for families and airport transfers.",
      img: "/pardo.jpeg",
    },
    {
      name: "Premium",
      desc: "Luxury experience for business or events.",
      img: "/pardo.jpeg",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % fleetData.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [fleetData.length]);

  return (
    <section id="fleet" className="px-6 py-16 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-8">Our Cars</h2>

      <div className="relative overflow-hidden rounded-2xl shadow-lg">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {fleetData.map((car, index) => (
            <div
              key={index}
              className="min-w-full flex flex-col items-center justify-center bg-white p-6"
            >
              <img
                src={car.img}
                alt={car.name}
                className="w-full max-w-md h-64 object-cover rounded-xl shadow-md mb-4"
              />
              <h3 className="font-semibold text-xl">{car.name}</h3>
              <p className="text-gray-600">{car.desc}</p>
            </div>
          ))}
        </div>

        {/* Dots navigation */}
        <div className="flex justify-center mt-4 space-x-2">
          {fleetData.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${
                current === index ? "bg-[#f5a623]" : "bg-gray-300"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Fleet;
