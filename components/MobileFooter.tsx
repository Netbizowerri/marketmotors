import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ShoppingBag, Tag, Phone } from 'lucide-react';

const MobileFooter: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-[100] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)]">
      <div className="flex justify-around items-center px-2 py-3 pb-4">
        
        {/* HOME */}
        <NavLink 
            to="/" 
            end
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={({ isActive }) => `flex flex-col items-center justify-center w-16 space-y-1 transition-all duration-300 group ${isActive ? 'text-secondary' : 'text-gray-400'}`}
        >
            {({ isActive }) => (
                <>
                    <div className={`p-1 rounded-full transition-all duration-300 ${isActive ? 'bg-secondary/10 translate-y-[-2px]' : 'group-hover:bg-gray-800'}`}>
                        <Home size={22} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>Home</span>
                </>
            )}
        </NavLink>

        {/* BUY (Showroom) */}
        <NavLink 
            to="/showroom"
            className={({ isActive }) => `flex flex-col items-center justify-center w-16 space-y-1 transition-all duration-300 group ${isActive ? 'text-secondary' : 'text-gray-400'}`}
        >
            {({ isActive }) => (
                <>
                    <div className={`p-1 rounded-full transition-all duration-300 ${isActive ? 'bg-secondary/10 translate-y-[-2px]' : 'group-hover:bg-gray-800'}`}>
                        <ShoppingBag size={22} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span className={`text-[10px] font-medium ${isActive ? 'font-bold' : ''}`}>Showroom</span>
                </>
            )}
        </NavLink>

        {/* SELL */}
        <NavLink 
            to="/seller" 
            className={({ isActive }) => `flex flex-col items-center justify-center w-16 space-y-1 transition-all duration-300 group ${isActive ? 'text-secondary' : 'text-gray-400'}`}
        >
            {({ isActive }) => (
                <>
                    <div className={`p-1 rounded-full transition-all duration-300 ${isActive ? 'bg-secondary/10 translate-y-[-2px]' : 'group-hover:bg-gray-800'}`}>
                        <Tag size={22} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span className="text-[10px] font-medium">Sell</span>
                </>
            )}
        </NavLink>

        {/* WHATSAPP */}
        <a 
            href="https://wa.me/2349067180824"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center w-16 space-y-1 transition-all duration-300 group text-green-500"
        >
            <div className="p-1 rounded-full bg-green-500/10 group-active:bg-green-500/20 transition-all duration-300 group-active:translate-y-[-2px]">
                <Phone size={22} strokeWidth={2.5} />
            </div>
            <span className="text-[10px] font-bold">Call/Chat</span>
        </a>

      </div>
    </div>
  );
};

export default MobileFooter;