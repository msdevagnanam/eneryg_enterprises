export default function AboutSection() {
  return (
    <div id="about" className="bg-white-smoke py-16">  

          <h2 className="text-3xl md:text-3xl font-bold text-center text-sky-600 mb-6 bottom-12">
            About Us
          </h2>

      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-10 items-center">
             
        {/* left image */}
        <div className="flex justify-center">
          <img
            src="/images/About Us.png"
            alt="Water Purifier"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </div>

        {/* right content */}
        <div>


          <p className="leading-relaxed">
  <strong>Energy Enterprises</strong> is a trusted water treatment solution provider with over <strong>15 years of experience</strong>. 
  We provide professional water treatment solutions for homes, villas, apartments, commercial buildings and industries. 
  Our <strong>Parryware hard water solutions</strong> help protect plumbing systems, appliances and improve overall water quality.
  <br /><br />

  Our products are designed to fight <strong>water-borne diseases</strong> by purifying water using Ultraviolet Disinfection, 
  <strong>Reverse Osmosis</strong> as well as other proven technologies. 
  Our goal is to provide clean water solutions to improve well-being. 
  We are dedicated to <strong>improving human health</strong> around the world.
</p>

        </div>

      </div>

    </div>
  );
}