import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  const whatsappNumber = "96555899145"; // Kuwait number (no "+" or spaces)
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <section id="contact" className="px-6 py-16 max-w-6xl mx-auto text-center">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <p className="text-gray-600 mb-8">
        For quick bookings or inquiries, contact us directly on WhatsApp!
      </p>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 bg-[#25D366] text-white px-6 py-3 rounded-full shadow-md hover:scale-105 transition-transform duration-300"
      >
        <FaWhatsapp className="text-2xl" />
        Chat on WhatsApp
      </a>
    </section>
  );
};

export default Contact;
