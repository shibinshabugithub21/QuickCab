// import React from "react";

// const HeroSection = () => {
//   return (
// <section
//   className="relative bg-cover bg-center bg-no-repeat grid md:grid-cols-2 gap-8 items-center px-6 py-12 max-w-6xl mx-auto"
//   style={{ backgroundImage: "url('/prado.jpeg')" }}
// >
//   <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg">
//     <h1 className="text-4xl font-extrabold leading-tight mb-3 text-gray-900">
//       Get a taxi in minutes — anywhere, anytime.
//     </h1>
//     <p className="text-gray-700 mb-6">
//       QuickCab connects you to trusted drivers for airport transfers, city
//       rides, and hourly hires. Transparent fares, live tracking, and 24/7
//       support.
//     </p>

//     <div className="flex gap-3 mt-4">
//       <div className="bg-white shadow-md px-4 py-3 rounded-lg text-center">
//         <strong>24/7</strong>
//         <div className="text-gray-500 text-sm">Always available</div>
//       </div>
//       <div className="bg-white shadow-md px-4 py-3 rounded-lg text-center">
//         <strong>Fixed fares</strong>
//         <div className="text-gray-500 text-sm">No surprises</div>
//       </div>
//       <div className="bg-white shadow-md px-4 py-3 rounded-lg text-center">
//         <strong>Safety</strong>
//         <div className="text-gray-500 text-sm">Verified drivers</div>
//       </div>
//     </div>
//   </div>

//   {/* <div className="bg-white/90 p-6 rounded-xl shadow-lg">
//     <form className="flex flex-col gap-3">
//       <input
//         type="text"
//         placeholder="Pickup location"
//         className="p-3 border rounded-lg"
//       />
//       <input
//         type="text"
//         placeholder="Drop-off location"
//         className="p-3 border rounded-lg"
//       />
//       <input type="datetime-local" className="p-3 border rounded-lg" />
//       <button className="bg-[#f5a623] font-bold py-3 rounded-lg text-black">
//         Book Ride
//       </button>
//     </form>
//   </div> */}
//           <div className="flex justify-center">
//           <img
//             src="/wall.png"
//             alt="Taxi car"
//  className="w-full max-w-md rounded-xl shadow-lg object-cover"          />
//         </div>
// </section>

//   );
// };

// export default HeroSection;



import React, { useState, useEffect } from "react";

const HeroSection = () => {
  const images = ["/pardo.jpeg", "/landcruise.jpg", "/lc70.jpg"];
  const [current, setCurrent] = useState(0);

  // Auto-slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative text-gray-900 bg-white overflow-hidden">
      <div className="grid md:grid-cols-2 gap-8 items-center px-6 py-20 max-w-6xl mx-auto">
        {/* Left content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3 text-gray-900">
            Get a taxi in minutes — anywhere, anytime.
          </h1>
          <p className="text-gray-600 mb-6 ul ">    
            Trusted drivers for airport transfers, city
            rides, and hourly hires. Transparent fares, live tracking, and 24/7
            support.
          </p>

         <div className="flex flex-wrap gap-4 mt-4 justify-center">
  {[
    { title: "24/7", desc: "Always available" },
    { title: "Fixed fares", desc: "No surprises" },
    { title: "Safety", desc: "Verified drivers" },
  ].map((item, index) => (
    <div
      key={index}
      className="bg-white shadow-md px-6 py-4 rounded-lg text-center 
                 transition-all duration-300 transform 
                 hover:bg-[#f5a623] hover:text-black hover:-translate-y-1 
                 cursor-pointer"
    >
      <strong className="block text-lg font-semibold">{item.title}</strong>
      <div className="text-gray-500 text-sm mt-1 hover:text-black transition-colors duration-300">
        {item.desc}
      </div>
    </div>
  ))}
</div>

        </div>

        {/* Right image carousel */}
    <div className="relative w-full flex justify-center items-center">
          <img
            key={current}
            src={images[current]}
            alt="Taxi car"
            className="w-full max-w-md h-72 rounded-xl shadow-lg object-cover transition-all duration-700 ease-in-out"
          />

          {/* Dots Indicator */}
          <div className="absolute bottom-3 flex gap-2 justify-center w-full">
            {images.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  current === index ? "bg-yellow-500 scale-125" : "bg-gray-300"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
