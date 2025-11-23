import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';
import Navbar from './components/Navbar';
import MobileFooter from './components/MobileFooter';
import ScrollToTop from './components/ScrollToTop';
import BuyerMarketplace from './pages/BuyerMarketplace';
import ProductDetail from './pages/ProductDetail';
import SellerDashboard from './pages/SellerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Checkout from './pages/Checkout';
import Showroom from './pages/Showroom';
import { UserRole } from './types';
import { Lock } from 'lucide-react';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRole }: React.PropsWithChildren<{ allowedRole: UserRole }>) => {
  const { currentUser, loading } = useMarketplace();
  
  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  if (!currentUser) {
     return <Navigate to="/login" replace />;
  }
  if (currentUser.role !== allowedRole) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const AppRoutes = () => {
    const { loading } = useMarketplace();
    if (loading) return <div className="min-h-screen flex items-center justify-center text-primary">Initializing App...</div>;

    return (
        <Router>
          <ScrollToTop />
          <div className="min-h-screen bg-slate-100 flex flex-col font-sans pb-20 md:pb-0">
            <Navbar />
            <div className="flex-grow">
              <Routes>
                <Route path="/" element={<BuyerMarketplace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/car/:id" element={<ProductDetail />} />
                <Route path="/checkout/:id" element={<Checkout />} />
                <Route path="/showroom" element={<Showroom />} />
                
                {/* Seller Routes */}
                <Route 
                    path="/seller" 
                    element={
                        <ProtectedRoute allowedRole={UserRole.SELLER}>
                            <SellerDashboard />
                        </ProtectedRoute>
                    } 
                />

                {/* Admin Routes */}
                <Route 
                    path="/admin" 
                    element={
                        <ProtectedRoute allowedRole={UserRole.ADMIN}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    } 
                />
              </Routes>
            </div>
            <footer className="bg-primary text-gray-400 text-center py-8 mt-12">
               <div className="container mx-auto px-6">
                   <div className="flex flex-col md:flex-row justify-between items-center mb-4">
                       <div className="mb-4 md:mb-0">
                           <img 
                               src="https://i.ibb.co/G4Kb6xWV/ACST-3.png" 
                               alt="Market Motors Logo" 
                               className="h-12 w-auto object-contain mx-auto md:mx-0 opacity-80 hover:opacity-100 transition" 
                           />
                       </div>
                       <div className="space-x-6 text-sm">
                           <a href="#/" className="hover:text-white transition">Home</a>
                           <a href="#/about" className="hover:text-white transition">About</a>
                           <a href="#/contact" className="hover:text-white transition">Contact</a>
                           <a href="#/seller" className="hover:text-white transition">Sell</a>
                       </div>
                   </div>
                   <p className="text-sm">&copy; 2024 Market Motors. Secure Escrow Payments.</p>
               </div>
            </footer>
            <MobileFooter />
          </div>
        </Router>
    )
}

const App: React.FC = () => {
  return (
    <MarketplaceProvider>
        <AppRoutes />
    </MarketplaceProvider>
  );
};

export default App;