import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Homepage from "./pages/Homepage";
import OurProductsPage from "./pages/OurProductspage";
import Enquiry from "./components/Enquiry/Enquiry";
import Contactpage from "./components/Contact/Contactpage";
import ScrollToTopButton from "./components/common/ScrollToTop";
function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/OurProductspage" element={<OurProductsPage />} />
        <Route path="/Enquiry" element={<Enquiry />} />
        <Route path="/Contactpage" element={<Contactpage />} />      
        </Routes>

      <ScrollToTopButton />
      <Footer />

    </BrowserRouter>
  );
}

export default App;
