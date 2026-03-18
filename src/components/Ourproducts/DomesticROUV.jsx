import { useState } from "react";

const products = [
  { id:1, img:"/images/Ourproducts/DomRO+UV/p1.png", name:"Aqua Prime"},
  { id:2, img:"/images/Ourproducts/DomRO+UV/p2.png", name:"Aqua XL Regular & Metallic "},
  { id:3, img:"/images/Ourproducts/DomRO+UV/p3.png", name:"Aqua Lake"},
  { id:4, img:"/images/Ourproducts/DomRO+UV/p4.png", name:"100 LPH"},
  { id:5, img:"/images/Ourproducts/DomRO+UV/p5.png", name:"25 LPH"},
  { id:6, img:"/images/Ourproducts/DomRO+UV/p6.png", name:"Nova Star"},
  { id:7, img:"/images/Ourproducts/DomRO+UV/p7.png", name:"Nexus Diamond"},
  { id:8, img:"/images/Ourproducts/DomRO+UV/p8.png", name:"Swift"},
  { id:9, img:"/images/Ourproducts/DomRO+UV/p9.png", name:"Aqua Flip"},
  { id:10, img:"/images/Ourproducts/DomRO+UV/p10.png", name:"Aqua Emerald 1-Pears"},
  { id:11, img:"/images/Ourproducts/DomRO+UV/p11.png", name:"Whale Aailable In-10/25/50/65/75 Lim"},
  { id:12, img:"/images/Ourproducts/DomRO+UV/p12.png", name:"Apex  Standard"},
  { id:13, img:"/images/Ourproducts/DomRO+UV/p13.png", name:"Aqua Grand+"},
  { id:14, img:"/images/Ourproducts/DomRO+UV/p14.png", name:"Aqua Sonnet Regular & Metallic"},
  { id:15, img:"/images/Ourproducts/DomRO+UV/p15.png", name:"Naikon Grace"},
  { id:16, img:"/images/Ourproducts/DomRO+UV/p16.png", name:"Aqua Supreme 18 Ltr/Aqua Excess"},
  { id:17, img:"/images/Ourproducts/DomRO+UV/p17.png", name:"Thundar"},
  { id:18, img:"/images/Ourproducts/DomRO+UV/p18.png", name:"50/65 LPH"},
  { id:19, img:"/images/Ourproducts/DomRO+UV/p19.png", name:"20 LPH & Tank Model"},
  { id:20, img:"/images/Ourproducts/DomRO+UV/p20.png", name:"Aqua Jil-Regular & Metallic"},
  { id:21, img:"/images/Ourproducts/DomRO+UV/p21.png", name:"Cruze Glace"},
  { id:22, img:"/images/Ourproducts/DomRO+UV/p22.png", name:"Aqua Glory-Regular & Metallic"},
  { id:23, img:"/images/Ourproducts/DomRO+UV/p23.png", name:"Aqua Cyclone"},
  { id:24, img:"/images/Ourproducts/DomRO+UV/p24.png", name:"50 LPH"},
  { id:25, img:"/images/Ourproducts/DomRO+UV/p25.png", name:"10 LPH Tank Model"},
  { id:26, img:"/images/Ourproducts/DomRO+UV/p26.png", name:"SS-RO"},
  { id:27, img:"/images/Ourproducts/DomRO+UV/p27.png", name:"10 LPH"},
  { id:28, img:"/images/Ourproducts/DomRO+UV/p28.png", name:"Aqua 9090"},
  { id:29, img:"/images/Ourproducts/DomRO+UV/p29.png", name:"Aqua Neeo"},
  { id:30, img:"/images/Ourproducts/DomRO+UV/p30.png", name:"10 LPH Tank Model"},
];

export default function DomesticROUV() {

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div id="DomROUV" className="py-20 bg-white-smoke">

      <div className="max-w-7xl mx-auto px-6 md:px-10">

        <h2 className="text-center text-3xl font-bold text-blue-700 mb-10">
          Domestic RO + UV 
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">

          {products.map((item)=>(
            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-lg hover:scale-105 transition duration-300 text-center"
            >

              <img
                src={item.img}
                alt={item.name}
                onClick={() => setSelectedImg(item.img)}
                className="h-60 mx-auto object-contain cursor-pointer"
              />

              <h3 className="mt-4 font-semibold text-gray-700">
                {item.name}
              </h3>

            </div>
          ))}

        </div>

        {/* Full Image Modal */}
        {selectedImg && (
          <div className="fixed inset-0 bg-white bg-opacity-80 flex items-center justify-center z-50"
           onClick={() => setSelectedImg(null)}   >

          
           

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