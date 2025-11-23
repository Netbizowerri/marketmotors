import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { UserRole, SellerStatus, OrderStatus, User } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Check, X, Truck, DollarSign, Trash2, Package, Plus, Wand2 } from 'lucide-react';
import { generateCarDescription } from '../services/gemini';

const AdminDashboard: React.FC = () => {
  const { currentUser, users, orders, cars, verifySeller, updateOrderStatus, sendNotification, deleteCar, addCar } = useMarketplace();
  const [activeTab, setActiveTab] = useState<'orders' | 'sellers' | 'products'>('orders');
  const [showAddModal, setShowAddModal] = useState(false);

  if (!currentUser || currentUser.role !== UserRole.ADMIN) {
    return <div className="p-10 text-center">Admin Access Only</div>;
  }

  // --- Actions ---
  const handleApproveShipment = (orderId: string) => {
    updateOrderStatus(orderId, OrderStatus.APPROVED_TO_SHIP);
    const order = orders.find(o => o.id === orderId);
    if(order) {
        sendNotification(order.sellerId, `Order #${order.id}: Shipment Approved. Please upload waybill.`);
        sendNotification(order.buyerId, `Order #${order.id}: Shipment preparing.`);
    }
  };

  const handleUpdateTracking = (orderId: string) => {
    const tracking = prompt("Enter Waybill / Tracking Number:");
    if (tracking) {
        updateOrderStatus(orderId, OrderStatus.SHIPPED, { tracking });
        const order = orders.find(o => o.id === orderId);
        if(order) sendNotification(order.buyerId, `Order #${order.id} Shipped! Tracking: ${tracking}`);
    }
  };

  const handleReleaseEscrow = (orderId: string) => {
      if(confirm("Confirm delivery and release funds to seller?")) {
        updateOrderStatus(orderId, OrderStatus.COMPLETED);
        const order = orders.find(o => o.id === orderId);
        if(order) {
            sendNotification(order.sellerId, `Funds Released for Order #${order.id}!`);
            sendNotification(order.buyerId, `Order #${order.id} Completed.`);
        }
      }
  };

  const handleDeleteCar = async (carId: string) => {
    if (confirm("Are you sure you want to delete this listing? This action cannot be undone.")) {
        await deleteCar(carId);
    }
  };

  // --- Data for Chart ---
  const chartData = [
    { name: 'Pending', count: orders.filter(o => o.status === OrderStatus.PENDING_PAYMENT).length },
    { name: 'Escrow Held', count: orders.filter(o => o.status === OrderStatus.PAID_ESCROW).length },
    { name: 'Shipped', count: orders.filter(o => o.status === OrderStatus.SHIPPED).length },
    { name: 'Completed', count: orders.filter(o => o.status === OrderStatus.COMPLETED).length },
  ];

  return (
    <div className="container mx-auto p-6 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">Admin Control Center</h1>

      {/* Analytics */}
      <div className="bg-white p-6 rounded-xl shadow-sm mb-8 h-64">
        <h3 className="text-lg font-bold mb-4">Order Status Overview</h3>
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#f7782f" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap gap-4 mb-6 justify-between items-center">
        <div className="flex gap-4">
            <button 
                onClick={() => setActiveTab('orders')} 
                className={`px-4 py-2 rounded font-medium flex items-center ${activeTab === 'orders' ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
            >
                <DollarSign size={18} className="mr-2" /> Manage Orders
            </button>
            <button 
                onClick={() => setActiveTab('sellers')} 
                className={`px-4 py-2 rounded font-medium flex items-center ${activeTab === 'sellers' ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
            >
                <Check size={18} className="mr-2" /> Verify Sellers
            </button>
            <button 
                onClick={() => setActiveTab('products')} 
                className={`px-4 py-2 rounded font-medium flex items-center ${activeTab === 'products' ? 'bg-primary text-white' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
            >
                <Package size={18} className="mr-2" /> Manage Products
            </button>
        </div>
        {activeTab === 'products' && (
            <button 
                onClick={() => setShowAddModal(true)}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-medium flex items-center shadow-sm transition"
            >
                <Plus size={18} className="mr-2" /> Add Product
            </button>
        )}
      </div>

      {activeTab === 'orders' && (
        <div className="bg-white rounded-lg shadow overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total (Escrow)</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {orders.map(order => (
                        <tr key={order.id}>
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">{order.id}</td>
                            <td className="px-6 py-4 text-sm text-gray-500">₦{order.totalAmount.toLocaleString()}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                    ${order.status === 'COMPLETED' ? 'bg-green-100 text-green-800' : 
                                      order.status === 'PAID_ESCROW' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}`}>
                                    {order.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-sm font-medium flex space-x-2">
                                {order.status === OrderStatus.PAID_ESCROW && (
                                    <button onClick={() => handleApproveShipment(order.id)} className="text-blue-600 hover:text-blue-900 flex items-center">
                                        <Check size={16} className="mr-1"/> Approve Ship
                                    </button>
                                )}
                                {order.status === OrderStatus.APPROVED_TO_SHIP && (
                                    <button onClick={() => handleUpdateTracking(order.id)} className="text-purple-600 hover:text-purple-900 flex items-center">
                                        <Truck size={16} className="mr-1"/> Add Tracking
                                    </button>
                                )}
                                {order.status === OrderStatus.SHIPPED && (
                                    <button onClick={() => handleReleaseEscrow(order.id)} className="text-green-600 hover:text-green-900 flex items-center">
                                        <DollarSign size={16} className="mr-1"/> Release Escrow
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      )}

      {activeTab === 'sellers' && (
          <div className="bg-white rounded-lg shadow overflow-x-auto">
             <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Business</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">NIN Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {users.filter(u => u.role === UserRole.SELLER).map(seller => (
                        <tr key={seller.id}>
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">{seller.businessName}</td>
                            <td className="px-6 py-4 text-sm text-gray-500">{seller.email}</td>
                            <td className="px-6 py-4 text-sm">
                                {seller.ninVerified ? <span className="text-green-600">Verified</span> : <span className="text-red-500">Unverified</span>}
                            </td>
                            <td className="px-6 py-4 text-sm font-medium">
                                {seller.sellerStatus === SellerStatus.PENDING && (
                                    <div className="flex space-x-2">
                                        <button onClick={() => verifySeller(seller.id)} className="text-green-600 hover:text-green-900 flex items-center">
                                            <Check size={16} className="mr-1"/> Verify
                                        </button>
                                        <button className="text-red-600 hover:text-red-900 flex items-center">
                                            <X size={16} className="mr-1"/> Reject
                                        </button>
                                    </div>
                                )}
                                {seller.sellerStatus === SellerStatus.VERIFIED && (
                                    <span className="text-gray-400">Approved</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
             </table>
          </div>
      )}

      {activeTab === 'products' && (
          <div className="bg-white rounded-lg shadow overflow-x-auto">
             <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vehicle</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Seller</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price (Base)</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {cars.map(car => {
                        const seller = users.find(u => u.id === car.sellerId);
                        return (
                            <tr key={car.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center">
                                    <img className="h-10 w-10 rounded-full object-cover mr-3" src={car.images[0]} alt="" />
                                    <div>
                                      <div className="text-sm font-medium text-gray-900">{car.year} {car.make} {car.model}</div>
                                      <div className="text-xs text-gray-500">{car.location}</div>
                                    </div>
                                  </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    <div className="font-medium">{seller?.businessName || 'Unknown Dealer'}</div>
                                    <div className="text-xs">{seller?.name}</div>
                                </td>
                                <td className="px-6 py-4 text-sm font-bold text-primary">₦{car.price.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                   <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${car.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                     {car.available ? 'Active' : 'Sold'}
                                   </span>
                                </td>
                                <td className="px-6 py-4 text-sm font-medium">
                                    <button onClick={() => handleDeleteCar(car.id)} className="text-red-600 hover:text-red-900 flex items-center transition-colors">
                                        <Trash2 size={16} className="mr-1"/> Delete
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                    {cars.length === 0 && (
                        <tr>
                            <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                No products listed yet.
                            </td>
                        </tr>
                    )}
                </tbody>
             </table>
          </div>
      )}

      {showAddModal && <AdminAddCarModal users={users} onClose={() => setShowAddModal(false)} onAdd={addCar} />}
    </div>
  );
};

const AdminAddCarModal: React.FC<{ users: User[], onClose: () => void, onAdd: (data: any) => void }> = ({ users, onClose, onAdd }) => {
    const [formData, setFormData] = useState({
        make: '', model: '', year: 2024, price: 0, location: '', shippingBaseFee: 0, description: '', condition: 'Foreign Used', sellerId: '', imageUrl: ''
    });
    const [isGenerating, setIsGenerating] = useState(false);

    const sellers = users.filter(u => u.role === UserRole.SELLER || u.role === UserRole.ADMIN);

    const handleGenerateDesc = async () => {
        setIsGenerating(true);
        const desc = await generateCarDescription(formData.make, formData.model, formData.year, formData.condition);
        setFormData(prev => ({...prev, description: desc}));
        setIsGenerating(false);
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Use provided image URL or random mock if empty
        const imageToUse = formData.imageUrl || `https://picsum.photos/400/300?random=${Math.random()}`;
        
        onAdd({
            ...formData,
            images: [imageToUse]
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Add Product (Admin Mode)</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Assign Seller</label>
                        <select 
                            required 
                            className="border p-2 rounded w-full bg-gray-50"
                            value={formData.sellerId} 
                            onChange={e => setFormData({...formData, sellerId: e.target.value})}
                        >
                            <option value="">-- Select Verified Seller --</option>
                            {sellers.map(s => (
                                <option key={s.id} value={s.id}>
                                    {s.businessName ? `${s.businessName} (${s.name})` : s.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-semibold text-gray-500">Make (Category)</label>
                            <input required placeholder="e.g. Toyota" className="border p-2 rounded w-full" value={formData.make} onChange={e => setFormData({...formData, make: e.target.value})} />
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-gray-500">Model</label>
                            <input required placeholder="e.g. Corolla" className="border p-2 rounded w-full" value={formData.model} onChange={e => setFormData({...formData, model: e.target.value})} />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="text-xs font-semibold text-gray-500">Year</label>
                            <input type="number" required className="border p-2 rounded w-full" value={formData.year} onChange={e => setFormData({...formData, year: parseInt(e.target.value)})} />
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-gray-500">Condition</label>
                            <select className="border p-2 rounded w-full" value={formData.condition} onChange={e => setFormData({...formData, condition: e.target.value})}>
                                <option>Foreign Used</option>
                                <option>Nigerian Used</option>
                                <option>Brand New</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-semibold text-gray-500">Price (₦)</label>
                            <input type="number" required className="border p-2 rounded w-full" value={formData.price || ''} onChange={e => setFormData({...formData, price: parseInt(e.target.value)})} />
                        </div>
                        <div>
                            <label className="text-xs font-semibold text-gray-500">Shipping Base (₦)</label>
                            <input type="number" required className="border p-2 rounded w-full" value={formData.shippingBaseFee || ''} onChange={e => setFormData({...formData, shippingBaseFee: parseInt(e.target.value)})} />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-semibold text-gray-500">Location</label>
                        <input required placeholder="State e.g. Lagos" className="border p-2 rounded w-full" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} />
                    </div>

                    <div>
                        <label className="text-xs font-semibold text-gray-500">Image URL</label>
                        <input placeholder="https://..." className="border p-2 rounded w-full" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                        <p className="text-[10px] text-gray-400 mt-1">Leave empty for random car image</p>
                    </div>
                    
                    <div className="relative">
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Description</label>
                        <textarea 
                            required 
                            className="border p-2 rounded w-full h-24 resize-none" 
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

                    <div className="flex justify-end space-x-2 pt-4 border-t">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-primary text-white rounded hover:bg-slate-800">Add Product</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminDashboard;