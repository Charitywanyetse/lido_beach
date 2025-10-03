import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Core components
import Navbar from "./components/navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Title from "./components/title/Title";
import Testmonials from "./testmonials/Testmonials";
import Services from "./services/Services";

// Pages (Services folder in src)
import Restaurant from "./services/Restaurant";
import Events from "./services/Events";
import Accommodation from "./services/Accomodation";
import Rellaxation from "./services/Rellaxation";
import Water_sports from "./services/Water_sport";
import Kids_zone from "./services/Kids_zone";
import Beach from "./services/Beach";
import Guided_tours from "./services/Guided_tours";

// Booking & Contact
import Booking from "./booking/Booking";
import Contact from "./components/contact/Contact";
import About from "./About/About";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Hero />
      <div className="container">
        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Services />
                <About/>
                <Title subTitle="TESTIMONIALS" title="What People Say" />
                <Testmonials />
              </>
            }
          />

          {/* Individual pages */}
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/events" element={<Events />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/Rellaxation" element={<Rellaxation />} />
          <Route path="/water-sports" element={<Water_sports />} />
          <Route path="/kids-zone" element={<Kids_zone />} />
          <Route path="/beach" element={<Beach />} />
          <Route path="/guided-tours" element={<Guided_tours />} />

          {/* Booking & Contact */}
          <Route path="/booking/:serviceId" element={<Booking />} />
          <Route path="/contact/:serviceId" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
