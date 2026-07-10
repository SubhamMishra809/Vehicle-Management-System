import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AppProvider } from "./Context/Context";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import SearchResults from "./components/SearchResults";
import VehicleDetail from "./components/VehicleDetail";
import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";
import MyBookings from "./components/MyBookings";
import Profile from "./components/Profile";
import Payment from "./components/Payment";

import Dashboard from "./components/Dashboard";
import ManageVehicles from "./components/ManageVehicles";
import AdminBookings from "./components/AdminBookings";
import ManageUsers from "./components/ManageUsers";
import AddVehicle from "./components/AddVehicle";
import CreateAdmin from "./components/CreateAdmin";

import "./App.css";

function AppContent() {
  const location = useLocation();

  const hideNavbar = [
    "/",
    "/login",
    "/register",
    "/forgot-password",
  ].includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}

      <main className="main-content">
        <Routes>

          {/* Authentication Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* User Routes */}
          <Route path="/home" element={<Home />} />
          <Route path="/vehicles" element={<SearchResults />} />
          <Route path="/vehicles/:id" element={<VehicleDetail />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/profile" element={<Profile />} />

          {/* Admin Routes */}
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/manage-vehicles" element={<ManageVehicles />} />
          <Route path="/admin/add-vehicle" element={<AddVehicle />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/create-admin" element={<CreateAdmin />} />
          <Route path="/payment/:bookingId"element={<Payment />}/>

        </Routes>
      </main>
    </>
  );
}

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;