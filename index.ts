export type UserRole = 'citizen' | 'driver' | 'admin' | null;

export interface Location {
  lat: number;
  lng: number;
  address?: string;
}

export interface Request {
  id: string;
  citizenId: string;
  citizenName: string;
  citizenPhone?: string; // Added phone number
  location: Location;
  status: 'pending' | 'accepted' | 'completed' | 'cancelled';
  timestamp: number;
  driverId?: string;
  driverName?: string;
  driverPhone?: string;
  driverVehicleNumber?: string;
  driverVehicleType?: string;
  driverLocation?: Location;
  eta?: string;
  address?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
  completedAt?: string;
}

export interface Driver {
  id: string;
  name: string;
  email: string;
  phone: string;
  vehicleNumber: string;
  vehicleType: 'ambulance' | 'van';
  isAvailable: boolean;
  location: Location;
  password?: string;
}

export interface Admin {
  id: string;
  username: string;
  email: string;
  fullName: string;
  role: 'super_admin' | 'admin' | 'viewer';
  isActive: boolean;
}
