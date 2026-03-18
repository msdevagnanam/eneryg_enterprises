import { useEffect, useRef, useState } from "react";

export default function Testimonials() {

  const scrollRef = useRef(null);

  const reviews = [
    {
      img: "/images/user1.png",
      name: "Ramesh",
      text: "Excellent water purifier service with professional installation. The water quality has improved a lot and our family feels much safer drinking it every day.",
      rating: 5,
      count: 2
    },
    {
      img: "/images/user2.png",
      name: "Priya",
      text: "Very reliable RO system and great customer support. The team explained everything clearly and the installation was quick and hassle-free.",
      rating: 4,
      count: 1
    },
    {
      img: "/images/user3.png",
      name: "Arun",
      text: "Affordable price with high-quality performance. The purifier works perfectly and the water tastes clean and fresh every time.",
      rating: 5,
      count: 2
    },
    {
      img: "/images/user4.png",
      name: "Kavitha",
      text: "Fast installation and excellent service from the team. The purifier is working smoothly and we are very satisfied with the overall quality.",
      rating: 4,
      count: 1
    }
  ];

  const infiniteReviews = [...reviews, ...reviews];

  const [likes, setLikes] = useState(
    Array(infiniteReviews.length).fill(0)
  );
  const [liked, setLiked] = useState(
    Array(infiniteReviews.length).fill(false)
  );

  const handleLike = (index) => {
    const newLikes = [...likes];
    const newLiked = [...liked];

    if (newLiked[index]) {
      newLikes[index] -= 1;
    } else {
      newLikes[index] += 1;
    }

    newLiked[index] = !newLiked[index];

    setLikes(newLikes);
    setLiked(newLiked);
  };

  // ⭐ Generate stars
  const renderStars = (rating) => {
    return "★★★★★"
      .split("")
      .map((star, i) => (
        <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-300"}>
          ★
        </span>
      ));
  };

  // Infinite scroll
  useEffect(() => {
    const container = scrollRef.current;

    const interval = setInterval(() => {
      if (container) {
        container.scrollBy({ left: 1, behavior: "auto" });

        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      }
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-blue-50 py-20">

      <div className="max-w-7xl mx-auto px-6 md:px-10">

      <h2 className="text-center text-3xl text-sky-600 font-bold  mb-12">
  What Our Customers Say's
</h2>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto no-scrollbar"
        >

          {infiniteReviews.map((item, index) => (

            <div
              key={index}
              className="min-w-[280px] sm:min-w-[320px] md:min-w-[350px] bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
            >

              {/* Top */}
              <div className="flex items-center gap-3 mb-3">

                <img
                  src={item.img}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-semibold text-gray-800 text-sm">
                    {item.name}
                  </h4>

                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <img
                      src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                      alt="Google"
                      className="w-4 h-4"
                    />
                    {/* <span>Google Review</span> */}
                  </div>
                </div>

              </div>

              {/* ⭐ Stars + Review Count */}
              <div className="flex items-center gap-2 text-sm mb-2">
                <div>{renderStars(item.rating)}</div>
                <span className="text-gray-500 text-xs">
                  {item.count} {item.count === 1 ? "review" : "reviews"}
                </span>
              </div>

              {/* Text */}
              <p className="text-gray-600 text-sm leading-relaxed">
                "{item.text}"
              </p>

              {/* ❤️ Heart */}
              <div className="flex items-center gap-2 mt-4">
                <button
                  onClick={() => handleLike(index)}
                  className={`text-xl transition transform ${
                    liked[index]
                      ? "text-red-500 scale-125"
                      : "text-gray-400"
                  }`}
                >
                  ♥
                </button>

                <span className="text-sm text-gray-600">
                  {likes[index]}
                </span>
              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}