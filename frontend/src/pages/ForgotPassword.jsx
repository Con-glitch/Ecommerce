import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
const ForgotPassword = () => {
    const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { value } = e.target;
    setEmail(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
        const res = await axios.post("http://localhost:8080/auth/forgot-password", {
          email,
        });
        console.log(res.data);
        setLoading(false);
        navigate(res.data.redirectUrl);
    } catch (error) {
      setError(error.response.data.message);
      setLoading(false);
    }
  };
  return (
    <div>
      <header className="py-4 fixed w-full z-20 bg-white border-b border-gray-400 shadow-lg shadow-gray-400">
        <div className="w-11/12  2xl:w-[75%] max-w-6xl mx-auto">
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
              Forgot Password
            </h1>
            <form
              onSubmit={handleSubmit}
              className="p-7 w-full mx-auto border border-gray-200 rounded-lg shadow flex justify-between items-start flex-col gap-4"
            >
              <label className="font-bold">Enter Email</label>
              <input
                onChange={handleChange}
                value={email}
                className=" border border-gray-200 p-2 rounded focus:outline-none"
                type="email"
                placeholder="Enter Email"
                required
              />
              <button
                type="submit"
                className="bg-[#db4444] text-white font-bold p-3 rounded-lg w-full"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
