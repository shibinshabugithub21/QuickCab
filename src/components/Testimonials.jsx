import React from "react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Priya R.",
      text: "Fast pickup and clean car — airport transfer was flawless.",
    },
    {
      name: "Rahul S.",
      text: "Transparent pricing and professional drivers. Recommended.",
    },
  ];

  return (
    <section id="testimonials" className="px-6 py-16 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">What riders say</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="bg-white p-6 rounded-xl shadow-md">
            <strong>{r.name}</strong>
            <p className="text-gray-500 mt-2">{r.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
