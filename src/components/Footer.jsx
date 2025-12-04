// Footer.js
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaMediumM,
  FaPinterestP,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300 py-12 px-6 md:px-12 lg:px-20">
      <div className="w-full flex flex-col md:flex-row md:items-center gap-4 border-b border-gray-700 pb-8">
        <input
          type="email"
          placeholder="Enter Your Email Here"
          className="w-full md:w-2/3 px-4 py-3 rounded-md bg-gray-900 text-white placeholder-gray-400 focus:outline-none"
        />
        <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md cursor-pointer">
          Subscribe To Newsletter
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 pt-12">
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">
            Signup and start enjoying the benefits today!
          </h2>

          <button className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-md text-white mb-6 cursor-pointer">
            Sign Up To Lilypads
          </button>
          <div className="flex items-center gap-4 mt-4">
            {[
              <FaFacebookF />,
              <FaTwitter />,
              <FaLinkedinIn />,
              <FaYoutube />,
              <FaMediumM />,
              <FaPinterestP />,
            ].map((Icon, idx) => (
              <div
                key={idx}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-purple-600 cursor-pointer transition"
              >
                {Icon}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between gap-12">

          <div>
            <div className="mb-6 lg:block md:block hidden">
              <img src="/Lilypad.png.png" alt="logo" className="w-full" />
            </div>
            <div className="mb-6">
              <h3 className="text-white font-semibold mb-2">Network</h3>
              <ul className="space-y-1">
                {["Community", "Investor", "Broker"].map((item) => (
                  <li
                    key={item}
                    className="hover:text-purple-600 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-2">Technology</h3>
              <ul className="space-y-1">
                {["Artificial Intelligence", "Block Chain"].map((item) => (
                  <li
                    key={item}
                    className="hover:text-purple-600 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-2">Product</h3>
            <ul className="space-y-1">
              {["Invest", "Discover", "Transact", "Manage"].map((item) => (
                <li
                  key={item}
                  className="hover:text-purple-600 cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h3 className="text-white font-semibold mb-2">Highlights</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Impact of COVID-19 on the food and beverage industry and the
                retail sector
              </p>
              <p className="text-sm text-gray-400 mt-2">
                Commercial lending during COVID-19: navigating the impact
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-8">

          <div>
            <h3 className="text-white font-semibold mb-2">Reach Us At</h3>
            <p className="text-gray-400">
              6751 Columbia Gateway Dr., <br />
              3rd Floor, Columbia, <br />
              MD 21046
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">Our Story</h3>
            <ul className="space-y-1">
              {["Approach", "About Us"].map((item) => (
                <li key={item} className="hover:text-purple-600 cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-2">Knowledge Center</h3>
            <ul className="space-y-1">
              {["Resource", "Blog"].map((item) => (
                <li key={item} className="hover:text-purple-600 cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}