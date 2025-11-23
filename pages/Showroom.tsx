import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Link } from 'react-router-dom';
import { MapPin, ChevronRight, Star, Zap, Filter } from 'lucide-react';

const Showroom: React.FC = () => {
  const { cars } = useMarketplace();
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Toyota', 'Lexus', 'Mercedes-Benz', 'Honda'];
  
  const filteredCars = filter === 'All' 
    ? cars 
    : cars.filter(car => car.make === filter);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-secondary selection:text-white">
      
      {/* Header Section */}
      <div className="relative py-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/0 via-slate-900/80 to-slate-900"></div>
        
        <div className="container mx-auto relative z-10 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 animate-fade-in-up">
                THE <span className="text-secondary">SHOWROOM</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light tracking-wide animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                Experience automotive excellence. Verified Inventory. Premium Selection.
            </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="sticky top-16 z-40 bg-slate-900/90 backdrop-blur-md border-y border-white/10 py-4">
        <div className="container mx-auto px-6 overflow-x-auto no-scrollbar">
            <div className="flex justify-center space-x-2 md:space-x-4 min-w-max">
                {categories.map((cat) => (
                    <button 
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 transform hover:scale-105 ${
                            filter === cat 
                            ? 'bg-secondary text-white shadow-[0_0_20px_rgba(247,120,47,0.4)]' 
                            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
      </div>

      {/* Grid */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {filteredCars.map((car, index) => (
                <Link to={`/car/${car.id}`} key={car.id} className="group relative block animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                    <div className="relative h-[400px] rounded-2xl overflow-hidden bg-slate-800 shadow-2xl transition-all duration-500 group-hover:shadow-[0_20px_50px_-12px_rgba(247,120,47,0.3)] group-hover:-translate-y-2">
                        
                        {/* Image */}
                        <div className="absolute inset-0">
                            <img 
                                src={car.images[0]} 
                                alt={car.model} 
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
                        </div>

                        {/* Top Badge */}
                        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-lg flex items-center">
                            <Star size={12} className="text-secondary mr-1 fill-current" />
                            <span className="text-xs font-bold text-white uppercase tracking-wider">{car.year}</span>
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute bottom-0 left-0 w-full p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                            <div className="flex items-center text-secondary mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                <Zap size={14} className="mr-2" />
                                <span className="text-xs font-bold uppercase tracking-widest">Premium Listing</span>
                            </div>
                            
                            <h2 className="text-3xl font-bold text-white mb-1 leading-none">{car.make}</h2>
                            <h3 className="text-xl font-light text-gray-300 mb-4">{car.model}</h3>
                            
                            <div className="flex items-end justify-between border-t border-white/20 pt-4 mt-4">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Price</p>
                                    <p className="text-2xl font-bold text-white group-hover:text-secondary transition-colors duration-300">
                                        ₦{(car.price + 1000).toLocaleString()}
                                    </p>
                                </div>
                                <div className="bg-white/10 p-3 rounded-full text-white group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                                    <ChevronRight size={20} />
                                </div>
                            </div>
                        </div>

                        {/* Location Tag */}
                        <div className="absolute top-4 left-4 flex items-center text-xs font-medium text-gray-300">
                             <MapPin size={12} className="mr-1 text-secondary" /> {car.location}
                        </div>
                    </div>
                </Link>
            ))}
        </div>

        {filteredCars.length === 0 && (
            <div className="text-center py-20 opacity-50">
                <Filter size={48} className="mx-auto mb-4" />
                <h3 className="text-xl">No vehicles found in this category.</h3>
            </div>
        )}
      </div>

    </div>
  );
};

export default Showroom;