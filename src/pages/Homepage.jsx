import AboutSection from "../components/Home/AboutSection";
import HeroSlider from "../components/Home/HeroSlider";
import Introduction from "../components/Home/Introduction";
import ProductSection from "../components/Home/ProductSection"
import Testimonials from "../components/Home/Testimonials";
export default function Homepage() {
  return (
    <div className="bg-blue-50">
      <HeroSlider />
      <Introduction />
        <ProductSection />
      <AboutSection />
      <Testimonials />
    
    </div>
  );
}
