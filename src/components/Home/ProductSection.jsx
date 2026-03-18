import { Link } from "react-router-dom";

const products = [
  { id:1, img:"/images/p1.png", name:"Aqua Prime"},
  { id:2, img:"/images/p2.png", name:"Aqua XL Regular & Metallic "},
  { id:3, img:"/images/p3.png", name:"Aqua Lake"},
  { id:4, img:"/images/p4.png", name:"100 LPH"},
  { id:5, img:"/images/p5.png", name:"25 LPH"},
  { id:5, img:"/images/p6.png", name:"Nova Star"},
  { id:6, img:"/images/p7.png", name:"Nexus Diamond"},
  { id:7, img:"/images/p8.png", name:"Swift"},
  { id:8, img:"/images/p9.png", name:"Aqua Flip"},
  { id:10, img:"/images/p10.png", name:"Aqua Emerald 1-Pears"}
];

export default function ProductsSection() {
  return (
    <div className="py-20 bg-white-smoke">

      <div className="max-w-6xl mx-auto px-6 md:px-10">

        <h2 className="text-center text-3xl font-bold text-sky-600 mb-10">
          Our Products
        </h2>

        <div className="flex gap-6 overflow-x-auto">

          {products.map((item)=>(
            <div
              key={item.id}
              className="min-w-[220px] bg-white p-4 rounded-xl shadow hover:scale-105 transition duration-300"
            >
              <img src={item.img} className="h-40 mx-auto"/>
              <h3 className="text-center mt-4 font-semibold">
                {item.name}
              </h3>
            </div>
          ))}

        </div>

       <div className="text-center mt-10">
  <Link to="/OurProductspage">
    <button className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-3 rounded-lg">
      View All
    </button>
  </Link>
</div>

      </div>

    </div>
  );
}