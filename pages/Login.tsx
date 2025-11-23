import React, { useState } from 'react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';
import { Car, UserCircle, LayoutDashboard, Mail, Lock, KeyRound } from 'lucide-react';

const Login: React.FC = () => {
  const { login, register } = useMarketplace();
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  
  // Form States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.BUYER);
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isRegistering) {
        await register({ email, password, name, role, businessName, phone });
        alert("Registration successful!");
      } else {
        await login(email, password);
      }
      navigate('/');
    } catch (error: any) {
      console.error(error);
      let msg = error.message || "An error occurred";
      if (msg.includes("auth/invalid-credential")) msg = "Invalid Email or Password";
      if (msg.includes("auth/email-already-in-use")) msg = "Email already registered. Please login.";
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  const fillSuperUser = () => {
    setEmail('netbiz0925@gmail.com');
    setPassword('NetBizOwerri0925##');
    setIsRegistering(false);
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Left Side - Image & Brand */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary relative items-center justify-center overflow-hidden">
         <div className="absolute inset-0 opacity-20">
            <img src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80" className="w-full h-full object-cover" alt="Car Background" />
         </div>
         <div className="relative z-10 text-center px-10">
            <div className="mb-8 flex justify-center">
               <img 
                  src="https://i.ibb.co/G4Kb6xWV/ACST-3.png" 
                  alt="Market Motors Logo" 
                  className="w-64 h-auto drop-shadow-2xl"
               />
            </div>
            <p className="text-xl text-gray-300">Nigeria's #1 Marketplace for Verified Car Deals & Escrow Payments.</p>
            
            <div className="mt-12 flex justify-center space-x-8 text-gray-400">
                <div className="text-center">
                    <Car size={24} className="mx-auto mb-2 text-secondary" />
                    <p className="text-sm">Verified Listings</p>
                </div>
                <div className="text-center">
                    <Lock size={24} className="mx-auto mb-2 text-accent" />
                    <p className="text-sm">Escrow Protection</p>
                </div>
                <div className="text-center">
                    <LayoutDashboard size={24} className="mx-auto mb-2 text-success" />
                    <p className="text-sm">Seller Tools</p>
                </div>
            </div>
         </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="max-w-md w-full bg-white p-10 rounded-2xl shadow-2xl border border-gray-100 relative">
            <div className="text-center mb-8">
               <h2 className="text-3xl font-bold text-gray-900">{isRegistering ? 'Create Account' : 'Welcome Back'}</h2>
               <p className="text-gray-500 mt-2">{isRegistering ? 'Join Market Motors today.' : 'Login to manage your deals.'}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                {isRegistering && (
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <button 
                            type="button" 
                            onClick={() => setRole(UserRole.BUYER)} 
                            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition duration-200 ${role === UserRole.BUYER ? 'border-secondary bg-orange-50 text-secondary' : 'border-gray-200 hover:border-gray-300 text-gray-500'}`}
                        >
                            <UserCircle size={24} className="mb-2" />
                            <span className="font-bold text-sm">Buyer</span>
                        </button>
                        <button 
                            type="button" 
                            onClick={() => setRole(UserRole.SELLER)} 
                            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition duration-200 ${role === UserRole.SELLER ? 'border-secondary bg-orange-50 text-secondary' : 'border-gray-200 hover:border-gray-300 text-gray-500'}`}
                        >
                            <LayoutDashboard size={24} className="mb-2" />
                            <span className="font-bold text-sm">Seller</span>
                        </button>
                    </div>
                )}

                {isRegistering && (
                    <>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                                <input type="text" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary focus:bg-white outline-none transition" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase">Phone</label>
                                <input type="tel" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary focus:bg-white outline-none transition" placeholder="080..." value={phone} onChange={e => setPhone(e.target.value)} />
                            </div>
                        </div>
                        {role === UserRole.SELLER && (
                            <div className="space-y-1">
                                <label className="text-xs font-bold text-gray-500 uppercase">Business Name</label>
                                <input type="text" required className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary focus:bg-white outline-none transition" placeholder="Lagos Motors" value={businessName} onChange={e => setBusinessName(e.target.value)} />
                            </div>
                        )}
                    </>
                )}

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
                        <input type="email" required className="w-full pl-10 p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary focus:bg-white outline-none transition" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />
                        <input type="password" required className="w-full pl-10 p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-secondary focus:bg-white outline-none transition" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} />
                    </div>
                </div>

                <button type="submit" disabled={loading} className="w-full bg-secondary text-white font-bold py-4 rounded-xl hover:bg-orange-600 shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 disabled:opacity-70">
                    {loading ? 'Processing...' : (isRegistering ? 'Create Account' : 'Secure Login')}
                </button>
            </form>
            
            <div className="mt-8 text-center">
                <p className="text-gray-500 text-sm">
                    {isRegistering ? "Already have an account?" : "New to Market Motors?"}
                    <button onClick={() => setIsRegistering(!isRegistering)} className="ml-2 text-secondary font-bold hover:underline">
                        {isRegistering ? 'Login here' : 'Register now'}
                    </button>
                </p>
            </div>
            
             <div className="absolute top-4 right-4">
                <button 
                    onClick={fillSuperUser} 
                    className="bg-red-100 hover:bg-red-200 text-red-700 p-2 rounded-full text-xs font-bold flex items-center" 
                    title="Autofill Admin Credentials"
                >
                    <KeyRound size={16} />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Login;