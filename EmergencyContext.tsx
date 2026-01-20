import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Admin, Driver, Location, Request } from '../types';
import { API_BASE_URL } from '../api/client';
import { registerFcmTokenForDriver } from '../firebase/messaging';

interface EmergencyContextType {
  activeRequest: Request | null;
  createRequest: (location: Location, citizenDetails: { name: string; phone: string }) => Promise<boolean>;
  cancelRequest: () => void;
  acceptRequest: (requestId: string, driver: Driver) => Promise<void>;
  completeRequest: () => void;
  availableDrivers: Driver[];
  pendingRequests: Request[];
  toggleDriverAvailability: (driverId: string) => void;
  currentUserRole: 'citizen' | 'driver' | 'admin' | null;
  setCurrentUserRole: (role: 'citizen' | 'driver' | 'admin' | null) => void;

  // Auth
  currentDriver: Driver | null;
  loginDriver: (email: string, password: string) => Promise<boolean>;
  registerDriver: (driver: Omit<Driver, 'id' | 'isAvailable' | 'location'>) => Promise<void>;
  logoutDriver: () => void;

  // Admin Auth
  currentAdmin: Admin | null;
  loginAdmin: (username: string, password: string) => Promise<boolean>;
  logoutAdmin: () => void;

  // Connection Status
  isBackendConnected: boolean;
  checkConnection: () => Promise<void>;
}

const EmergencyContext = createContext<EmergencyContextType | undefined>(undefined);

