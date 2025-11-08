import React from "react";

const HowItWorks = () => {
  const steps = [
    {
      title: "1. Book your ride",
      desc: "Choose your pickup and drop-off locations.",
    },
    {
      title: "2. Get picked up",
      desc: "Your nearby driver will arrive on time.",
    },
    {
      title: "3. Pay at drop point",
      desc: "Complete your payment once you reach your destination.",
    },
  ];

  return (
    <section id="how" className="px-6 py-16 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-8">How It Works</h2>

      <div className="grid md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            <div className="text-4xl font-extrabold text-[#f5a623] mb-3">
              {index + 1}
            </div>
            <h4 className="font-semibold text-xl mb-2">{step.title}</h4>
            <p className="text-gray-600">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
