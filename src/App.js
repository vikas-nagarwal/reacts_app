import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";


import Navbar from "./Navbar";
import Home from "./page/Home";
import About from "./page/About";
import Contact from "./page/Contact";
import Service from "./page/Service";
import "./App.css";
import Seo from "./page/Seo";
import Smo from "./page/Smo";
import Digital_marketing from "./page/Digital_marketing";
import Mobile_app from "./page/Mobile_app";
import Footer from "./page/Footer";

// Layout me sirf Navbar aur Outlet rakho
function Layout() {
  return (
    <div>
      <Navbar />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} /> {/* default / route */}
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="service" element={<Service />} />
          <Route path="smo" element={<Smo />} />
          <Route path="digital_marketing" element={<Digital_marketing />} />
          <Route path="mobile_app" element={<Mobile_app />} />
          <Route path="seo" element={<Seo />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
