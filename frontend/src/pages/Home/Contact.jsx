import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Link } from "react-router-dom";
import { FaAddressCard, FaPhone } from "react-icons/fa";

const Contact = () => {
  return (
    <div>
      <Header />
      <main className="pt-12">
        <div className="my-10 md:my-14 w-11/12 max-w-6xl 2xl:w-[75%] mx-auto">
          <Link to="/" className="text-gray-400">
            Home
          </Link>
          /<p className="inline-block"> Contact</p>
        </div>
        <div className="w-11/12 max-w-6xl 2xl:w-[75%] mx-auto py-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:h-[80vh] 2xl:h-[60vh] max-h-[450px]">
            <div className="p-4 rounded-lg shadow-xl w-full md:w-1/2 md:h-full flex gap-6 flex-col">
              <div className=" border-b border-gray-400 flex flex-col gap-4 h-1/2">
                <div className="flex items-center gap-3 mt-4">
                  <div className="bg-[#db4444] p-3 rounded-full">
                    <FaPhone className="rotate-90 text-transparent stroke-[24px] stroke-white" />
                  </div>
                  <h5 className="font-bold text-lg">Call to us</h5>
                </div>
                <p className="my-3 md:my-4">
                  We are available 24/7, 7 days a week.
                </p>
                <p>Phone: +8801611112222</p>
              </div>
              <div className="flex flex-col gap-4 h-1/2">
                <div className="flex items-center gap-3 mt-6">
                  <div className="bg-[#db4444] p-3 rounded-full">
                    <FaAddressCard className="rotate-90 text-transparent stroke-[24px] stroke-white" />
                  </div>
                  <h5 className="font-bold text-lg">Write to us</h5>
                </div>
                <div className="py-4">
                  <p className="my-3 md:my-4">
                    Fill out our form and we will contact you within 24 hours.
                  </p>
                  <p>
                    Email: <span>customer@exclusive.com</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 rounded-lg shadow-xl md:w-1/2 md:h-full w-full">
              <form>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-gray-100 border border-gray-200 rounded">
                    <input type="text" placeholder="Name" required className="p-3 h-12 focus:outline-none" />
                  </div>
                  <div className="bg-gray-100 border border-gray-200 rounded">
                    <input type="email" placeholder="Your Email" required className="p-3 h-12 focus:outline-none" />
                  </div>
                  <div className="bg-gray-100 border border-gray-200 rounded">
                    <input
                      type="number"
                      placeholder="Your Phone Number"
                      maxLength={11}
                      required
                      className="p-3 h-12 focus:outline-none  w-full number"
                    />
                  </div>
                  <div className="md:col-span-3 bg-gray-100 border border-gray-200 rounded my-6">
                    <textarea
                      className="w-full resize-none p-3 bg-transparent focus:outline-none h-36"
                      placeholder="Your Message"
                    ></textarea>
                  </div>
                  <button className="text-white bg-[#db4444] py-3 px-6 rounded md:text-left">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
