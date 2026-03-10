import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Core layout components
import Navbar from "./components/navbar/Navbar";          // Navbar.js inside navbar folder
import Hero from "./components/Hero/Hero";                // Hero.js inside Hero folder
import Footer from "./components/Footer/footer";          // footer.js inside Footer folder

// Main section components
import Services from "./services/Services";                // Services.js inside services folder
import About from "./About/About";                         // About.js inside About folder
import Gallery from "./gallery/Gallery";                   // Gallery.js inside gallery folder
import Contact from "./components/contact/Contact";        // Contact.js inside contact folder

// Sub‑service components (all inside services folder)
import Restaurant from "./services/Restaurant";
import Events from "./services/Events";
import Accommodation from "./services/Accomodation";       // note: filename is "Accomodation.js"
import Relaxation from "./services/Rellaxation";           // file is "Rellaxation.js" (typo)
import WaterSports from "./services/Water_sport";
import KidsZone from "./services/Kids_zone";
import Beach from "./services/Beach";
import GuidedTours from "./services/Guided_tours";

// Booking component
import Booking from "./booking/Booking";                   // Booking.js inside booking folder

// Note: Testimonials component is missing from your structure.
// If you have a Testimonials section, you'll need to create it or adjust the route.

const App = () => {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          {/* HOME PAGE – shows everything */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Services />
                <About />
                <Gallery />
                {/* <Testimonials />  – uncomment when Testimonials exists */}
                <Contact />
              </>
            }
          />

          {/* INDIVIDUAL SECTION PAGES – show only that section */}
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          {/* <Route path="/testimonials" element={<Testimonials />} /> */}
          <Route path="/contact" element={<Contact />} />

          {/* SUB‑SERVICE PAGES */}
          <Route path="/restaurant" element={<Restaurant />} />
          <Route path="/events" element={<Events />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/relaxation" element={<Relaxation />} />
          <Route path="/water-sports" element={<WaterSports />} />
          <Route path="/kids-zone" element={<KidsZone />} />
          <Route path="/beach" element={<Beach />} />
          <Route path="/guided-tours" element={<GuidedTours />} />

          {/* BOOKING (with service ID parameter) */}
          <Route path="/booking/:serviceId" element={<Booking />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
};

export default App;