export const EmergencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const citizenId = useMemo(() => {
    const existing = localStorage.getItem('resq_citizen_id');
    if (existing) return existing;
    const newId = `c_${crypto.randomUUID()}`;
    localStorage.setItem('resq_citizen_id', newId);
    return newId;
  }, []);

  // Initialize state from LocalStorage to persist across refreshes
  const [activeRequest, setActiveRequest] = useState<Request | null>(() => {
    const saved = localStorage.getItem('resq_active_request');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentUserRole, setCurrentUserRole] = useState<'citizen' | 'driver' | 'admin' | null>(() => {
    return (localStorage.getItem('resq_role') as 'citizen' | 'driver' | 'admin' | null) || null;
  });

  const [currentDriver, setCurrentDriver] = useState<Driver | null>(() => {
    const saved = localStorage.getItem('resq_driver');
    return saved ? JSON.parse(saved) : null;
  });

  const [availableDrivers, setAvailableDrivers] = useState<Driver[]>([]);
  const [pendingRequests, setPendingRequests] = useState<Request[]>([]);
  const [currentAdmin, setCurrentAdmin] = useState<Admin | null>(() => {
    const saved = localStorage.getItem('resq_admin');
    return saved ? JSON.parse(saved) : null;
  });

  const [isBackendConnected, setIsBackendConnected] = useState(true);

  // Persist state changes
  useEffect(() => {
    if (activeRequest) localStorage.setItem('resq_active_request', JSON.stringify(activeRequest));
    else localStorage.removeItem('resq_active_request');
  }, [activeRequest]);

  useEffect(() => {
    if (currentUserRole) localStorage.setItem('resq_role', currentUserRole);
    else localStorage.removeItem('resq_role');
  }, [currentUserRole]);

  useEffect(() => {
    if (currentDriver) localStorage.setItem('resq_driver', JSON.stringify(currentDriver));
    else localStorage.removeItem('resq_driver');
  }, [currentDriver]);

  useEffect(() => {
    if (currentAdmin) localStorage.setItem('resq_admin', JSON.stringify(currentAdmin));
    else localStorage.removeItem('resq_admin');
  }, [currentAdmin]);

  const checkConnection = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/check_status.php`);
      const data = await res.json();
      setIsBackendConnected(data.success === true);
    } catch (e) {
      setIsBackendConnected(false);
    }
  };

  // --- POLLING LOGIC ---

  // 1. Poll Active Request (Citizen View)
  useEffect(() => {
    if (!activeRequest?.id) return;

    const fetchStatus = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/get_request_status.php?id=${activeRequest.id}`);
        const data = await res.json();
        if (data.success && data.request) {
          setActiveRequest(prev => ({
            ...prev!,
            status: data.request.status,
            driverId: data.request.driverId,
            driverName: data.request.driverName,
            driverPhone: data.request.driverPhone,
            driverVehicleNumber: data.request.driverVehicleNumber,
            driverVehicleType: data.request.driverVehicleType,
            // If driver location provided in update
            ...(data.request.driverLocation ? { driverLocation: data.request.driverLocation } : {})
          }));
        }
      } catch (e) {
        console.error("Polling error", e);
      }
    };

    const interval = setInterval(fetchStatus, 3000);
    fetchStatus(); // Initial call
    return () => clearInterval(interval);
  }, [activeRequest?.id]);

  // 2. Poll Pending Requests (Driver View)
  useEffect(() => {
    if (currentUserRole !== 'driver' || !currentDriver?.isAvailable) {
      setPendingRequests([]);
      return;
    }

    const fetchPending = async () => {
      try {
        // get_requests.php returns simple list of pending requests
        const res = await fetch(`${API_BASE_URL}/get_requests.php`);
        const data = await res.json();
        if (data.success && Array.isArray(data.requests)) {
          // Convert backend fields to frontend Request type if needed
          // The backend returns keys like 'citizen_name', frontend expects 'citizenName' usually
          // Let's verify type compatibility or map it
          const mapped: Request[] = data.requests.map((r: any) => ({
            id: r.id,
            citizenId: r.citizenId || 'unknown',
            citizenName: r.citizen_name,
            citizenPhone: r.citizen_phone,
            location: { lat: parseFloat(r.lat), lng: parseFloat(r.lng) },
            status: r.status,
            timestamp: new Date(r.created_at).getTime(),
            driverId: r.driver_id
          }));
          setPendingRequests(mapped);
        }
      } catch (e) { console.error(e); }
    };

    const interval = setInterval(fetchPending, 4000);
    fetchPending();
    return () => clearInterval(interval);
  }, [currentUserRole, currentDriver?.isAvailable]);

  // 3. Poll Available Drivers (Map View)
  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/get_all_drivers.php`);
        const data = await res.json();
        if (data.success && Array.isArray(data.drivers)) {
          // Map backend driver to frontend Driver
          const mapped: Driver[] = data.drivers.map((d: any) => ({
            id: d.id,
            name: d.name,
            email: d.email,
            phone: d.phone,
            vehicleNumber: d.vehicleNumber,
            vehicleType: d.vehicleType,
            isAvailable: d.isAvailable == 1,
            location: { lat: parseFloat(d.lat || 0), lng: parseFloat(d.lng || 0) }
          }));
          setAvailableDrivers(mapped);
        }
      } catch (e) { }
    };

    const interval = setInterval(fetchDrivers, 5000);
    fetchDrivers();
    return () => clearInterval(interval);
  }, []);

  // --- ACTIONS ---

  const createRequest = async (location: Location, citizenDetails: { name: string; phone: string }) => {
    try {
      const res = await fetch(`${API_BASE_URL}/create_request.php`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: citizenDetails.name,
          phone: citizenDetails.phone,
          lat: location.lat,
          lng: location.lng,
          address: location.address
        })
      });
      const data = await res.json();

      if (data.success) {
        const newRequest: Request = {
          id: data.request.id,
          citizenId,
          citizenName: citizenDetails.name,
          citizenPhone: citizenDetails.phone,
          location,
          status: 'pending',
          timestamp: Date.now(),
        };
        setActiveRequest(newRequest);
        setCurrentUserRole('citizen');
        return true;
      }
      return false;
    } catch (e) {
      console.error('Failed to create request', e);
      return false;
    }
  };

  const cancelRequest = async () => {
    if (activeRequest?.id) {
      await fetch(`${API_BASE_URL}/update_request_status.php`, {
        method: 'POST',
        body: JSON.stringify({ request_id: activeRequest.id, status: 'cancelled' })
      });
    }
    setActiveRequest(null);
  };

  const acceptRequest = async (requestId: string, driver: Driver) => {
    try {
      const res = await fetch(`${API_BASE_URL}/accept_request.php`, {
        method: 'POST',
        body: JSON.stringify({ request_id: requestId, driver_id: driver.id })
      });
      const data = await res.json();
      if (data.success) {
        // Polling will update the UI, but we can optimistically update
        setPendingRequests(prev => prev.filter(r => r.id !== requestId));

        // Fetch the full request to set as active for driver
        const reqRes = await fetch(`${API_BASE_URL}/get_request_status.php?id=${requestId}`);
        const reqData = await reqRes.json();
        if (reqData.success) {
          setActiveRequest(reqData.request);
        }
      }
    } catch (e) { console.error(e); }
  };

  const completeRequest = async () => {
    if (!activeRequest?.id) return;
    await fetch(`${API_BASE_URL}/update_request_status.php`, {
      method: 'POST',
      body: JSON.stringify({ request_id: activeRequest.id, status: 'completed' })
    });
    setActiveRequest({ ...activeRequest, status: 'completed' });
    setTimeout(() => setActiveRequest(null), 1500);
  };

  const toggleDriverAvailability = async (driverId: string) => {
    if (!currentDriver || currentDriver.id !== driverId) return;
    // Note: Backend might not have a simple toggle endpoint, assuming we just update local for now
    // In a real app we'd have a toggle_status.php
    const next = !currentDriver.isAvailable;
    setCurrentDriver({ ...currentDriver, isAvailable: next });
  };

  const loginDriver = async (email: string, password: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/login_driver.php`, {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (data.success && data.driver) {
        const d = data.driver;
        setCurrentDriver({
          id: d.id,
          name: d.name,
          email: d.email,
          phone: d.phone,
          vehicleNumber: d.vehicleNumber,
          vehicleType: d.vehicleType,
          isAvailable: d.isAvailable == 1,
          location: { lat: parseFloat(d.lat), lng: parseFloat(d.lng) },
        });
        setCurrentUserRole('driver');
        // Try to register FCM token (silently fail if not supported)
        try {
          if (d.id) registerFcmTokenForDriver(d.id);
        } catch (e) { }
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const registerDriver = async (newDriverData: Omit<Driver, 'id' | 'isAvailable' | 'location'>) => {
    try {
      const res = await fetch(`${API_BASE_URL}/register_driver.php`, {
        method: 'POST',
        body: JSON.stringify(newDriverData)
      });
      const data = await res.json();
      if (data.success) {
        await loginDriver(newDriverData.email, newDriverData.password || '');
      }
    } catch (e) { console.error(e); }
  };

  const logoutDriver = () => {
    setCurrentDriver(null);
    setCurrentUserRole(null);
    setActiveRequest(null);
    localStorage.removeItem('resq_driver');
    localStorage.removeItem('resq_role');
    localStorage.removeItem('resq_active_request');
  };

  const loginAdmin = async (username: string, password: string) => {
    // Admin login is usually handled on a separate page component calling the API directly
    // taking a shortcut here to just return true/false
    try {
      const res = await fetch(`${API_BASE_URL}/login_admin.php`, {
        method: 'POST',
        body: JSON.stringify({ username, password })
      });
      const data = await res.json();
      if (data.success) {
        setCurrentAdmin(data.admin);
        return true;
      }
      return false;
    } catch { return false; }
  };

  const logoutAdmin = () => {
    setCurrentAdmin(null);
    setCurrentUserRole(null);
    localStorage.removeItem('resq_admin');
    localStorage.removeItem('resq_role');
  };

  // Driver Location Watcher
  useEffect(() => {
    if (currentUserRole !== 'driver' || !currentDriver?.id) return;
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;

        // Update local state less frequently to avoid render spam? No, React handles it.
        // Send to backend
        fetch(`${API_BASE_URL}/update_location.php`, {
          method: 'POST',
          body: JSON.stringify({
            driver_id: currentDriver.id,
            lat,
            lng
          })
        }).catch(() => { }); // fire and forget

        setCurrentDriver(prev => prev ? { ...prev, location: { lat, lng } } : prev);
      },
      () => { },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, [currentUserRole, currentDriver?.id]);

  return (
    <EmergencyContext.Provider value={{
      activeRequest,
      createRequest,
      cancelRequest,
      acceptRequest,
      completeRequest,
      availableDrivers,
      pendingRequests,
      toggleDriverAvailability,
      currentUserRole,
      setCurrentUserRole,
      currentDriver,
      loginDriver,
      registerDriver,
      logoutDriver,
      currentAdmin,
      loginAdmin,
      logoutAdmin,
      isBackendConnected,
      checkConnection
    }}>
      {children}
    </EmergencyContext.Provider>
  );
};

export const useEmergency = () => {
  const context = useContext(EmergencyContext);
  if (context === undefined) {
    throw new Error('useEmergency must be used within an EmergencyProvider');
  }
  return context;
};
