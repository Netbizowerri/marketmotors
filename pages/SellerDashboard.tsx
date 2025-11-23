import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { SellerStatus, UserRole } from '../types';
import { Package, Plus, DollarSign, AlertTriangle, Wand2 } from 'lucide-react';
import { generateCarDescription } from '../services/gemini';

const SellerDashboard: React.FC = () => {
  const { currentUser, cars, orders, addCar } = useMarketplace();
  const [showAddModal, setShowAddModal] = useState(false);

  if (!currentUser || currentUser.role !== UserRole.SELLER) {
    return <div className="p-10 text-center">Access Denied</div>;
  }

  const myCars = cars.filter(c => c.sellerId === currentUser.id);
  const myOrders = orders.filter(o => o.sellerId === currentUser.id);
  const revenue = myOrders
    .filter(o => o.status === 'COMPLETED')
    .reduce((acc, curr) => acc + (curr.amountProduct - 1000), 0); // Minus platform markup

  return (
    <div className="container mx-auto p-6">
      {currentUser.sellerStatus !== SellerStatus.VERIFIED && (
        <div className="bg-orange-50 border-l-4 border-orange-500 p-4 mb-6 flex items-start">
            <AlertTriangle className="text-orange-500 mr-3 mt-1" />
            <div>
                <h3 className="font-bold text-orange-700">Verification Pending</h3>
                <p className="text-orange-600">You cannot list products until your NIN and Business details are verified by Admin.</p>
            </div>
        </div>
      )}

      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Seller Dashboard</h1>
        <button 
            disabled={currentUser.sellerStatus !== SellerStatus.VERIFIED}
            onClick={() => setShowAddModal(true)}
            className={`flex items-center px-6 py-3 rounded-lg font-medium text-white transition
                ${currentUser.sellerStatus === SellerStatus.VERIFIED ? 'bg-secondary hover:bg-orange-600' : 'bg-gray-400 cursor-not-allowed'}
            `}
        >
          <Plus size={20} className="mr-2" /> Add Vehicle
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-500 font-medium">Total Listings</h3>
            <Package className="text-secondary" />
          </div>
          <p className="text-3xl font-bold">{myCars.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-500 font-medium">Active Orders</h3>
            <Package className="text-accent" />
          </div>
          <p className="text-3xl font-bold">{myOrders.filter(o => o.status !== 'COMPLETED').length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-gray-500 font-medium">Earnings (Paid)</h3>
            <DollarSign className="text-success" />
          </div>
          <p className="text-3xl font-bold">₦{revenue.toLocaleString()}</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">My Inventory</h2>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price (Base)</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {myCars.map(car => (
              <tr key={car.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img className="h-10 w-10 rounded-full object-cover mr-3" src={car.images[0]} alt="" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{car.year} {car.make} {car.model}</div>
                      <div className="text-sm text-gray-500">{car.location}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  ₦{car.price.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                   <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${car.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                     {car.available ? 'Active' : 'Sold'}
                   </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddModal && <AddCarModal onClose={() => setShowAddModal(false)} onAdd={addCar} />}
    </div>
  );
};

const AddCarModal: React.FC<{ onClose: () => void, onAdd: (data: any) => void }> = ({ onClose, onAdd }) => {
    const [formData, setFormData] = useState({
        make: '', model: '', year: 2024, price: 0, location: '', shippingBaseFee: 0, description: '', condition: 'Foreign Used'
    });
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerateDesc = async () => {
        setIsGenerating(true);
        const desc = await generateCarDescription(formData.make, formData.model, formData.year, formData.condition);
        setFormData(prev => ({...prev, description: desc}));
        setIsGenerating(false);
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onAdd({
            ...formData,
            images: [`https://picsum.photos/400/300?random=${Math.random()}`] // Mock image
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-bold mb-4">Add New Listing</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <input required placeholder="Make (e.g. Toyota)" className="border p-2 rounded" value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} />
                        <input required placeholder="Model (e.g. Corolla)" className="border p-2 rounded" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <input type="number" required placeholder="Year" className="border p-2 rounded" value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} />
                        <select className="border p-2 rounded" value={formData.condition} onChange={e => setFormData({...formData, condition: e.target.value})}>
                            <option>Foreign Used</option>
                            <option>Nigerian Used</option>
                            <option>Brand New</option>
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <input type="number" required placeholder="Base Price (₦)" className="border p-2 rounded" value={formData.price || ''} onChange={e => setFormData({...formData, price: parseInt(e.target.value)})} />
                         <input type="number" required placeholder="Base Shipping (₦)" className="border p-2 rounded" value={formData.shippingBaseFee || ''} onChange={e => setFormData({...formData, shippingBaseFee: parseInt(e.target.value)})} />
                    </div>
                    <input required placeholder="Location (State)" className="border p-2 rounded w-full" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
                    
                    <div className="relative">
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Description</label>
                        <textarea 
                            required 
                            className="border p-2 rounded w-full h-24" 
                            value={formData.description} 
                            onChange={e => setFormData({...formData, description: e.target.value})}
                        />
                        <button 
                            type="button"
                            onClick={handleGenerateDesc}
                            disabled={isGenerating || !formData.make}
                            className="absolute right-2 bottom-2 bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded flex items-center hover:bg-purple-200"
                        >
                            {isGenerating ? 'Thinking...' : <><Wand2 size={12} className="mr-1"/> AI Write</>}
                        </button>
                    </div>

                    <div className="flex justify-end space-x-2 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-primary text-white rounded hover:bg-slate-800">List Car</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SellerDashboard;