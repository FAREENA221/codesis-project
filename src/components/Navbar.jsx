import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <nav className="flex justify-between items-center p-6">
      <div className="flex items-center gap-2">
        <img src="/Lilypad.png.png" alt="logo" className="w-full" />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-8 text-gray-600">
        <li className="hover:text-purple-600 cursor-pointer">Home</li>
        <li className="hover:text-purple-600 cursor-pointer">Network</li>
        <li className="hover:text-purple-600 cursor-pointer">Product</li>
        <li className="hover:text-purple-600 cursor-pointer">Technology</li>
        <li className="hover:text-purple-600 cursor-pointer">Our Story</li>
        <li className="hover:text-purple-600 cursor-pointer">Knowledge Center</li>
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden md:flex gap-4">
        <button className="border px-4 py-2 rounded-lg cursor-pointer">Contact Us</button>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg cursor-pointer">
          Log In
        </button>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <button onClick={toggleMenu} className="font-semibold">☰</button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <ul className="absolute top-16 left-0 w-full bg-white text-gray-600 shadow-lg md:hidden">
          <li className="hover:text-purple-600 cursor-pointer py-2 px-6">Home</li>
          <li className="hover:text-purple-600 cursor-pointer py-2 px-6">Network</li>
          <li className="hover:text-purple-600 cursor-pointer py-2 px-6">Product</li>
          <li className="hover:text-purple-600 cursor-pointer py-2 px-6">Technology</li>
          <li className="hover:text-purple-600 cursor-pointer py-2 px-6">Our Story</li>
          <li className="hover:text-purple-600 cursor-pointer py-2 px-6">Knowledge Center</li>
        </ul>
      )}
    </nav>
  );
}