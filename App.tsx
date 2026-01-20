import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { EmergencyProvider } from './context/EmergencyContext';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { CitizenHome } from './pages/CitizenHome';
import { DriverHome } from './pages/DriverHome';
import { DriverLogin } from './pages/DriverLogin';
import { DriverRegister } from './pages/DriverRegister';
import { AdminDashboard } from './pages/AdminDashboard';
import { AdminLogin } from './pages/AdminLogin';
import { InstallPrompt } from './components/InstallPrompt';

function App() {
  return (
    <EmergencyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="citizen" element={<CitizenHome />} />
            <Route path="driver" element={<DriverHome />} />
            <Route path="driver/login" element={<DriverLogin />} />
            <Route path="driver/register" element={<DriverRegister />} />
          </Route>
          {/* Admin routes without Layout */}
          <Route path="admin/login" element={<AdminLogin />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Routes>
        <InstallPrompt />
      </BrowserRouter>
    </EmergencyProvider>
  );
}

export default App;
