import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';

// About Us Pages
import Company from './pages/about/Company';
import Clients from './pages/about/Clients';
import Excellence from './pages/about/Excellence';
import Certifications from './pages/about/Certifications';
import Career from './pages/about/Career';
import JobDetail from './pages/about/JobDetail';

// Segments Pages
import Automotive from './pages/segments/Automotive';
import Agriculture from './pages/segments/Agriculture';
import CommercialVehicles from './pages/segments/CommercialVehicles';
import Construction from './pages/segments/Construction';
import MaterialHandling from './pages/segments/MaterialHandling';
import Defence from './pages/segments/Defence';

// Technology Pages
import Infrastructure from './pages/technology/Infrastructure';

// Admin Pages
import AdminLogin from './admin/AdminLogin';
import AdminLayout from './admin/AdminLayout';
import AdminProducts from './admin/sections/Products';
import AdminMachines from './admin/sections/Machines';
import AdminCareers from './admin/sections/Careers';
import AdminClients from './admin/sections/Clients';


// ScrollToTop component to handle scroll behavior on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  // Handle route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Handle initial load / refresh
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return null;
};

// Main Content component to handle conditional layout rendering
const AppContent = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />
      <div className="app-layout">
        {!isAdminPath && <Navbar />}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* About Us Submenu */}
            <Route path="/about/company" element={<Company />} />
            <Route path="/about/clients" element={<Clients />} />
            <Route path="/about/excellence" element={<Excellence />} />
            <Route path="/about/locations" element={<Contact />} /> {/* Redirecting locations to contact/map for now */}
            <Route path="/about/certifications" element={<Certifications />} />
            <Route path="/career" element={<Career />} />
            <Route path="/career/:jobId" element={<JobDetail />} />

            {/* Segments Submenu */}
            <Route path="/segments/automotive" element={<Automotive />} />
            <Route path="/segments/agriculture" element={<Agriculture />} />
            <Route path="/segments/commercial-vehicles" element={<CommercialVehicles />} />
            <Route path="/segments/construction" element={<Construction />} />
            <Route path="/segments/material-handling" element={<MaterialHandling />} />
            <Route path="/segments/defence" element={<Defence />} />

            {/* Technology Submenu */}
            <Route path="/technology/infrastructure" element={<Infrastructure />} />

            {/* Admin Dashboard (Hidden/Protected) */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminProducts />} />
              <Route path="products" element={<AdminProducts />} />
              <Route path="machines" element={<AdminMachines />} />
              <Route path="careers" element={<AdminCareers />} />
              <Route path="clients" element={<AdminClients />} />
            </Route>

            <Route path="/contact" element={<Contact />} />
            <Route path="/products" element={<Products />} />

            {/* Fallback for old routes */}
            <Route path="/about" element={<Company />} />
          </Routes>
        </main>
        {!isAdminPath && <Footer />}
      </div>
    </>
  );
};

import { AuthProvider } from './admin/context/AuthContext';

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
