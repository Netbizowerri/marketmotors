import React, { useState, useEffect } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Link } from 'react-router-dom';
import { MapPin, Search, ShieldCheck, ChevronLeft, ChevronRight, Car } from 'lucide-react';

const BuyerMarketplace: React.FC = () => {
  const { cars } = useMarketplace();
  
  // Advanced Search States
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedModel, setSelectedModel] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [maxPrice, setMaxPrice] = useState(100000000); // Default max 100m

  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredCars = cars.slice(0, 4); // Get first 4 cars for the carousel

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredCars.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featuredCars.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % featuredCars.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + featuredCars.length) % featuredCars.length);

  // Derived Data for Dropdowns
  const uniqueMakes = Array.from(new Set(cars.map(c => c.make))).sort();
  const uniqueModels = Array.from(new Set(cars.filter(c => !selectedBrand || c.make === selectedBrand).map(c => c.model))).sort();
  const uniqueYears = Array.from(new Set(cars.map(c => c.year))).sort((a: number, b: number) => b - a);

  // Filtering Logic
  const filteredCars = cars.filter(car => 
    car.available && 
    (!selectedBrand || car.make === selectedBrand) &&
    (!selectedModel || car.model === selectedModel) &&
    (!selectedYear || car.year.toString() === selectedYear) &&
    (car.price <= maxPrice)
  );

  const activeCar = featuredCars[currentSlide];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* HERO SECTION - CAROUSEL */}
      <div className="relative h-[70vh] md:h-[650px] w-full bg-slate-900 overflow-hidden group">
        {/* Static Background Image */}
        <div className="absolute inset-0">
            <img 
                src="https://i.ibb.co/hrh4cYZ/Cars-1.jpg" 
                alt="Hero Background" 
                className="w-full h-full object-cover object-center opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
        </div>

        {/* Navigation Arrows */}
        <button onClick={prevSlide} className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-secondary transition transform hover:scale-110 z-20 bg-black/20 hover:bg-black/50 p-2 rounded-full">
            <ChevronLeft size={40} strokeWidth={1.5} />
        </button>
        <button onClick={nextSlide} className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-secondary transition transform hover:scale-110 z-20 bg-black/20 hover:bg-black/50 p-2 rounded-full">
            <ChevronRight size={40} strokeWidth={1.5} />
        </button>

        {/* Main Overlay Content - Visible Mobile & Desktop */}
        <div className="flex absolute inset-0 container mx-auto px-4 items-center z-10 pointer-events-none pb-20 md:pb-0">
            {activeCar && (
                <div className="relative mt-0 md:mt-10 w-full md:max-w-3xl pointer-events-auto mx-0">
                    {/* Price Tag Floating */}
                    <div key={`price-${activeCar.id}`} className="absolute -top-10 left-0 md:-top-14 md:-left-6 bg-secondary text-white text-sm md:text-xl font-bold px-4 py-2 md:px-6 md:py-3 shadow-lg animate-bounce">
                        ₦{(activeCar.price + 1000).toLocaleString()}
                    </div>

                    {/* Blue Title Box */}
                    <div className="bg-secondary/90 backdrop-blur-sm p-4 md:p-12 text-white shadow-2xl relative overflow-hidden transition-all duration-500 rounded-lg md:rounded-none">
                        <div key={`title-${activeCar.id}`} className="relative z-10 animate-in fade-in slide-in-from-left-10 duration-700">
                            <h1 className="text-xl md:text-5xl font-extrabold uppercase leading-none tracking-tighter">
                                Featured Cars: <br/>
                                <span className="text-white block mt-2">{activeCar.year} {activeCar.make} {activeCar.model}</span>
                            </h1>
                        </div>
                        {/* Decorative stripe */}
                        <div className="absolute top-0 right-0 w-20 h-full bg-white/10 skew-x-12 transform translate-x-10"></div>
                    </div>

                    {/* Know More Button */}
                    <div className="mt-6 md:mt-10 ml-0">
                        <Link to={`/car/${activeCar.id}`}>
                            <button className="border-2 border-white text-white px-6 py-2 md:px-10 md:py-3 text-xs md:text-sm font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-secondary transition duration-300">
                                Know More
                            </button>
                        </Link>
                    </div>
                    
                    {/* Slide Indicators */}
                    <div className="flex space-x-2 mt-4 md:mt-8 ml-0">
                        {featuredCars.map((_, idx) => (
                            <div 
                                key={idx} 
                                className={`h-1 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-secondary' : 'w-4 bg-white/50'}`}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
      </div>

      {/* SEARCH BAR SECTION - FULL WIDTH AFTER HERO */}
      <div id="search-section" className="bg-slate-800/80 md:bg-slate-800 border-t-4 border-secondary py-12 px-4 shadow-2xl relative z-30 -mt-24 md:mt-0 backdrop-blur-sm md:backdrop-blur-none">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-end">
                    
                    {/* Select Brand */}
                    <div className="relative">
                        <label className="block text-xs text-gray-400 uppercase font-bold mb-2 tracking-wider">Select Brand</label>
                        <select 
                            className="w-full bg-slate-700 text-white border border-slate-600 px-4 py-3 rounded focus:outline-none focus:border-secondary appearance-none cursor-pointer"
                            value={selectedBrand}
                            onChange={(e) => { setSelectedBrand(e.target.value); setSelectedModel(''); }}
                        >
                            <option value="">All Brands</option>
                            {uniqueMakes.map(make => <option key={make} value={make}>{make}</option>)}
                        </select>
                    </div>

                    {/* Select Model */}
                    <div className="relative">
                        <label className="block text-xs text-gray-400 uppercase font-bold mb-2 tracking-wider">Select Model</label>
                        <select 
                            className="w-full bg-slate-700 text-white border border-slate-600 px-4 py-3 rounded focus:outline-none focus:border-secondary appearance-none cursor-pointer disabled:opacity-50"
                            value={selectedModel}
                            onChange={(e) => setSelectedModel(e.target.value)}
                            disabled={!selectedBrand}
                        >
                            <option value="">All Models</option>
                            {uniqueModels.map(model => <option key={model} value={model}>{model}</option>)}
                        </select>
                    </div>

                    {/* Year of Model */}
                    <div className="relative">
                        <label className="block text-xs text-gray-400 uppercase font-bold mb-2 tracking-wider">Year of Model</label>
                        <select 
                            className="w-full bg-slate-700 text-white border border-slate-600 px-4 py-3 rounded focus:outline-none focus:border-secondary appearance-none cursor-pointer"
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(e.target.value)}
                        >
                            <option value="">Any Year</option>
                            {uniqueYears.map(year => <option key={year} value={year}>{year}</option>)}
                        </select>
                    </div>

                    {/* Price Slider */}
                    <div className="relative px-2">
                        <label className="block text-xs text-gray-400 uppercase font-bold mb-2 tracking-wider flex justify-between">
                            <span>Max Price</span>
                            <span className="text-secondary">₦{(maxPrice / 1000000).toFixed(1)}m</span>
                        </label>
                        <input 
                            type="range" 
                            min="1000000" 
                            max="100000000" 
                            step="500000"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-secondary"
                        />
                        <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                            <span>₦1m</span>
                            <span>₦100m</span>
                        </div>
                    </div>

                    {/* Search Button */}
                    <div>
                        <button 
                            onClick={() => document.getElementById('listings')?.scrollIntoView({behavior: 'smooth'})}
                            className="w-full bg-secondary hover:bg-orange-600 text-white font-bold py-3 px-6 rounded uppercase tracking-wider transition shadow-lg flex justify-center items-center h-[50px]"
                        >
                            SEARCH <Search size={18} className="ml-2" />
                        </button>
                    </div>

                </div>
            </div>
      </div>

      {/* LISTINGS SECTION */}
      <div id="listings" className="container mx-auto px-4 md:px-6 py-20">
         <div className="flex items-center justify-between mb-10 border-b border-gray-200 pb-4">
            <div>
                <h2 className="text-3xl font-bold text-gray-800 uppercase tracking-tight">Featured Vehicles</h2>
                <p className="text-gray-500 mt-1">Showing {Math.min(filteredCars.length, 6)} top deals</p>
            </div>
            {/* Category Tags (Quick Filters) */}
            <div className="hidden md:flex space-x-2">
                <button onClick={() => {setSelectedBrand(''); setSelectedModel(''); setSelectedYear('')}} className="px-4 py-1 text-xs font-bold uppercase bg-gray-200 hover:bg-gray-300 rounded text-gray-700 transition">All</button>
                {uniqueMakes.slice(0, 5).map(make => (
                    <button key={make} onClick={() => setSelectedBrand(make)} className={`px-4 py-1 text-xs font-bold uppercase rounded transition ${selectedBrand === make ? 'bg-secondary text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}>
                        {make}
                    </button>
                ))}
            </div>
         </div>

         {/* Cars Grid */}
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {filteredCars.slice(0, 6).map(car => (
                <div key={car.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 group overflow-hidden relative">
                    {/* Image */}
                    <div className="h-32 md:h-48 overflow-hidden relative">
                        <img src={car.images[0]} alt={car.model} className="w-full h-full object-cover transform group-hover:scale-110 transition duration-500" />
                        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded">
                            {car.year}
                        </div>
                        {!car.available && (
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                <span className="text-white font-bold text-lg uppercase border-2 border-white px-4 py-1 transform -rotate-12">SOLD</span>
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="p-3 md:p-5">
                        <div className="flex justify-between items-start mb-1 md:mb-2">
                             <div>
                                <h3 className="font-bold text-gray-900 text-sm md:text-lg leading-tight truncate w-32 md:w-auto">{car.make} {car.model}</h3>
                                <p className="text-[10px] md:text-xs text-gray-400 mt-1 flex items-center">
                                    <MapPin size={10} className="mr-1" /> {car.location}
                                </p>
                             </div>
                        </div>
                        
                        {/* Description - HIDDEN ON MOBILE */}
                        <p className="hidden md:block text-xs text-gray-500 line-clamp-2 mb-4 h-8">{car.description}</p>

                        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-t border-gray-100 pt-2 md:pt-4 mt-2">
                            <div className="text-secondary font-bold text-sm md:text-lg">
                                ₦{(car.price + 1000).toLocaleString()}
                            </div>
                            <Link to={`/car/${car.id}`} className="mt-2 md:mt-0 w-full md:w-auto bg-primary hover:bg-slate-800 text-white text-[10px] md:text-xs font-bold px-3 py-2 md:px-4 rounded transition flex items-center justify-center">
                                View <ChevronRight size={12} className="ml-1" />
                            </Link>
                        </div>
                    </div>
                </div>
            ))}
         </div>

         {/* View All Button */}
         {filteredCars.length > 0 && (
             <div className="mt-16 text-center">
                 <Link to="/showroom" className="group inline-flex items-center justify-center bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-4 px-10 rounded-full transition-all duration-300 uppercase tracking-widest text-sm shadow-md hover:shadow-lg hover:-translate-y-1">
                    <Car className="mr-2 group-hover:scale-110 transition-transform" /> View Full Showroom
                 </Link>
             </div>
         )}

         {filteredCars.length === 0 && (
             <div className="text-center py-20">
                 <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                     <Search size={30} />
                 </div>
                 <h3 className="text-xl font-bold text-gray-600">No vehicles found</h3>
                 <p className="text-gray-400">Try adjusting your filters.</p>
                 <button onClick={() => {setSelectedBrand(''); setSelectedModel(''); setSelectedYear(''); setMaxPrice(100000000)}} className="mt-4 text-secondary font-bold hover:underline">Clear Filters</button>
             </div>
         )}

      </div>

      {/* TRUST SIGNALS */}
      <div className="bg-white py-16 border-t border-gray-100">
           <div className="container mx-auto px-6">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                   <div>
                       <div className="w-16 h-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                           <ShieldCheck size={32} />
                       </div>
                       <h3 className="font-bold text-lg">Escrow Protection</h3>
                       <p className="text-gray-500 text-sm mt-2 px-8">Your funds are held safely until you confirm the vehicle condition.</p>
                   </div>
                   <div>
                       <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                           <MapPin size={32} />
                       </div>
                       <h3 className="font-bold text-lg">Nationwide Delivery</h3>
                       <p className="text-gray-500 text-sm mt-2 px-8">Verified drivers deliver to parks in Lagos, Abuja, Kano & PH.</p>
                   </div>
                   <div>
                       <div className="w-16 h-16 bg-orange-50 text-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                           <Search size={32} />
                       </div>
                       <h3 className="font-bold text-lg">Verified Sellers</h3>
                       <p className="text-gray-500 text-sm mt-2 px-8">Every seller is vetted with NIN and physical address verification.</p>
                   </div>
               </div>
           </div>
      </div>

    </div>
  );
};

export default BuyerMarketplace;