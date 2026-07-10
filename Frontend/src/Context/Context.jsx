import { createContext, useContext, useState, useEffect } from "react";
import API from "../axios";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const isAdmin = user?.role === "ADMIN";

  const login = async (email, password) => {
    const res = await API.post("/login", { email, password });
    const jwt = res.data;
    localStorage.setItem("token", jwt);
    setToken(jwt);
    return jwt;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const fetchProfile = async () => {
  try {
    const res = await API.get("/view-profile");
    setUser(res.data);
  } catch (err) {
    if (err.response?.status === 401) {
      logout();
    }
  }
};

  const fetchVehicles = async () => {
  const res = await API.get("/vehicle/allVehicle");
  setVehicles(res.data);
};

  const fetchMyBookings = async () => {
    const res = await API.get("/booking/my-book");
    setBookings(res.data);
  };

  useEffect(() => {
    if (token) fetchProfile();
  }, [token]);

  return (
    <AppContext.Provider
      value={{
        user, token, vehicles, bookings, loading,
        isAdmin, setLoading,
        login, logout,
        fetchProfile, fetchVehicles, fetchMyBookings,
        setVehicles, setBookings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
export default AppContext;
