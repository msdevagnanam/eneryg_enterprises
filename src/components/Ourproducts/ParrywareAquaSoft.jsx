import { useEffect, useState } from "react";

const products = [
  { id:1, img:"/images/Ourproducts/Parryware-aquasoft/Aquasoft-1.png", name:"Aquasoft 12 – Shower / Tap Application"},
  { id:2, img:"/images/Ourproducts/Parryware-aquasoft/Aquasoft-2.png", name:"Aquasoft 16 – Single Bathroom"},
  { id:3, img:"/images/Ourproducts/Parryware-aquasoft/Aquasoft-3.png", name:"Aquasoft 30 – Individual House"},
  { id:4, img:"/images/Ourproducts/Parryware-aquasoft/Aquasoft-4.png", name:"Aquasoft 70 – Villas / Small Buildings"},
  { id:5, img:"/images/Ourproducts/Parryware-aquasoft/Aquasoft-5.png", name:"Aquasoft 110 – Large Homes /Apartments"},
];

export default function ParrywareAquaSoft() {
  const [showTop, setShowTop] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowTop(true);
      } else {
        setShowTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="py-20 bg-blue-50 relative">

      <div id="Parryaqua" className="max-w-7xl mx-auto px-6 md:px-10">

        <h2 className="text-center text-3xl font-bold text-blue-700 mb-12">
          Parryware Smart AquaSoft Water Conditioners
        </h2>

        {/* Grid Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">

          {products.map((item)=>(
            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow hover:scale-105 transition duration-300"
            >

              <img
                src={item.img}
                alt={item.name}
                onClick={() => setSelectedImg(item.img)}
                className="h-40 mx-auto object-contain cursor-pointer"
              />

              <h3 className="text-center mt-4 font-semibold text-gray-700">
                {item.name}
              </h3>

            </div>
          ))}

        </div>

      </div>

      {/* Full Image Modal */}
      {selectedImg && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
          onClick={() => setSelectedImg(null)}
        >
          <div className="bg-white p-4 rounded-lg">
            <img
              src={selectedImg}
              alt="Full View"
              className="max-w-[80%] max-h-[80%]"
            />
          </div>
        </div>
      )}

      

    </div>
  );
}