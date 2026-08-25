import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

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
import InfrastructureProject from './pages/segments/InfrastructureProject';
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

// Public Layout for non-admin and non-404 pages
const PublicLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

// Main Content component to handle conditional layout rendering
const AppContent = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />
      <div className="app-layout">
        <Routes>
          {/* Public Routes with Layout */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />

          {/* About Us Submenu */}
          <Route path="/about/company" element={<PublicLayout><Company /></PublicLayout>} />
          <Route path="/about/clients" element={<PublicLayout><Clients /></PublicLayout>} />
          <Route path="/about/excellence" element={<PublicLayout><Excellence /></PublicLayout>} />
          <Route path="/about/locations" element={<PublicLayout><Contact /></PublicLayout>} />
          <Route path="/about/certifications" element={<PublicLayout><Certifications /></PublicLayout>} />
          <Route path="/careers" element={<PublicLayout><Career /></PublicLayout>} />
          <Route path="/careers/:jobId" element={<PublicLayout><JobDetail /></PublicLayout>} />

          {/* Segments Submenu */}
          <Route path="/segments/automotive" element={<PublicLayout><Automotive /></PublicLayout>} />
          <Route path="/segments/agriculture" element={<PublicLayout><Agriculture /></PublicLayout>} />
          <Route path="/segments/commercial-vehicles" element={<PublicLayout><CommercialVehicles /></PublicLayout>} />
          <Route path="/segments/construction" element={<PublicLayout><Construction /></PublicLayout>} />
          <Route path="/segments/infrastructure-project" element={<PublicLayout><InfrastructureProject /></PublicLayout>} />
          <Route path="/segments/defence" element={<PublicLayout><Defence /></PublicLayout>} />

          {/* Technology Submenu */}
          <Route path="/technology/infrastructure" element={<PublicLayout><Infrastructure /></PublicLayout>} />

          {/* Admin Dashboard (Hidden/Protected) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminProducts />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="machines" element={<AdminMachines />} />
            <Route path="careers" element={<AdminCareers />} />
            <Route path="clients" element={<AdminClients />} />
          </Route>

          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          <Route path="/products" element={<PublicLayout><Products /></PublicLayout>} />

          {/* Fallback for old routes */}
          <Route path="/about" element={<PublicLayout><Company /></PublicLayout>} />

          {/* Catch-all 404 Route (No Layout) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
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
