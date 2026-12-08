import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {FaEye} from "react-icons/fa"
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { token } = useParams(); // Get token from URL
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handle password input change
  const handleChange = (e) => {
    setPassword(e.target.value);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(""); // Clear previous errors

    try {
      const res = await axios.post(
        `http://localhost:8080/auth/reset-password/${token}`,
        {
          password,
        }
      );
      console.log(res.data);
      setLoading(false);
      navigate(res.data.redirectUrl);
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || "Something went wrong");
      console.error(err);
    }
  };

  useEffect(() => {
    if (error === "Token has expired") {
      navigate("/forgot-password");
    }
  }, [error, navigate]);

  return (
    <div>
      <header className="py-4 fixed w-full z-20 bg-white border-b border-gray-400 shadow-lg shadow-gray-400">
        <div className="w-11/12 2xl:w-[75%] max-w-6xl mx-auto">
          <Link to="/" className="font-bold text-xl">
            Exclusive
          </Link>
        </div>
      </header>

      <div>
        <div className="bg-[#db4444] text-white pt-20 pb-10 flex justify-center items-center">
          <h1 className="text-lg md:text-3xl font-semibold">Exclusive</h1>
        </div>

        <div className="flex justify-center items-center h-[80vh]">
          <div>
            <h1 className="font-bold text-[#db4444] text-lg mb-4">
              Reset Password
            </h1>
            <form
              onSubmit={handleSubmit}
              className="p-7 w-full mx-auto border border-gray-200 rounded-lg shadow flex justify-between items-start flex-col gap-4"
            >
              <label className="font-bold">Enter Password</label>
              <div className="flex items-center gap-2 border border-gray-200 p-2 rounded ">
                <input
                  onChange={handleChange}
                  value={password}
                  className="focus:outline-none"
                  type={visible ? "text" : "password"}
                  placeholder="Enter Password"
                  required
                />
                <span
                  onClick={() => setVisible(!visible)}
                  className="cursor-pointer text-xl"
                >
                  {visible ? <IoMdEye/> : <IoMdEyeOff/>} 
                </span>
              </div>
              {error && <p className="text-red-500">{error}</p>}
              <button
                type="submit"
                className="bg-[#db4444] text-white font-bold p-3 rounded-lg w-full"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
