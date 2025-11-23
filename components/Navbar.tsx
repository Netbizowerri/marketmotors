import React from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { UserRole } from '../types';
import { ShieldCheck, LogOut, UserCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const { currentUser, logout, notifications } = useMarketplace();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const unreadCount = notifications.filter(n => n.userId === currentUser?.id && !n.read).length;

  return (
    <nav className="bg-primary text-white p-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            src="https://i.ibb.co/G4Kb6xWV/ACST-3.png" 
            alt="Market Motors Logo" 
            className="h-12 w-auto object-contain hover:opacity-90 transition-opacity"
          />
        </Link>

        {/* Main Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link to="/" className="hover:text-secondary transition">Home</Link>
          <Link to="/about" className="hover:text-secondary transition">About</Link>
          <Link to="/contact" className="hover:text-secondary transition">Contact</Link>
          <Link to="/" className="hover:text-secondary transition">Buy</Link>
          <Link to="/seller" className="hover:text-secondary transition">Sell</Link>
        </div>

        {/* Right Side: Auth & Dashboard */}
        <div className="flex items-center space-x-4">
          {currentUser?.role === UserRole.ADMIN && (
             <Link to="/admin" className="hidden md:flex hover:text-secondary transition items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
               <ShieldCheck size={14} /> Admin Panel
             </Link>
          )}

          {currentUser ? (
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <div className="relative cursor-pointer group">
                <span className="text-sm hover:text-gray-300">Notifications</span>
                {unreadCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </div>

              {/* Profile & Logout */}
              <div className="flex items-center space-x-3 border-l pl-4 border-gray-600">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-semibold">{currentUser.name}</p>
                  <p className="text-[10px] text-gray-400 capitalize tracking-wider">{currentUser.role.toLowerCase()}</p>
                </div>
                <div className="bg-gray-700 p-1 rounded-full">
                   <UserCircle size={24} className="text-gray-300" />
                </div>
                <button onClick={handleLogout} className="text-gray-400 hover:text-white transition" title="Logout">
                  <LogOut size={20} />
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="bg-secondary hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-bold transition">
               Login / Register
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;