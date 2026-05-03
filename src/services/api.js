import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getToken = () => localStorage.getItem("token") || "";

export const registerUser = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

export const loginUser = async (data) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

export const getServices = async () => {
  const response = await api.get("/services");
  return response.data.services || [];
};

export const getServiceById = async (id) => {
  const response = await api.get(`/services/${id}`);
  return response.data.service;
};

export const createBooking = async (data) => {
  const response = await api.post("/bookings", data);
  return response.data;
};

export const getUserBookings = async () => {
  const response = await api.get("/bookings/user");
  return response.data.bookings || [];
};

export const getProviderBookings = async () => {
  const response = await api.get("/bookings/provider");
  return response.data.bookings || [];
};

export const createService = async (data) => {
  const response = await api.post("/services", data);
  return response.data;
};

export const updateBookingStatus = async (bookingId, status) => {
  const response = await api.put(`/bookings/${bookingId}/status`, { status });
  return response.data;
};

export default api;
