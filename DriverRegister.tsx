import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Ambulance, User, Truck, Phone, Lock, Mail, ChevronLeft } from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';
import { motion } from 'framer-motion';

export const DriverRegister: React.FC = () => {
  const navigate = useNavigate();
  const { registerDriver } = useEmergency();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    vehicleNumber: '',
    vehicleType: 'ambulance' as 'ambulance' | 'van'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await registerDriver(formData);
    navigate('/driver');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50 p-4 py-10">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-4 md:p-6 border-b border-gray-100 flex items-center gap-4 bg-gray-50/50">
          <Link to="/driver/login" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ChevronLeft className="h-6 w-6 text-gray-600" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Driver Registration</h1>
        </div>

        <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-8">
          
          {/* Personal Details Section */}
          <section>
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6 flex items-center gap-2">
              <User className="h-4 w-4" /> Personal Details
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="text-sm font-bold text-gray-700 mb-2 block">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                  placeholder="John Doe"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full pl-12 p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                    placeholder="123-456-7890"
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full pl-12 p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                    placeholder="email@ex.com"
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="text-sm font-bold text-gray-700 mb-2 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
                  <input
                    type="password"
                    name="password"
                    required
                    className="w-full pl-12 p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition-all"
                    placeholder="Create a strong password"
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Vehicle Details Section */}
          <section className="pt-6 border-t border-gray-100">
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Truck className="h-4 w-4" /> Vehicle Details
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="text-sm font-bold text-gray-700 mb-2 block">Vehicle Registration Number</label>
                <input
                  type="text"
                  name="vehicleNumber"
                  required
                  className="w-full p-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none uppercase font-mono tracking-wider"
                  placeholder="NY-123-ABC"
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="text-sm font-bold text-gray-700 mb-3 block">Vehicle Type</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className={`border-2 rounded-xl p-6 flex flex-col items-center cursor-pointer transition-all hover:bg-gray-50 ${formData.vehicleType === 'ambulance' ? 'border-red-500 bg-red-50/50 text-red-600 ring-1 ring-red-500' : 'border-gray-200 text-gray-500'}`}>
                    <input 
                      type="radio" 
                      name="vehicleType" 
                      value="ambulance" 
                      className="hidden" 
                      checked={formData.vehicleType === 'ambulance'}
                      onChange={handleChange}
                    />
                    <Ambulance className="h-10 w-10 mb-3" />
                    <span className="font-bold">Standard Ambulance</span>
                    <span className="text-xs mt-1 opacity-70">Equipped for ALS/BLS</span>
                  </label>

                  <label className={`border-2 rounded-xl p-6 flex flex-col items-center cursor-pointer transition-all hover:bg-gray-50 ${formData.vehicleType === 'van' ? 'border-red-500 bg-red-50/50 text-red-600 ring-1 ring-red-500' : 'border-gray-200 text-gray-500'}`}>
                    <input 
                      type="radio" 
                      name="vehicleType" 
                      value="van" 
                      className="hidden" 
                      checked={formData.vehicleType === 'van'}
                      onChange={handleChange}
                    />
                    <Truck className="h-10 w-10 mb-3" />
                    <span className="font-bold">Medical Transport Van</span>
                    <span className="text-xs mt-1 opacity-70">Non-emergency transport</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          <div className="pt-6">
            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="w-full bg-red-600 text-white p-4 rounded-xl font-bold text-lg shadow-lg hover:bg-red-700 transition-colors"
            >
              Complete Registration
            </motion.button>
            <p className="text-center text-xs text-gray-400 mt-4">
              By registering, you agree to our Terms of Service and Privacy Policy for emergency responders.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
