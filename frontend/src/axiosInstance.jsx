import Axios from "axios";

const axiosInstance = Axios.create({
  baseURL: "http://localhost:5000", // Replace with your backend URL
});

// Automatically attach Authorization token to all requests
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else if (req){
    
  }
  return config;
});

export default axiosInstance;
// You can also handle responses and errors globally here if needed
//     });