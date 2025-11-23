import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import { Truck, CheckCircle, Shield, AlertCircle, Store, User } from 'lucide-react';
import { estimateMarketPrice } from '../services/gemini';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { cars, currentUser, users } = useMarketplace();
  const [selectedState, setSelectedState] = useState('');
  const [aiPriceEstimate, setAiPriceEstimate] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  const car = cars.find(c => c.id === id);
  const seller = users.find(u => u.id === car?.sellerId);

  useEffect(() => {
    if (car) {
        setLoadingAi(true);
        estimateMarketPrice(car.make, car.model, car.year)
            .then(res => setAiPriceEstimate(res))
            .finally(() => setLoadingAi(false));
    }
  }, [car]);

  if (!car) return <div className="p-8 text-center">Car not found</div>;

  const PRODUCT_MARKUP = 1000;
  const SHIPPING_MARKUP = 500;
  
  const displayPrice = car.price + PRODUCT_MARKUP;
  const shippingCost = selectedState ? (car.shippingBaseFee + SHIPPING_MARKUP) : 0;
  const total = displayPrice + shippingCost;

  const handlePurchase = () => {
    if (!currentUser) {
      alert("Please login first");
      navigate('/login');
      return;
    }
    if (!selectedState) {
      alert("Please select a delivery state");
      return;
    }
    // Navigate to checkout page with state
    navigate(`/checkout/${car.id}`, { state: { deliveryState: selectedState } });
  };

  return (
    <div className="container mx-auto p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Images */}
        <div className="space-y-4">
          <div className="h-96 bg-gray-200 rounded-xl overflow-hidden">
            <img src={car.images[0]} alt={car.model} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {car.images.map((img, idx) => (
              <img key={idx} src={img} className="h-24 w-full object-cover rounded-lg cursor-pointer hover:opacity-80" alt="thumb" />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div>
             <h1 className="text-4xl font-bold text-gray-900">{car.year} {car.make} {car.model}</h1>
             <p className="text-gray-500 mt-2 flex items-center"><Truck size={14} className="mr-1"/> Location: {car.location}</p>
          </div>

          {/* Seller Card */}
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition">
             <div className="bg-orange-100 p-3 rounded-full text-secondary">
                 {seller?.businessName ? <Store size={24} /> : <User size={24} />}
             </div>
             <div>
                 <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Sold By</p>
                 <h3 className="font-bold text-gray-900 text-lg">
                     {seller?.businessName || seller?.name || 'Unknown Seller'}
                 </h3>
                 {seller?.ninVerified ? (
                     <div className="flex items-center text-xs text-green-600 mt-1 font-medium">
                         <CheckCircle size={14} className="mr-1" /> Verified Dealer
                     </div>
                 ) : (
                     <div className="flex items-center text-xs text-gray-400 mt-1">
                        Unverified Seller
                     </div>
                 )}
             </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
            <h3 className="font-semibold mb-2">AI Market Analysis</h3>
            {loadingAi ? <span className="text-sm text-gray-500 animate-pulse">Analyzing market data...</span> : 
              <p className="text-sm text-gray-700">{aiPriceEstimate || "Estimate unavailable."}</p>
            }
          </div>

          <div className="text-3xl font-bold text-primary">
            ₦{displayPrice.toLocaleString()}
            <span className="text-sm text-gray-400 font-normal ml-2 block md:inline">(Includes protection fee)</span>
          </div>

          <p className="text-gray-700 leading-relaxed">
            {car.description}
          </p>

          <div className="border-t pt-6 space-y-4">
            <h3 className="font-semibold text-lg">Delivery Options</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Delivery State</label>
              <select 
                className="w-full border p-3 rounded-lg bg-white focus:ring-2 focus:ring-secondary outline-none"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
              >
                <option value="">-- Select Location --</option>
                <option value="Lagos">Lagos (Park Delivery)</option>
                <option value="Abuja">Abuja (Park Delivery)</option>
                <option value="Kano">Kano (Park Delivery)</option>
                <option value="Port Harcourt">Port Harcourt (Park Delivery)</option>
                <option value="Enugu">Enugu (Park Delivery)</option>
                <option value="Ibadan">Ibadan (Park Delivery)</option>
              </select>
            </div>

            {selectedState && (
              <div className="bg-orange-50 p-4 rounded-lg flex justify-between items-center text-orange-900 border border-orange-100">
                <div className="flex items-center">
                  <Truck className="mr-2" size={20} />
                  <span>Shipping to {selectedState}</span>
                </div>
                <span className="font-bold">₦{shippingCost.toLocaleString()}</span>
              </div>
            )}
          </div>

          <div className="border-t pt-6">
             <div className="flex justify-between items-center text-xl font-bold mb-4">
                <span>Total Payable:</span>
                <span>₦{total.toLocaleString()}</span>
             </div>
             
             {currentUser?.role === 'SELLER' ? (
                 <button disabled className="w-full bg-gray-300 text-gray-500 py-4 rounded-lg cursor-not-allowed">
                     Sellers cannot buy cars
                 </button>
             ) : (
                <button 
                  onClick={handlePurchase}
                  className="w-full bg-secondary text-white py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition flex items-center justify-center shadow-lg hover:shadow-orange-500/40"
                >
                  <Shield className="mr-2" /> Request Secure Purchase
                </button>
             )}
             <p className="text-center text-xs text-gray-400 mt-2 flex items-center justify-center">
                <AlertCircle size={12} className="mr-1" />
                You will review order details on the next page.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;