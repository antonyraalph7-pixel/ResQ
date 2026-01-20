import React, { useState, useEffect } from 'react';
import { useEmergency } from '../context/EmergencyContext';
import { MapComponent } from '../components/MapComponent';
import { Phone, MapPin, Clock, AlertTriangle, CheckCircle2, User, ArrowRight, Save, Truck } from 'lucide-react';
import { motion } from 'framer-motion';

export const CitizenHome: React.FC = () => {
  const { activeRequest, createRequest, cancelRequest, isBackendConnected, availableDrivers } = useEmergency();
  const [userLocation, setUserLocation] = useState({ lat: 40.7128, lng: -74.0060 });
  const [isLocating, setIsLocating] = useState(false);
  const [eta, setEta] = useState<string | null>(null);
  const driverLocation = activeRequest?.driverLocation || (activeRequest?.driverId
    ? availableDrivers.find((d) => d.id === activeRequest.driverId)?.location
    : undefined);

  // User Data Collection State
  const [citizenDetails, setCitizenDetails] = useState({ name: '', phone: '' });
  const [showForm, setShowForm] = useState(true);

  useEffect(() => {
    setIsLocating(true);
    // Load saved details from local storage (User Friendly)
    const savedName = localStorage.getItem('resq_username');
    const savedPhone = localStorage.getItem('resq_phone');
    if (savedName && savedPhone) {
      setCitizenDetails({ name: savedName, phone: savedPhone });
      setShowForm(false); // Skip form if already saved
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setIsLocating(false);
        },
        () => { setIsLocating(false); }
      );
    } else {
      setTimeout(() => setIsLocating(false), 1500);
    }
  }, []);

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (citizenDetails.name && citizenDetails.phone) {
      // Save to local storage
      localStorage.setItem('resq_username', citizenDetails.name);
      localStorage.setItem('resq_phone', citizenDetails.phone);
      setShowForm(false);
    }
  };

  const handleEmergency = async () => {
    if (!citizenDetails.name || !citizenDetails.phone) {
      setShowForm(true);
      return;
    }
    const success = await createRequest(userLocation, citizenDetails);
    if (!success) {
      // Show a warning if backend failed
      alert("Warning: Server is offline. Running in Simulation Mode. Data will NOT be saved to the database.");
    }
  };

  // 1. Data Collection Form
  if (!activeRequest && showForm) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 bg-gray-50 min-h-[calc(100vh-64px)]">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
        >
          <div className="text-center mb-8">
            <div className="bg-red-50 p-4 rounded-full inline-block mb-4">
              <User className="h-8 w-8 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Who is requesting help?</h2>
            <p className="text-gray-500 mt-2">We'll save this for next time.</p>
          </div>

          <form onSubmit={handleDetailsSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Your Name</label>
              <input
                type="text"
                required
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="e.g. John Doe"
                value={citizenDetails.name}
                onChange={(e) => setCitizenDetails({ ...citizenDetails, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                required
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none"
                placeholder="e.g. 123-456-7890"
                value={citizenDetails.phone}
                onChange={(e) => setCitizenDetails({ ...citizenDetails, phone: e.target.value })}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-red-600 text-white p-4 rounded-xl font-bold text-lg shadow-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
            >
              Save & Continue
              <Save className="h-5 w-5" />
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // 2. Active Request View (Same as before but with connection warning)
  if (activeRequest) {
    return (
      <div className="flex-1 flex flex-col md:flex-row h-[calc(100vh-64px)]">
        {/* Map Section */}
        <div className="h-1/2 md:h-full md:w-2/3 relative order-1 md:order-2">
          <MapComponent
            center={userLocation}
            markers={[
              { position: userLocation, popup: 'Your Location', type: 'citizen' },
              ...(activeRequest.status === 'accepted' && driverLocation
                ? [{ position: driverLocation, popup: 'Ambulance', type: 'ambulance' as const }]
                : [])
            ]}
            route={
              activeRequest.status === 'accepted' && driverLocation
                ? {
                  origin: driverLocation,
                  destination: userLocation,
                }
                : null
            }
            onEta={setEta}
          />
        </div>

        {/* Status Panel */}
        <div className="h-1/2 md:h-full md:w-1/3 bg-white shadow-2xl relative z-[400] flex flex-col order-2 md:order-1 border-r border-gray-200">
          <div className="p-6 md:p-8 flex-1 overflow-y-auto">
            {!isBackendConnected && (
              <div className="bg-orange-100 text-orange-800 p-3 rounded-lg mb-4 text-xs font-bold flex items-center gap-2">
                <AlertTriangle className="h-4 w-4" />
                Simulated Request (Server Offline)
              </div>
            )}
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2 leading-tight">
                {activeRequest.status === 'pending' ? 'Requesting Help...' :
                  activeRequest.status === 'accepted' ? 'Ambulance En Route' :
                    'Help Arrived'}
              </h2>
              <p className="text-gray-500 text-lg">
                {activeRequest.status === 'pending' ? 'Broadcasting your details...' :
                  activeRequest.status === 'accepted' ? 'Driver is on the way.' :
                    'Emergency services are here.'}
              </p>
            </div>

            {activeRequest.status === 'accepted' && (activeRequest.driverName || activeRequest.driverVehicleNumber) && (
              <div className="bg-gray-50 border border-gray-100 p-4 rounded-xl mb-6">
                <h3 className="font-bold text-gray-900 mb-2 text-sm uppercase tracking-wide">Ambulance Details</h3>
                <div className="flex items-start gap-3">
                  <div className="bg-red-100 p-2 rounded-lg">
                    <Truck className="h-6 w-6 text-red-600" />
                  </div>
                  <div>
                    <p className="font-bold text-lg text-gray-900">{activeRequest.driverName || 'ResQ Driver'}</p>
                    <p className="text-gray-500 text-sm font-medium">
                      {activeRequest.driverVehicleType === 'van' ? 'Transport Van' : 'Ambulance'} • {activeRequest.driverVehicleNumber}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeRequest.status === 'accepted' && eta && (
              <div className="bg-blue-50 text-blue-800 p-3 rounded-lg mb-4 text-xs font-bold flex items-center gap-2">
                <Clock className="h-4 w-4" />
                ETA: {eta}
              </div>
            )}

            {activeRequest.status === 'accepted' && activeRequest.driverPhone && (
              <div className="mb-6">
                <a href={`tel:${activeRequest.driverPhone}`} className="w-full bg-green-600 text-white p-4 rounded-xl font-bold text-lg shadow-md hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
                  <Phone className="h-5 w-5" />
                  Call Ambulance
                </a>
              </div>
            )}

            {/* Timeline code remains same... */}
            <div className="space-y-6 relative pl-2">
              <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-100" />
              <div className="flex items-start gap-4 relative">
                <div className="bg-green-500 rounded-full p-1 mt-0.5 z-10">
                  <CheckCircle2 className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-900">Request Sent</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <button onClick={cancelRequest} className="w-full py-3 text-gray-500 font-medium hover:text-red-600">Cancel Request</button>
          </div>
        </div>
      </div >
    );
  }

  // 3. SOS Button View
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gray-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-md w-full text-center">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Hello, {citizenDetails.name}</h1>
          <p className="text-gray-500 text-lg">Press the button below to request immediate assistance.</p>
        </div>

        <div className="flex flex-col items-center justify-center relative mb-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleEmergency}
            className="relative z-10 w-48 h-48 md:w-56 md:h-56 bg-red-600 rounded-full shadow-2xl flex flex-col items-center justify-center text-white border-8 border-red-500 hover:bg-red-700 transition-colors group"
          >
            <AlertTriangle className="h-16 w-16 md:h-20 md:w-20 mb-2" />
            <span className="font-bold text-2xl md:text-3xl tracking-wider">SOS</span>
          </motion.button>
        </div>

        <button onClick={() => setShowForm(true)} className="mt-6 text-sm text-gray-400 underline hover:text-gray-600">
          Not {citizenDetails.name}? Change details
        </button>
      </div>
    </div>
  );
};
