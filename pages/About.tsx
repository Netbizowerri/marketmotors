import React from 'react';
import { ShieldCheck, Users, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-primary text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
            </svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 relative z-10">About Market Motors</h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto relative z-10">Redefining the car buying experience in Nigeria with trust, transparency, and technology.</p>
      </div>

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              The used car market is often plagued by fraud, hidden defects, and unsafe payment practices. Market Motors was built to solve this. 
              We provide a secure platform where buyers and sellers can transact with 100% confidence using our automated escrow system.
            </p>
            <Link to="/" className="text-secondary font-bold hover:underline">Browse Inventory &rarr;</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
             <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=600&q=80" className="rounded-lg shadow-lg mt-8" alt="Handshake" />
             <img src="https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&w=600&q=80" className="rounded-lg shadow-lg" alt="Car" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Safe Payments</h3>
              <p className="text-gray-500">We hold your money in escrow until you confirm the car is delivered and matches the description.</p>
           </div>
           <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-success">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Verified Sellers</h3>
              <p className="text-gray-500">Every seller undergoes strict verification including NIN checks and physical address validation.</p>
           </div>
           <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="bg-amber-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-accent">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">Community Driven</h3>
              <p className="text-gray-500">A growing community of trusted dealers and satisfied buyers across all 36 states.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default About;