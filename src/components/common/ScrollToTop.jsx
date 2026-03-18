import { useEffect, useState } from "react";

export default function ScrollToTopButton() {

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed right-6 bottom-6 bg-gray-500 text-white p-4 rounded-full shadow-lg transition hover:bg-gray-700"
        >
          ↑
        </button>
      )}
    </>
  );
}