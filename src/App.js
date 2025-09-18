import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Booking from "./pages/Booking";
import Locations from "./pages/Locations";

function App() {
  return (
    <Router>
      {/* Header luôn hiển thị */}
      <Header />

      {/* Nội dung các trang */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/locations" element={<Locations />} />
        </Routes>
      </main>

      {/* Footer luôn hiển thị */}
      <Footer />
    </Router>
  );
}

export default App;
