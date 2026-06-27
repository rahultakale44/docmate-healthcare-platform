import { createContext, useState, useEffect } from 'react';
import api from '../api/api';

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load user and token from localStorage on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('docmate_token');
    const savedUser = localStorage.getItem('docmate_user');
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Load doctors from backend
  const loadDoctors = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/doctors');
      if (response.data.success) {
        setDoctors(response.data.doctors);
      }
    } catch (error) {
      console.error('Error loading doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  // Register user
  const registerUser = async (name, email, password) => {
    try {
      setLoading(true);
      const response = await api.post('/api/user/register', { name, email, password });
      
      if (response.data.success) {
        const { token: newToken, user: newUser } = response.data;
        setToken(newToken);
        setUser(newUser);
        localStorage.setItem('docmate_token', newToken);
        localStorage.setItem('docmate_user', JSON.stringify(newUser));
        return { success: true, message: response.data.message };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    } finally {
      setLoading(false);
    }
  };

  // Login user
  const loginUser = async (email, password) => {
    try {
      setLoading(true);
      const response = await api.post('/api/user/login', { email, password });
      
      if (response.data.success) {
        const { token: newToken, user: newUser } = response.data;
        setToken(newToken);
        setUser(newUser);
        localStorage.setItem('docmate_token', newToken);
        localStorage.setItem('docmate_user', JSON.stringify(newUser));
        return { success: true, message: response.data.message };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    } finally {
      setLoading(false);
    }
  };

  // Load user profile
  const loadUserProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/user/profile');
      
      if (response.data.success) {
        setUser(response.data.user);
        localStorage.setItem('docmate_user', JSON.stringify(response.data.user));
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  // Update user profile
  const updateUserProfile = async (profileData) => {
    try {
      setLoading(true);
      const response = await api.put('/api/user/profile', profileData);
      
      if (response.data.success) {
        setUser(response.data.user);
        localStorage.setItem('docmate_user', JSON.stringify(response.data.user));
        return { success: true, message: response.data.message };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Update failed' 
      };
    } finally {
      setLoading(false);
    }
  };

  // Load my appointments
  const loadMyAppointments = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/appointments/my');
      
      if (response.data.success) {
        setAppointments(response.data.appointments);
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  // Book appointment
  const bookAppointment = async (doctorId, slotDate, slotTime) => {
    try {
      setLoading(true);
      const response = await api.post('/api/appointments/book', {
        doctorId,
        slotDate,
        slotTime
      });
      
      if (response.data.success) {
        await loadMyAppointments(); // Reload appointments
        return { success: true, message: response.data.message };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Booking failed' 
      };
    } finally {
      setLoading(false);
    }
  };

  // Cancel appointment
  const cancelAppointment = async (appointmentId) => {
    try {
      setLoading(true);
      const response = await api.patch(`/api/appointments/cancel/${appointmentId}`);
      
      if (response.data.success) {
        await loadMyAppointments(); // Reload appointments
        return { success: true, message: response.data.message };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Cancellation failed' 
      };
    } finally {
      setLoading(false);
    }
  };

  // Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    setAppointments([]);
    localStorage.removeItem('docmate_token');
    localStorage.removeItem('docmate_user');
  };

  const value = {
    user,
    token,
    doctors,
    appointments,
    loading,
    loadDoctors,
    registerUser,
    loginUser,
    loadUserProfile,
    updateUserProfile,
    loadMyAppointments,
    bookAppointment,
    cancelAppointment,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
