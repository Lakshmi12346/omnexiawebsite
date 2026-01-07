import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Products from "./pages/Products";
import Career from "./pages/Career";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import Apply from "./pages/Apply";
import Status from "./pages/Status";
import Verify from "./pages/Verify";
import Certificate from "./pages/Certificate";
import JobDetail from "./pages/JobDetail";
import ThankYou from "./pages/ThankYou";

import HRDashboard from "./pages/HRDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

import "./index.css";

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/index.html" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/about.html" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services.html" element={<Services />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products.html" element={<Products />} />
            <Route path="/career" element={<Career />} />
            <Route path="/career.html" element={<Career />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/contact.html" element={<Contact />} />

            {/* New Routes */}
            <Route path="/apply" element={<Apply />} />
            <Route path="/status" element={<Status />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/certificate" element={<Certificate />} />
            <Route path="/jobs/:id" element={<JobDetail />} />
            <Route path="/thank-you" element={<ThankYou />} />

            <Route
              path="/hr/dashboard"
              element={
                <ProtectedRoute>
                  <HRDashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
