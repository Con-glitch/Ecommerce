import React, { useContext } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { AuthContext } from "../AuthContext";
import { FaCamera } from "react-icons/fa";

const Profile = () => {
  const { user } = useContext(AuthContext);
  const date = new Date("2025-03-29T12:31:09.988Z");

  const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <div>
      <Header />
      <main className=" pt-12">
        <div className="my-10 md:my-14 w-11/12 max-w-6xl 2xl:w-[75%] mx-auto">
          <div className="text-gray-400">
            Home /<p className="inline-block"> Profile</p>
          </div>
        </div>
        <div className="my-10 md:my-14 max-w-6xl w-full md:w-[96%] 2xl:w-[87%] mx-auto">
          <div className="flex justify-between items-center flex-col md:flex-row gap-5">
            <div className="w-full md:w-[45%] 2xl:w-[40%] flex flex-col items-center">
              <h2 className="text-2xl md:text-5xl font-semibold mb-4 md:mb-8">
                Profile
              </h2>
              <div className="w-40 h-40 rounded-full overflow-hidden relative">
                <div className="absolute top-0 left-0 bg-[#00000052] text-white w-40 h-40 cursor-pointer flex justify-center items-center opacity-0 hover:opacity-100 transition-all duration-300">
                  <FaCamera className="w-12 h-12 m-auto" />
                </div>
                {user?.profilePic ? (
                  <img
                    src={user.profilePic}
                    alt="profile"
                    className="w-40 h-40 rounded-full"
                  />
                ) : (
                  <img
                    src="https://www.pngkey.com/png/full/114-1149878_setting-user-avatar-in-specific-size-without-breaking.png"
                    alt="profile"
                    className="w-40 h-40 rounded-full"
                  />
                )}
              </div>
              <h3 className="text-xl font-bold mt-4">{user?.name}</h3>
              <p className="text-gray-500">{user?.email}</p>
              <p className="text-gray-500">{user?.role}</p>
              <div className="mt-8 flex flex-col items-center gap-2">
                <h3 className="text-xl font-bold">Joined</h3>
                <p>{formattedDate}</p>
              </div>
            </div>
            <div className="w-full md:w-[45%] 2xl:w-[40%] flex flex-col items-center">
              <div className="w-full bg-[#db4444] text-white py-3 rounded-lg mb-4 max-w-[90%]">
                <button className="w-full mb-4 py-3 hover:scale-110 transition-all duration-300 shad">
                  <h3 className="text-xl font-bold">Edit Profile</h3>
                </button>
                <button className="w-full mb-4 py-3 hover:scale-110 transition-all duration-300 shad">
                  <h3 className="text-xl font-bold">Change Password</h3>
                </button>
                <button className="w-full mb-4 py-3 hover:scale-110 transition-all duration-300 shad">
                  <h3 className="text-xl font-bold">Delete Account</h3>
                </button>
                <button className="w-full mb-4 py-3 hover:scale-110 transition-all duration-300 shad">
                  <h3 className="text-xl font-bold">Orders</h3>
                </button>
                <button className="w-full mb-4 py-3 hover:scale-110 transition-all duration-300 shad">
                  <h3 className="text-xl font-bold">Wishlist</h3>
                </button>
                <button className="w-full mb-4 py-3 hover:scale-110 transition-all duration-300 shad">
                  <h3 className="text-xl font-bold">Settings</h3>
                </button>
                <button className="w-full mb-4 py-3 hover:scale-110 transition-all duration-300 shad">
                  <h3 className="text-xl font-bold">Logout</h3>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Profile;
