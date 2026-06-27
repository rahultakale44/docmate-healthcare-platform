import { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('docmate_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const savedAppointments = localStorage.getItem('docmate_appointments');
    if (savedAppointments) {
      setAppointments(JSON.parse(savedAppointments));
    }
  }, []);

  // Login function
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('docmate_user', JSON.stringify(userData));
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('docmate_user');
  };

  // Update user profile
  const updateUserProfile = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    setUser(updatedUser);
    localStorage.setItem('docmate_user', JSON.stringify(updatedUser));
  };

  // Book appointment
  const bookAppointment = (appointmentData) => {
    const newAppointment = {
      id: Date.now(),
      ...appointmentData,
      bookedAt: new Date().toISOString(),
    };
    const updatedAppointments = [...appointments, newAppointment];
    setAppointments(updatedAppointments);
    localStorage.setItem('docmate_appointments', JSON.stringify(updatedAppointments));
    return newAppointment;
  };

  // Cancel appointment
  const cancelAppointment = (appointmentId) => {
    const updatedAppointments = appointments.filter(apt => apt.id !== appointmentId);
    setAppointments(updatedAppointments);
    localStorage.setItem('docmate_appointments', JSON.stringify(updatedAppointments));
  };

  const value = {
    user,
    login,
    logout,
    updateUserProfile,
    appointments,
    bookAppointment,
    cancelAppointment,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
