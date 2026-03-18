export default function Introduction() {
  return (
    <div className="w-full py-10 px-6 md:px-10">
      
      <div
        className="relative max-w-6xl mx-auto h-[450px] md:h-[500px] bg-cover bg-center flex items-center justify-center rounded-lg overflow-hidden"
        style={{ backgroundImage: "url('/images/introduction.jpeg')" }}
      >

        {/* Overlay */}
        <div className="absolute inset-0 "></div>

        {/* Text */}
        <div className="relative text-center px-6 md:px-10 max-w-3xl">

         <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white md:text-sky-600 mb-4">
  Enjoying the World of High Purity Drinking Water Plant
</h2>

          <p className=" text-sm md:text-lg leading-relaxed">
            Energy Enterprises is committed to providing advanced water purification
            solutions that ensure safe, clean, and healthy drinking water. Our modern
            RO systems remove harmful impurities and deliver crystal clear water for
            homes, offices, and industries. We focus on quality and reliability to
            make pure drinking water accessible for every family and workplace.
          </p>

        </div>

      </div>

    </div>
  );
}