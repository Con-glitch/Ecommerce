import React, { useContext, useState } from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import Spinner from "../components/Spinner";
import { AuthContext } from "../AuthContext";
import loginImg from "../assets/login.png";
import googleImg from "../assets/google.png";

const Login = () => {
  const { loginMutation } = useContext(AuthContext);

  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    loginMutation.mutate(credentials);
  };

  const googleAuth = () => {
    window.open(`http://localhost:8080/auth/google/callback`, "_self");
  };

  return (
    <>
      <Header />
      <div className="pt-28 md:flex justify-between items-center gap-20 md:w-[93%] md:h-[100vh] login_register_image">
        <div className="md:w-7/12 md:h-full">
          <img src={loginImg} alt="Login" className="h-full w-full max-md:hidden" />
        </div>
        <div className="md:w-5/12 w-[90%] login_register">
          <h3 className="text-4xl font-semibold">Log in to Exclusive</h3>
          <p className="my-4 font-semibold">Enter your details below</p>
          
          {loginMutation.isError && (
            <p className="text-red-600">
              {loginMutation.error?.response?.data?.message || "Login failed"}
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-8 mb-4">
            <div className="my-4">
              <input
                name="email"
                type="email"
                placeholder="Email or Phone Number"
                className="border-b border-gray-500 p-2 w-full focus:border focus:outline-none rounded"
                value={credentials.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="my-4">
              <input
                name="password"
                type="password"
                placeholder="Password"
                className="border-b border-gray-500 p-2 w-full focus:border focus:outline-none rounded"
                value={credentials.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="flex justify-between items-center flex-col gap-4">
              <button
                type="submit"
                className="bg-[#DB4444] px-9 py-4 rounded font-semibold text-white w-full cursor-pointer flex justify-center items-center"
                disabled={loginMutation.isLoading}
              >
                {loginMutation.isLoading ? <Spinner /> : "Log in"}
              </button>
            </div>
          </form>

          <button
            onClick={googleAuth}
            className="bg-transparent border border-gray-900 px-9 py-4 rounded font-semibold w-full flex items-center justify-center gap-3 cursor-pointer mb-3"
          >
            <img src={googleImg} alt="google" />
            <span>Sign up with Google</span>
          </button>

          <Link to="/forgot-password" className="text-[#DB4444] self-start my-3">
            Forgot Password?
          </Link>

          <p className="max-md:flex justify-between items-center flex-wrap my-3">
            Don't have an account?{" "}
            <Link to="/register" className="text-[#DB4444] underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </>
  );
};

export default Login;
