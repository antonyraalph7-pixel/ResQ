import React, { useEffect } from 'react';
import { useEmergency } from '../context/EmergencyContext';
import { MapComponent } from '../components/MapComponent';
import { Navigation, Phone, MapPin, User, ShieldCheck, Power, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const DriverHome: React.FC = () => {
  const { activeRequest, acceptRequest, completeRequest, toggleDriverAvailability, currentDriver } = useEmergency();
  const navigate = useNavigate();

  useEffect(() => {
    if (!currentDriver) {
      navigate('/driver/login');
    }
  }, [currentDriver, navigate]);

  if (!currentDriver) return null;

  const handleAccept = () => {
    if (activeRequest) {
      acceptRequest(activeRequest.id, currentDriver);
    }
  };

  // Active Job View
  if (activeRequest && activeRequest.driverId === currentDriver.id) {
    return (
      <div className="flex-1 flex flex-col md:flex-row h-[calc(100vh-64px)] bg-gray-900">
        {/* Map Section */}
        <div className="h-2/3 md:h-full md:w-3/4 relative order-1 md:order-2">
          <MapComponent
            center={activeRequest.location}
            markers={[
              { position: activeRequest.location, popup: 'Patient Location' },
              { position: currentDriver.location, popup: 'My Location' }
            ]}
            route={{
              origin: currentDriver.location,
              destination: activeRequest.location,
            }}
          />

          {/* Navigation Overlay */}
          <div className="absolute top-4 left-4 right-4 md:left-8 md:w-96 bg-gray-900/90 backdrop-blur-md p-6 rounded-2xl z-[400] border border-gray-700 shadow-2xl">
            <div className="flex items-center gap-5">
              <div className="bg-blue-500/20 p-3 rounded-full">
                <Navigation className="h-8 w-8 text-blue-400" />
              </div>
              <div>
                <p className="text-3xl font-bold text-white">2.4 km</p>
                <p className="text-gray-400 font-medium">Turn right on Broadway</p>
              </div>
            </div>
          </div>
        </div>

        {/* Job Details Sidebar */}
        <div className="flex-1 md:w-1/4 bg-gray-800 p-6 md:p-8 relative z-[400] flex flex-col order-2 md:order-1 border-r border-gray-700 shadow-2xl">
          <div className="mb-8">
            <span className="text-xs font-bold text-green-400 uppercase tracking-wider border border-green-400/30 px-2 py-1 rounded mb-4 inline-block">Active Mission</span>
            <h2 className="text-2xl font-bold text-white mb-1">{activeRequest.citizenName}</h2>
            {activeRequest.citizenPhone && (
              <p className="text-gray-400 mb-2">{activeRequest.citizenPhone}</p>
            )}
            <div className="flex items-start gap-3 text-gray-300 bg-gray-700/50 p-4 rounded-xl mt-4">
              <MapPin className="h-5 w-5 text-red-400 mt-0.5" />
              <span className="leading-relaxed">123 Main St, New York, NY 10001</span>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {activeRequest.citizenPhone && (
              <a href={`tel:${activeRequest.citizenPhone}`} className="w-full bg-green-600 hover:bg-green-700 text-white p-4 rounded-xl flex items-center justify-center gap-3 font-bold transition-colors">
                <Phone className="h-5 w-5" />
                Call Patient
              </a>
            )}
            <button className="w-full bg-gray-700 hover:bg-gray-600 text-white p-4 rounded-xl flex items-center justify-center gap-3 font-bold transition-colors">
              <ShieldCheck className="h-5 w-5" />
              Report Issue
            </button>
          </div>

          <div className="mt-auto">
            <button
              onClick={completeRequest}
              className="w-full bg-red-600 text-white font-bold py-5 rounded-xl shadow-lg hover:bg-red-700 transition-all transform hover:scale-[1.02] active:scale-95"
            >
              Complete Mission
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard View
  return (
    <div className="flex-1 flex flex-col bg-gray-50 min-h-[calc(100vh-64px)]">
      <div className="max-w-7xl mx-auto w-full p-4 md:p-8">
        {/* Status Bar */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 bg-gray-100 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
              <User className="h-8 w-8 text-gray-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Hello, {currentDriver.name}</h1>
              <p className="text-gray-500">Vehicle: <span className="font-mono font-medium text-gray-700">{currentDriver.vehicleNumber}</span></p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-gray-50 px-6 py-3 rounded-xl border border-gray-100">
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-gray-600">Status:</span>
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold ${currentDriver.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                <div className={`h-2 w-2 rounded-full ${currentDriver.isAvailable ? 'bg-green-600' : 'bg-red-600'}`} />
                {currentDriver.isAvailable ? 'Online' : 'Offline'}
              </div>
            </div>
            <div className="h-8 w-px bg-gray-300 mx-2" />
            <button
              onClick={() => toggleDriverAvailability(currentDriver.id)}
              className="p-2 rounded-lg hover:bg-gray-200 transition-colors text-gray-600"
              title="Toggle Availability"
            >
              <Power className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Incoming Requests Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Request Feed */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Incoming Requests</h2>
              <span className="text-sm text-gray-500">Auto-refreshing...</span>
            </div>

            {activeRequest && activeRequest.status === 'pending' ? (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border-l-8 border-red-500 relative overflow-hidden group hover:shadow-xl transition-shadow"
              >
                <div className="absolute top-0 right-0 bg-red-100 text-red-600 text-xs font-bold px-4 py-2 rounded-bl-xl">
                  URGENT PRIORITY
                </div>

                <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
                  <div className="bg-red-50 p-4 rounded-2xl text-red-600 inline-block">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 text-2xl mb-1">Medical Emergency</h3>
                    <p className="text-gray-500 mb-2">Cardiac Arrest reported • High Severity</p>
                    <div className="flex items-center gap-2 text-gray-700 font-medium mb-4">
                      <User className="h-4 w-4" />
                      <span>{activeRequest.citizenName}</span>
                      <span className="text-gray-400">•</span>
                      <span>{activeRequest.citizenPhone}</span>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg">
                        <MapPin className="h-4 w-4 text-red-500" />
                        <span>2.4 km away</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg">
                        <Clock className="h-4 w-4 text-blue-500" />
                        <span>~5 mins ETA</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 py-4 border border-gray-200 rounded-xl text-gray-600 font-bold hover:bg-gray-50 transition-colors">
                    Decline
                  </button>
                  <button
                    onClick={handleAccept}
                    className="flex-[2] py-4 bg-red-600 text-white rounded-xl font-bold shadow-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="h-5 w-5" />
                    Accept Request
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-200 border-dashed p-12 flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <Navigation className="h-10 w-10 text-gray-300" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">No active requests</h3>
                <p className="text-gray-500 max-w-xs mx-auto mt-2">
                  Stay online. You will be notified immediately when an emergency is reported nearby.
                </p>
              </div>
            )}
          </div>

          {/* Stats / Info Side */}
          <div className="space-y-6">
            <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
              <h3 className="font-bold text-lg mb-1">Weekly Stats</h3>
              <p className="text-blue-100 text-sm mb-6">Your performance this week</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-700/50 p-4 rounded-xl">
                  <p className="text-2xl font-bold">12</p>
                  <p className="text-xs text-blue-200">Trips</p>
                </div>
                <div className="bg-blue-700/50 p-4 rounded-xl">
                  <p className="text-2xl font-bold">4.8</p>
                  <p className="text-xs text-blue-200">Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
