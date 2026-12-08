import React, { createContext, useContext, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [token, settoken] = useState(localStorage.getItem("token") || null);

  // getting user from the backend
  const getUser = async () => {
    if (!token) return null; 
    try {
      const res = await axios.get("http://localhost:8080/auth/get-user", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data.user || null; 
    } catch (error) {
      console.error("Error fetching user:", error.response?.data?.message || error.message);
      return null; // Prevents React Query from breaking
    }
  };

  // registering user using mutation
  const registerUser = async (credentials) => {
    const res = await axios.post(
      "http://localhost:8080/auth/register",
      credentials
    );
    return res.data;
  };
  const loginUser = async (credentials) => {
    const res = await axios.post(
      "http://localhost:8080/auth/login",
      credentials
    );
    return res.data;
  };
  
  // Get user query
  const { data: user, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
    enabled: !!token, // Only runs if token exists
    retry: false, // Avoids retrying on errors
    onError: (error) => console.error(error.response?.data?.message || error.message),
  });
  //register query
  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      localStorage.setItem("token", data.accessToken),
        settoken(data.accessToken);
      console.log(data.accessToken);
      queryClient.setQueryData(["user"], data.user);
      navigate("/");
    },
    onError: (error) => {
      console.error(error.response?.data?.message);
    },
  });
  //login query
  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: (data) => {
      localStorage.setItem("token", data.accessToken);
      settoken(data.accessToken);
      queryClient.setQueryData(["user"], data.user);
      navigate('/')
    },
  });

  // Logout function
  const logout = () => {
    localStorage.removeItem("token");
    settoken(null);
    queryClient.setQueryData(["user"], null);
  };
  return (
    <AuthContext.Provider
      value={{ user, isLoading, loginMutation, registerMutation, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
