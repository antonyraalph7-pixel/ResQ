import React, { useEffect, useState } from 'react';
import { useEmergency } from '../context/EmergencyContext';
import { MapComponent } from '../components/MapComponent';
import { 
  Activity, Users, AlertCircle, CheckCircle, Clock, XCircle, 
  TrendingUp, MapPin, Phone, Calendar, Car, RefreshCw, LogOut,
  BarChart3, FileText, Shield
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Request, Driver } from '../types';

interface Statistics {
  total_requests: number;
  today_requests: number;
  week_requests: number;
  month_requests: number;
  total_drivers: number;
  active_drivers: number;
  avg_response_time_minutes: number;
  requests_by_status: {
    pending: number;
    accepted: number;
    completed: number;
    cancelled: number;
  };
  requests_per_day: Array<{ date: string; count: number }>;
  top_drivers: Array<{ name: string; vehicleNumber: string; request_count: number }>;
}

export const AdminDashboard: React.FC = () => {
  const { logoutAdmin, currentAdmin, isBackendConnected } = useEmergency();
  const navigate = useNavigate();
  const [requests, setRequests] = useState<Request[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [statistics, setStatistics] = useState<Statistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);

  useEffect(() => {
    if (!currentAdmin) {
      navigate('/admin/login');
      return;
    }
    fetchData();
    const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, [currentAdmin, navigate, selectedStatus]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [requestsRes, driversRes, statsRes] = await Promise.all([
        fetch(`${import.meta.env.VITE_API_URL || 'http://localhost/production_backend'}/get_all_requests.php${selectedStatus !== 'all' ? `?status=${selectedStatus}` : ''}`).then(r => r.json()),
        fetch(`${import.meta.env.VITE_API_URL || 'http://localhost/production_backend'}/get_all_drivers.php`).then(r => r.json()),
        fetch(`${import.meta.env.VITE_API_URL || 'http://localhost/production_backend'}/get_statistics.php`).then(r => r.json())
      ]);

      if (requestsRes.success) setRequests(requestsRes.requests || []);
      if (driversRes.success) setDrivers(driversRes.drivers || []);
      if (statsRes.success) setStatistics(statsRes.statistics);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  if (!currentAdmin) return null;

  const StatusBadge = ({ status }: { status: string }) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      accepted: 'bg-blue-100 text-blue-800 border-blue-300',
      completed: 'bg-green-100 text-green-800 border-green-300',
      cancelled: 'bg-red-100 text-red-800 border-red-300'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${styles[status as keyof typeof styles] || 'bg-gray-100 text-gray-800'}`}>
        {status.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-sm text-gray-500">Welcome, {currentAdmin.full_name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${isBackendConnected ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                <div className={`h-2 w-2 rounded-full ${isBackendConnected ? 'bg-green-600' : 'bg-red-600'}`} />
                <span className="text-sm font-medium">{isBackendConnected ? 'Connected' : 'Disconnected'}</span>
              </div>
              <button
                onClick={fetchData}
                disabled={loading}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <RefreshCw className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Statistics Cards */}
        {statistics && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Total Requests</p>
                  <p className="text-3xl font-bold text-gray-900">{statistics.total_requests}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Today's Requests</p>
                  <p className="text-3xl font-bold text-gray-900">{statistics.today_requests}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Active Drivers</p>
                  <p className="text-3xl font-bold text-gray-900">{statistics.active_drivers}/{statistics.total_drivers}</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Avg Response Time</p>
                  <p className="text-3xl font-bold text-gray-900">{statistics.avg_response_time_minutes.toFixed(1)}m</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Status Filter */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-6">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-sm font-medium text-gray-700">Filter by Status:</span>
            {['all', 'pending', 'accepted', 'completed', 'cancelled'].map(status => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Requests List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Emergency Requests</h2>
            {loading ? (
              <div className="text-center py-12">
                <RefreshCw className="h-8 w-8 animate-spin text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Loading data...</p>
              </div>
            ) : requests.length === 0 ? (
              <div className="bg-white p-12 rounded-xl border border-gray-200 text-center">
                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No requests found</p>
              </div>
            ) : (
              requests.map((request) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  onClick={() => setSelectedRequest(request)}
                  className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{request.citizenName}</h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Phone className="h-4 w-4" />
                          {request.citizenPhone}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {new Date(request.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <StatusBadge status={request.status} />
                  </div>
                  {request.driverName && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                      <Car className="h-4 w-4" />
                      <span>Driver: {request.driverName}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>Lat: {request.location.lat.toFixed(6)}, Lng: {request.location.lng.toFixed(6)}</span>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Sidebar - Drivers & Map */}
          <div className="space-y-6">
            {/* Drivers List */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Drivers ({drivers.length})</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {drivers.map((driver) => (
                  <div key={driver.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">{driver.name}</span>
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        driver.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {driver.isAvailable ? 'Online' : 'Offline'}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500">
                      <div>{driver.vehicleNumber} • {driver.vehicleType}</div>
                      <div>{driver.phone}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            {selectedRequest && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Request Location</h2>
                <div className="h-64 rounded-lg overflow-hidden">
                  <MapComponent
                    center={selectedRequest.location}
                    markers={[
                      { position: selectedRequest.location, popup: `${selectedRequest.citizenName}'s Location` }
                    ]}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
