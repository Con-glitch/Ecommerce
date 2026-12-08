import React, { useState, useContext } from "react";
import Header from "../components/Header";
import { AuthContext } from "../AuthContext";

import login from "../assets/login.png";
import googleImg from "../assets/google.png";
import { Link } from "react-router-dom";

const Register = () => {
  const googleAuth = () => {
    window.open("http://localhost:8080/auth/google/callback", "_self");
  };

  const [credentials, setcredentials] = useState({
    name: "",
    email: "",
    password: "",
  });
  const { registerMutation } = useContext(AuthContext);
  const handleChange = (event) => {
    const { name, value } = event.target;
    setcredentials((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    registerMutation.mutate(credentials);
  };

  return (
    <>
      <Header />
      <div className="pt-28 md:flex justify-between items-center gap-20 md:w-[93%] h-[100vh] login_register_image">
        <div className="md:w-7/12 h-full max-md:hidden">
          <img src={login} alt="image" className="h-full w-full" />
        </div>
        <div className="md:w-5/12 login_register w-[90%]">
          <h3 className="text-4xl font-semibold">Create an account</h3>
          <p className="my-4 font-semibold">Enter your details below</p>
          {registerMutation.isError && (
            <p className="text-red-600">
              {registerMutation.error.response?.data?.message}
            </p>
          )}
          <form onSubmit={handleSubmit} className="mt-8">
            <div className="my-4">
              <input
                type="text"
                placeholder="Name"
                name="name"
                value={credentials.name}
                onChange={handleChange}
                className="border-b border-gray-500 p-2 w-full focus:border focus:outline-none rounded"
              />
            </div>
            <div className="my-4">
              <input
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                placeholder="Email or Phone Number"
                className="border-b border-gray-500 p-2 w-full focus:border focus:outline-none rounded"
              />
            </div>
            <div className="my-4">
              <input
                type="password"
                placeholder="Password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                className="border-b border-gray-500 p-2 w-full focus:border focus:outline-none rounded"
              />
            </div>
            <div className="flex justify-between items-center mt-12">
              <button className="bg-[#DB4444] px-9 py-4 rounded font-semibold text-white w-full cursor-pointer">
                Create Account
              </button>
            </div>
          </form>
          <div className="mt-4">
            <button
              onClick={googleAuth}
              className="bg-transparent border border-gray-900 px-9 py-4 rounded font-semibold w-full flex items-center justify-center gap-3 cursor-pointer"
            >
              <img src={googleImg} alt="google" />
              <span>Sign up with Google</span>
            </button>
          </div>
          <p>
            Already Have an Account?{" "}
            <Link to="/signup" className="text-[#DB4444] underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Register;
