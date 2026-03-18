import { Link } from "react-router-dom";
import { FaPhoneAlt } from "react-icons/fa";
import { useState } from "react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);

  return (
    <div>

      {/* TOP HEADER */}  
      <div className="bg-gradient-to-r from-sky-700 via-cyan-500 to-blue-300">

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 py-3 gap-4">

          {/* Logo + Title */}
          <div className="flex items-center gap-4">

            <img
              src="/images/Energy-enterprises-logo.png"
              alt="logo"
              className="h-16 w-auto"
            />

            <div>
              <h1 className="text-1xl font-bold text-white">
                ENERGY ENTERPRISES
              </h1>
            </div>

          </div>

          {/* Phone */}
          <div className="flex items-center gap-2 text-white font-bold text-lg">

            <FaPhoneAlt className="text-orange-400" />

            <a href="tel:+919952017517" className="block hover:text-orange-200">
              +91 99520 17517
            </a>

          </div>

        </div>

      </div>

      {/* MENU BAR */}
      <nav className="bg-white-smoke-200 font-bold text-gray-500 relative">

        {/* Hamburger (mobile only) */}
        <div className="md:hidden flex justify-start px-6 py-3">
          <button
            onClick={() => setMenuOpen(true)}
            className="text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex justify-center px-6 py-3">

          <div className="flex gap-25 text-sm md:text-base font-medium">

            <Link to="/" className="hover:text-cyan-700">
              Home
            </Link>

            <a href="#about" className="hover:text-cyan-700">
              About Us
            </a>

            {/* Desktop Dropdown */}
            <div className="relative">
              <Link
                to="/OurProductspage"
                className="flex items-center gap-1 hover:text-cyan-700 font-medium"
                onClick={() => setProductOpen(!productOpen)}
              >
                Our Products
                <span
                  className={`text-sm transition-transform duration-300 ${
                    productOpen ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </Link>

              {productOpen && (
                <div className="absolute left-0 mt-2 bg-white shadow-lg rounded-md min-w-[200px] z-50">
                  <a
                    href="#DomROUV"
                    className="block px-4 py-2 text-gray-600 hover:bg-cyan-50 hover:text-cyan-700"
                  >
                    Domestic RO + UV
                  </a>
                  <a
                    href="#DomROSys"
                    className="block px-4 py-2 text-gray-600 hover:bg-cyan-50 hover:text-cyan-700"
                  >
                    Domestic RO Systems
                  </a>
                  <a
                    href="#Parryaqua"
                    className="block px-4 py-2 text-gray-600 hover:bg-cyan-50 hover:text-cyan-700"
                  >
                    Parryware Smart AquaSoft Water Conditioners
                  </a>
                </div>
              )}
            </div>

            <Link to="/Enquiry" className="hover:text-cyan-700">
              Enquiry
            </Link>

            <Link to="/Contactpage" className="hover:text-cyan-700">
              Contact Us
            </Link>

          </div>

        </div>

        {/* Mobile Sidebar */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >

          {/* Close Button */}
          <div className="flex justify-end p-4">
            <button
              onClick={() => setMenuOpen(false)}
              className="text-2xl"
            >
              ✕
            </button>
          </div>

          {/* Mobile Menu */}
          <div className="flex flex-col gap-6 px-6 text-lg font-medium text-gray-500">

            <Link to="/" className="hover:text-cyan-700" onClick={()=>setMenuOpen(false)}>
              Home
            </Link>

            <Link to="/about" className="hover:text-cyan-700" onClick={()=>setMenuOpen(false)}>
              About Us
            </Link>

            {/* Mobile Products Dropdown */}
            <div>

              <Link
                to="/OurProductspage"
                onClick={() => setProductOpen(!productOpen)}
                className="flex justify-between items-center w-full hover:text-cyan-700"
              >
                Our Products
                <span className={`transition-transform ${productOpen ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </Link>

              {productOpen && (
                <div className="flex flex-col ml-4 mt-2 gap-2 text-base">

                  <a
                    href="#DomROUV"
                    onClick={()=>setMenuOpen(false)}
                    className="hover:text-cyan-700"
                  >
                    Domestic RO + UV
                  </a>

                  <a
                    href="#DomROSys"
                    onClick={()=>setMenuOpen(false)}
                    className="hover:text-cyan-700"
                  >
                    Domestic RO Systems
                  </a>

                  <a
                    href="#Parryaqua"
                    className="block px-4 py-2 text-gray-600 hover:bg-cyan-50 hover:text-cyan-700"
                  >
                    Parryware Smart AquaSoft Water Conditioners
                  </a>

                </div>
              )}

            </div>

            <Link to="/Enquiry" className="hover:text-cyan-700" onClick={()=>setMenuOpen(false)}>
             Enquiry
            </Link>

            <Link to="/Contactpage" className="hover:text-cyan-700" onClick={()=>setMenuOpen(false)}>
              Contact Us
            </Link>

          </div>

        </div>

      </nav>

    </div>
  );
}