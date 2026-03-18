import {
  Facebook,
  Instagram,
  Phone,
  Mail,
  MapPin,
  Plus,
  Minus
} from "lucide-react";
import { useState } from "react";

export default function Footer() {

  const [openQuick, setOpenQuick] = useState(false);
  const [openContact, setOpenContact] = useState(false);

  return (
    <footer className="bg-gradient-to-r from-sky-700 via-cyan-500 to-blue-500 text-white">

      <div className="max-w-7xl mx-auto px-5 py-10 md:grid md:grid-cols-3 md:gap-10">

        {/* Company */}
        <div className="mb-8 md:mb-0 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
            <img
              src="/images/Energy-enterprises-logo.png"
              alt="logo"
              className="h-14 w-auto"
            />
            <h2 className="text-xl font-bold">
              Energy Enterprises
            </h2>
          </div>

          <p className="text-blue-100 text-sm leading-relaxed">
            Energy Enterprises provides advanced RO water purification
            solutions designed for homes, offices, and industries.
            Our mission is to deliver safe, pure, and healthy drinking
            water with reliable service and high-quality products.
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-5 md:mb-0">

          <button
            onClick={() => setOpenQuick(!openQuick)}
            className="w-[80%] mx-auto md:w-auto md:mx-0 relative flex items-center justify-between bg-white text-gray-800 pr-4 py-2 rounded-xl shadow-md md:bg-transparent md:text-white md:p-0 md:shadow-none"
          >
            <span className="mx-6 md:mx-0 font-semibold text-base">
              Quick Links
            </span>

            <span className="absolute right-4 md:hidden">
  {openQuick ? <Minus size={18} /> : <Plus size={18} />}
</span>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              openQuick ? "max-h-60 mt-4" : "max-h-0"
            } md:max-h-full md:mt-4`}
          >
            <ul className="space-y-3 text-center text-blue-100 md:text-left">
              <li><a href="/" className="hover:text-orange-400">Home</a></li>
              <li><a href="/OurProductspage" className="hover:text-orange-400">Our Products</a></li>
              <li><a href="/Enquiry" className="hover:text-orange-400">Enquiry</a></li>
              <li><a href="/Contactpage" className="hover:text-orange-400">Contact</a></li>
            </ul>
          </div>

        </div>

        {/* Contact */}
        <div>

          <button
            onClick={() => setOpenContact(!openContact)}
            className="w-[80%] mx-auto md:w-auto md:mx-0 relative flex items-center justify-between bg-white text-gray-800 pr-4 py-2 rounded-xl shadow-md md:bg-transparent md:text-white md:p-0 md:shadow-none"
          >
            <span className="mx-6 md:mx-0 font-semibold text-base">
              Contact Us
            </span>
<span className="absolute right-4 md:hidden">
  {openContact ? <Minus size={18} /> : <Plus size={18} />}
</span>
          </button>

          <div
            className={`overflow-hidden transition-all duration-300 ${
              openContact ? "max-h-80 mt-4" : "max-h-0"
            } md:max-h-full md:mt-4`}
          >

            <div className="space-y-3 text-blue-100 text-sm text-center md:text-left">

              <div className="flex items-center gap-2 hover:text-orange-400 justify-center md:justify-start">
                <Phone size={16} />
                <a href="tel:+919952017517">+91 99520 17517</a>
              </div>

              <div className="flex items-center gap-2 hover:text-orange-400 justify-center md:justify-start">
                <Mail size={16} />
                <a href="mailto:energyenterprises@gmail.com">
                  energyenterprises@gmail.com
                </a>
              </div>

              <div className="flex items-start gap-2 justify-center md:justify-start">
                <MapPin size={16} className="mt-1" />
                <p>
                  GV Towers, Shop No1, No12 <br />
                  Pillayarkovil 2nd Street, Pasuvancheri <br />
                  Madambakkam, Chennai – 600126
                </p>
              </div>

              <div className="flex justify-center md:justify-start gap-4 pt-2">
                <a href="#" className="hover:text-orange-400">
                  <Facebook size={20} />
                </a>
                <a href="#" className="hover:text-orange-400">
                  <Instagram size={20} />
                </a>
              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="border-t border-blue-400 text-center py-4 text-sm text-blue-100">
        © 2026 Energy Enterprises. All Rights Reserved.
      </div>

    </footer>
  );
}