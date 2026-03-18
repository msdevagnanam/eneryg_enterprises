import { Link } from "react-router-dom";
import { useState } from "react";

const products = [
  { id:36, img:"/images/Ourproducts/DomROSystems/36.png", name:"Hi Flo"},
  { id:37, img:"/images/Ourproducts/DomROSystems/37.png", name:"Water Lily-Regular & Metallic"},
  { id:38, img:"/images/Ourproducts/DomROSystems/38.png", name:"Aqua Touch/Pluto"},
  { id:39, img:"/images/Ourproducts/DomROSystems/39.png", name:"Aqua Jade"},
  { id:40, img:"/images/Ourproducts/DomROSystems/40.png", name:"Strom"},
  { id:41, img:"/images/Ourproducts/DomROSystems/41.png", name:"Aqua 2090-Regular & Metallic"},
  { id:42, img:"/images/Ourproducts/DomROSystems/42.png", name:"Aqua V5"},
  { id:43, img:"/images/Ourproducts/DomROSystems/43.png", name:"Urban Nexlin"},
  { id:44, img:"/images/Ourproducts/DomROSystems/44.png", name:"Aqua Roma"},
  { id:45, img:"/images/Ourproducts/DomROSystems/45.png", name:"Aqua Emira"},
  { id:46, img:"/images/Ourproducts/DomROSystems/46.png", name:"LX One"},
  { id:47, img:"/images/Ourproducts/DomROSystems/47.png", name:"Aqua Queen"},
  { id:48, img:"/images/Ourproducts/DomROSystems/48.png", name:"Pure H2o"},
  { id:49, img:"/images/Ourproducts/DomROSystems/49.png", name:"Aqua Glance"},
  { id:50, img:"/images/Ourproducts/DomROSystems/50.png", name:"Aqua Mar-Regular & Metallic"},
  { id:51, img:"/images/Ourproducts/DomROSystems/51.png", name:"Alica"},
  { id:52, img:"/images/Ourproducts/DomROSystems/52.png", name:"1 Star/A Star"},
  { id:53, img:"/images/Ourproducts/DomROSystems/53.png", name:"Aqua Grid"},
  { id:54, img:"/images/Ourproducts/DomROSystems/54.png", name:"Aqua 2090 Raga"},
  { id:55, img:"/images/Ourproducts/DomROSystems/55.png", name:"Dolphin"},
  { id:56, img:"/images/Ourproducts/DomROSystems/56.png", name:"Innovica"},
  { id:57, img:"/images/Ourproducts/DomROSystems/57.png", name:"LX Two"},
  { id:59, img:"/images/Ourproducts/DomROSystems/59.png", name:"Clean Water"},
  { id:60, img:"/images/Ourproducts/DomROSystems/60.png", name:"Natural & Neptune"},
  { id:61, img:"/images/Ourproducts/DomROSystems/61.png", name:"Aqua Seven X"},
  { id:62, img:"/images/Ourproducts/DomROSystems/62.png", name:"Water Compaq/Water MArk Regular & Metallic"},
  { id:63, img:"/images/Ourproducts/DomROSystems/63.png", name:"Water Pia"},
  { id:64, img:"/images/Ourproducts/DomROSystems/64.png", name:"Aqua Evo"},
  { id:65, img:"/images/Ourproducts/DomROSystems/65.png", name:"Viva Edge Pro"},
];

export default function DomesticROSystems() {

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div id="DomROSys" className="py-20 bg-white-smoke">

      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <h2 className="text-center text-3xl font-bold text-blue-700 mb-12">
          Domestic RO Systems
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
                className="h-60 w-full object-contain mx-auto cursor-pointer"
                
              />

              <h3 className="text-center mt-4 font-semibold text-gray-700">
                {item.name}
              </h3>
            </div>
          ))}

        </div>

        {/* Full Image Modal */}
        {selectedImg && (
          <div
            className="fixed inset-0 bg-white bg-opacity-80 flex items-center justify-center z-50"
            onClick={() => setSelectedImg(null)}
          >
            
            <img
              src={selectedImg}
              alt="Full View"
              className="max-h-[80%] max-w-[80%] rounded-lg"
            />
          </div>
        )}

      </div>

    </div>
  );
}