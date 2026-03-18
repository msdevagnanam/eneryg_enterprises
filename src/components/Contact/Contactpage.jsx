import { Phone, Mail, MapPin } from "lucide-react";

export default function Contactpage() {
  return (
    <section className="bg-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-10 items-start">

          {/* Contact Info */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <h2 className="text-2xl md:text-3xl font-bold text-sky-600 mb-6">
              Contact Us
            </h2>

            {/* Address */}
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3 mb-6">
              <MapPin className="text-blue-800 shrink-0" />
              <p className="text-gray-700 leading-relaxed">
                GV Towers, Shop No1, No12 <br />
                Pillayarkovil 2nd Street, Pasuvancheri <br />
                Madambakkam, Chennai – 600126
              </p>
            </div>

            {/* Phones */}
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3 mb-6">
              <Phone className="text-blue-800 shrink-0" />
              <div className="text-gray-700">
                <p>+91 99520 17517</p>
                <p>+91 63745 28312</p>
                <p>+91 90035 09745</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-3 mb-6">
              <Mail className="text-blue-700 shrink-0" />
              <a
                href="mailto:energyenterprises@gmail.com"
                className="text-blue-600 hover:underline break-all"
              >
                energyenterprises@gmail.com
              </a>
            </div>

            {/* Directions Button */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=GV+Towers+Shop+No1+No12+Pillayarkovil+2nd+Street+Pasuvancheri+Madambakkam+Chennai+600126"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-sky-600 text-white px-6 py-2 rounded-lg hover:bg-cyan-700 transition"
            >
              Get Directions
            </a>
          </div>

          {/* Map */}
          <div className="w-full h-[280px] sm:h-[350px] md:h-[400px] rounded-xl overflow-hidden shadow-lg">
            <iframe
              title="Company Location"
              src="https://maps.google.com/maps?q=GV%20Towers%20Pillayarkovil%202nd%20Street%20Pasuvancheri%20Madambakkam%20Chennai%20600126&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>

        </div>
      </div>
    </section>
  );
}