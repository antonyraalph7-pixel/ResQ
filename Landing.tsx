import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Ambulance, AlertTriangle, Shield, Clock, MapPin } from 'lucide-react';
import { useEmergency } from '../context/EmergencyContext';
import { motion } from 'framer-motion';

export const Landing: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentUserRole } = useEmergency();

  const handleCitizenSelect = () => {
    setCurrentUserRole('citizen');
    navigate('/citizen');
  };

  const handleDriverSelect = () => {
    navigate('/driver/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-600 to-red-800 text-white flex flex-col">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 text-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 left-20 transform rotate-12"><Ambulance size={200} /></div>
          <div className="absolute bottom-20 right-20 transform -rotate-12"><Shield size={200} /></div>
        </div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="z-10 max-w-4xl mx-auto w-full flex flex-col items-center"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">
            ResQ Alert
          </h1>
          <p className="text-lg md:text-xl text-red-100 mb-10 max-w-xl mx-auto">
            Emergency Medical Response System
          </p>

          {/* MAIN SOS BUTTON */}
          <div className="relative mb-12 group">
             <div className="absolute inset-0 bg-red-400 rounded-full blur-xl opacity-20 group-hover:opacity-40 animate-pulse transition-opacity"></div>
             <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCitizenSelect}
              className="relative w-64 h-64 md:w-80 md:h-80 bg-white rounded-full shadow-[0_0_60px_rgba(0,0,0,0.3)] flex flex-col items-center justify-center border-8 border-red-500 hover:border-red-600 transition-colors z-20"
            >
              <AlertTriangle className="h-24 w-24 md:h-32 md:w-32 text-red-600 mb-2" />
              <span className="text-3xl md:text-4xl font-black text-red-600 tracking-tighter">SOS</span>
              <span className="text-sm font-bold text-red-400 uppercase tracking-widest mt-1">Emergency</span>
            </motion.button>
          </div>

          <p className="text-red-100 mb-8 max-w-md text-sm md:text-base">
            Tap the button above to instantly request an ambulance to your current location.
          </p>

          {/* Driver Login Link */}
          <button
            onClick={handleDriverSelect}
            className="text-white/70 hover:text-white font-medium text-sm flex items-center gap-2 border border-white/20 px-6 py-2 rounded-full hover:bg-white/10 transition-all"
          >
            <Ambulance className="h-4 w-4" />
            Ambulance Driver Login
          </button>

        </motion.div>
      </div>

      {/* Features Footer */}
      <div className="bg-black/20 backdrop-blur-md py-6">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 gap-4 text-center">
          <div className="flex flex-col items-center">
            <Clock className="h-6 w-6 text-red-200 mb-2" />
            <p className="text-xs md:text-sm font-medium">Fast Response</p>
          </div>
          <div className="flex flex-col items-center">
            <MapPin className="h-6 w-6 text-red-200 mb-2" />
            <p className="text-xs md:text-sm font-medium">GPS Tracking</p>
          </div>
          <div className="flex flex-col items-center">
            <Shield className="h-6 w-6 text-red-200 mb-2" />
            <p className="text-xs md:text-sm font-medium">Verified Drivers</p>
          </div>
        </div>
      </div>
    </div>
  );
};
