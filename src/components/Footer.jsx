import React from "react";
import { FaWhatsapp, FaInstagram, FaFacebookF } from "react-icons/fa";
import { MdEmail, MdPhone } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-[#0b1220] text-gray-300 pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 sm:grid-cols-2 gap-8">

        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white text-black w-10 h-10 flex items-center justify-center rounded-lg font-extrabold">
              Q
            </div>
            <span className="font-bold text-lg text-white">QuickCab</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Reliable rides across Kuwait — airport transfers, city rides,
            hourly hires, and more. Your trusted travel partner 24/7.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="hover:text-[#f5a623] transition">Home</a></li>
            <li><a href="#services" className="hover:text-[#f5a623] transition">Services</a></li>
            <li><a href="#fleet" className="hover:text-[#f5a623] transition">Our Fleet</a></li>
            <li><a href="#contact" className="hover:text-[#f5a623] transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-semibold text-white mb-3">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <MdEmail className="text-[#f5a623]" /> support@quickcab.example
            </li>
            <li className="flex items-center gap-2">
              <MdPhone className="text-[#f5a623]" /> +965 558 99145
            </li>
            <li>
              <a
                href="https://wa.me/96555899145"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#25D366] transition"
              >
                <FaWhatsapp className="text-[#25D366]" /> Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="font-semibold text-white mb-3">Follow Us</h4>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-[#f5a623] transition"><FaInstagram /></a>
            <a href="#" className="hover:text-[#f5a623] transition"><FaFacebookF /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-10 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} QuickCab — All rights reserved.
        <br />
        <span className="text-gray-400">Made with ❤️ • Safety First</span>
      </div>
    </footer>
  );
};

export default Footer;
