import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Spinner from "./components/Spinner";
import Home from "./pages/Home/Home";
// import { AuthContext } from "./AuthContext";

const AuthRedirect = () => {
  const navigate = useNavigate();
    // const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchUser = async () => {
      const urlParams = new URLSearchParams(window.location.search);
      const token = urlParams.get("token");

      if (token) {
        localStorage.setItem("token", token); // Store token
        try {
          const res = await axios.get(
            "http://localhost:8080/auth/google/user",
            {
              headers: { Authorization: `Bearer ${token}` },
              withCredentials: true,
            }
          );

          //   setUser(res.data.user); // Set user in context
          navigate("/"); // Redirect to home page
        } catch (error) {
          console.error(
            "Failed to fetch user:",
            error.response?.data?.message || error.message
          );
        }
      }
    };

    fetchUser();
  }, [navigate]);

  return (
    <>
      <Home />
      <Spinner />
    </>
  );
};
export default AuthRedirect;
