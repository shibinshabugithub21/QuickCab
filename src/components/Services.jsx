import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const Services = () => {
  const services = [
    {
      title: "Airport Transfer",
      description: "Flight tracking and fixed rates to/from airports.",
    },
    {
      title: "Hourly Hire",
      description: "Book by the hour — for errands, meetings or events.",
    },
    {
      title: "Outstation",
      description:
        "Enjoy comfortable and reliable intercity rides with professional drivers.",
    },

    {
      title: "College Ride",
      description: "Safe and reliable rides for daily commutes to college.",
    },
    {
      title: "Shopping Trips",
      description: "Comfortable rides for mall visits or quick shopping runs.",
    },
    {
      title: "School Ride",
      description: "Secure and punctual school transportation for students.",
    },
  ];

  return (
    <section id="services" className="px-6 py-16 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-2 text-center">Our Services</h2>
      <p className="text-gray-600 mb-8 text-center">We serve both short city trips and long rides all over Kuwait.</p>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
      >
        {services.map((service, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white p-6 rounded-xl shadow-md hover:bg-[#f5a623] hover:text-black transition-all duration-300 cursor-pointer text-center">
              <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
              <p className="text-gray-500">{service.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Services;
