import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useMarketplace } from '../context/MarketplaceContext';
import { MapPin, Truck, ShieldCheck, DollarSign, CheckCircle, AlertCircle } from 'lucide-react';

const Checkout: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { cars, createOrder, currentUser } = useMarketplace();
  const [isProcessing, setIsProcessing] = useState(false);

  const car = cars.find(c => c.id === id);
  const deliveryState = location.state?.deliveryState;

  if (!car || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col">
        <p className="text-xl text-gray-600 mb-4">Session expired or Invalid Item.</p>
        <button onClick={() => navigate('/')} className="text-primary underline">Return Home</button>
      </div>
    );
  }

  if (!deliveryState) {
      return (
        <div className="min-h-screen flex items-center justify-center flex-col">
          <p className="text-xl text-gray-600 mb-4">Delivery location not selected.</p>
          <button onClick={() => navigate(`/car/${id}`)} className="bg-primary text-white px-6 py-2 rounded">Go Back</button>
        </div>
      );
  }

  // Pricing Logic
  const PRODUCT_MARKUP = 1000;
  const SHIPPING_MARKUP = 500;
  
  const productTotal = car.price + PRODUCT_MARKUP;
  const shippingTotal = car.shippingBaseFee + SHIPPING_MARKUP;
  const grandTotal = productTotal + shippingTotal;

  const handleConfirmOrder = async () => {
    setIsProcessing(true);
    try {
        await createOrder(car.id, deliveryState);
        alert("Order Placed Successfully! Our agent will contact you shortly.");
        navigate('/'); // Or to an order history page
    } catch (error) {
        console.error(error);
        alert("Failed to place order. Please try again.");
    } finally {
        setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 md:px-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Secure Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Order Details */}
          <div className="lg:col-span-2 space-y-6">
             {/* Item Review */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                    <CheckCircle size={20} className="text-success mr-2" /> Item Details
                </h2>
                <div className="flex flex-col md:flex-row gap-6">
                    <img src={car.images[0]} alt={car.model} className="w-full md:w-40 h-32 object-cover rounded-lg" />
                    <div>
                        <h3 className="text-2xl font-bold text-gray-800">{car.year} {car.make} {car.model}</h3>
                        <p className="text-gray-500 mt-1">{car.description.substring(0, 80)}...</p>
                        <div className="flex items-center mt-3 text-sm text-gray-600 bg-gray-100 inline-flex px-3 py-1 rounded-full">
                            <MapPin size={14} className="mr-1" /> Seller Location: {car.location}
                        </div>
                    </div>
                </div>
             </div>

             {/* Delivery Info */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                    <Truck size={20} className="text-secondary mr-2" /> Delivery Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Recipient Name</label>
                        <input readOnly value={currentUser.name} className="w-full bg-gray-50 border border-gray-200 rounded p-3 text-gray-600" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Phone Number</label>
                        <input readOnly value={currentUser.phone || "N/A"} className="w-full bg-gray-50 border border-gray-200 rounded p-3 text-gray-600" />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Delivery Destination</label>
                        <div className="w-full bg-orange-50 border border-orange-100 rounded p-3 text-orange-900 font-medium flex justify-between items-center">
                            <span>Park Delivery Service to <strong>{deliveryState}</strong></span>
                            <span className="text-xs bg-orange-200 px-2 py-1 rounded text-orange-800">Verified Route</span>
                        </div>
                    </div>
                </div>
             </div>

             {/* Payment Method */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                    <DollarSign size={20} className="text-accent mr-2" /> Payment Method
                </h2>
                
                <label className="flex items-center p-4 border-2 border-success bg-green-50 rounded-lg cursor-pointer relative overflow-hidden">
                    <input type="radio" checked readOnly className="w-5 h-5 text-success accent-green-600" />
                    <div className="ml-4 flex-1">
                        <span className="block font-bold text-green-900 text-lg">Cash on Delivery (COD)</span>
                        <span className="block text-sm text-green-700">Pay securely when you pick up your vehicle.</span>
                    </div>
                    <ShieldCheck size={40} className="text-green-200 absolute right-4 -bottom-2" />
                </label>
                
                <div className="mt-4 flex items-start text-sm text-gray-500">
                    <AlertCircle size={16} className="mr-2 mt-0.5 flex-shrink-0" />
                    <p>To prevent fraud, an agent may contact you to verify your identity before shipment. Shipping fees may be required upfront depending on seller policy.</p>
                </div>
             </div>
          </div>

          {/* Right Column: Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 sticky top-24">
                <h3 className="text-lg font-bold text-gray-900 mb-6 border-b pb-4">Order Summary</h3>
                
                <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-gray-600">
                        <span>Vehicle Price</span>
                        <span>₦{productTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                        <span>Shipping to {deliveryState}</span>
                        <span>₦{shippingTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-600 text-sm">
                        <span>Service Fee</span>
                        <span>Waived</span>
                    </div>
                </div>

                <div className="border-t border-dashed border-gray-300 py-4 mb-6">
                    <div className="flex justify-between items-end">
                        <span className="text-gray-900 font-bold">Total Payable</span>
                        <span className="text-2xl font-extrabold text-primary">₦{grandTotal.toLocaleString()}</span>
                    </div>
                </div>

                <button 
                    onClick={handleConfirmOrder}
                    disabled={isProcessing}
                    className="w-full bg-secondary hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-200 transition transform hover:-translate-y-0.5 flex justify-center items-center"
                >
                    {isProcessing ? (
                        <span className="animate-pulse">Processing...</span>
                    ) : (
                        <>Confirm Order <CheckCircle className="ml-2" size={20} /></>
                    )}
                </button>
                
                <p className="text-center text-xs text-gray-400 mt-4 flex justify-center items-center">
                    <ShieldCheck size={12} className="mr-1" /> 100% Secure Transaction
                </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Checkout;