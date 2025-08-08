"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { Moon, Sun, Menu } from "lucide-react";

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main
      className={`min-h-screen overflow-hidden font-sans transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white"
          : "bg-gradient-to-br from-[#f5f0e6] via-[#f7f3ea] to-[#eee7db] text-gray-900"
      }`}
    >
      {/* Navbar */}
      <nav
        className={`w-full flex items-center justify-between px-4 md:px-6 py-4 border-b backdrop-blur-md z-50 transition ${
          darkMode
            ? "border-white/10 bg-white/5"
            : "border-gray-200 bg-white/80"
        }`}
      >
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Vision House Optician"
            width={40}
            height={40}
            className="rounded-full"
          />
          <span
            className={`text-lg md:text-xl font-bold ${
              darkMode ? "text-white" : "text-gray-800"
            }`}
          >
            Vision House Optician
          </span>
        </div>

        {/* Desktop Menu */}
        <ul
          className={`hidden md:flex items-center gap-6 text-sm transition ${
            darkMode ? "text-gray-300" : "text-gray-600"
          }`}
        >
          <li className="hover:text-indigo-500 transition cursor-pointer">
            Home
          </li>
          <li className="hover:text-indigo-500 transition cursor-pointer">
            About
          </li>
          <li className="hover:text-indigo-500 transition cursor-pointer">
            Products
          </li>
          <li className="hover:text-indigo-500 transition cursor-pointer">
            Contact
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-700 dark:text-gray-300"
        >
          <Menu />
        </button>

        {/* Dark/Light Mode Toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`hidden md:flex ml-4 items-center gap-2 px-4 py-2 rounded-xl border transition-all hover:shadow-lg ${
            darkMode
              ? "border-white/20 bg-white/5 text-white hover:bg-white/10"
              : "border-gray-300 bg-white text-gray-900 hover:bg-gray-100"
          }`}
        >
          {darkMode ? (
            <>
              <Sun className="w-4 h-4" />
              Light Mode
            </>
          ) : (
            <>
              <Moon className="w-4 h-4" />
              Dark Mode
            </>
          )}
        </button>
      </nav>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <div
          className={`md:hidden px-4 py-3 space-y-2 ${
            darkMode ? "bg-black text-white" : "bg-white text-gray-800"
          }`}
        >
          {["Home", "About", "Products", "Contact"].map((item, idx) => (
            <div
              key={idx}
              className="border-b pb-2 hover:text-indigo-500 cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      )}

      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-24 py-16 md:py-20 gap-10">
        {/* Left Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left max-w-xl"
        >
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight mb-4">
            Discover Vision <br /> with{" "}
            <span className="text-indigo-500">Clarity</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-base sm:text-lg mb-6">
            Premium eyewear, expert consultation, and unbeatable clarity.
            Welcome to a new era of optical care.
          </p>
          <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 transition rounded-md font-medium text-white">
            Explore Collection
          </button>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          <Image
            src="/logo.png"
            alt="Vision House Optician"
            width={280}
            height={280}
            className="drop-shadow-xl rounded-lg mx-auto"
          />
        </motion.div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 px-4 sm:px-6">
        <motion.h2
          className="text-2xl sm:text-3xl font-semibold mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Book Your <span className="text-indigo-500">Free Eye Test</span> Today!
        </motion.h2>
        <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-xl mx-auto text-sm sm:text-base">
          Our certified optometrists are here to help you see clearly. Schedule
          your free eye check-up now.
        </p>
        <button className="px-5 py-3 bg-indigo-500 hover:bg-indigo-600 rounded-md text-white font-medium">
          Book Appointment
        </button>
      </section>

      {/* Testimonials */}
      <section
        className={`py-16 px-4 sm:px-6 transition ${
          darkMode ? "bg-black/10 backdrop-blur-xl" : "bg-white"
        }`}
      >
        <h2
          className={`text-center text-2xl sm:text-3xl font-bold mb-10 ${
            darkMode ? "text-white" : "text-gray-800"
          }`}
        >
          What Our Customers Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Amit Verma",
              feedback:
                "Amazing service and great range of glasses. I love the clarity and comfort!",
            },
            {
              name: "Neha Sharma",
              feedback:
                "Very professional and friendly team. Eye test was quick and accurate.",
            },
            {
              name: "Ravi Mehta",
              feedback:
                "Stylish eyewear and affordable pricing. Highly recommended!",
            },
          ].map((testimonial, index) => (
            <motion.div
              key={index}
              className={`p-6 rounded-xl border shadow-lg transition ${
                darkMode
                  ? "bg-white/5 border-white/10 text-gray-300"
                  : "bg-white border-gray-200 text-gray-800"
              }`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
            <p className="mb-4">&quot;{testimonial.feedback}&quot;</p>
              <h4 className="font-semibold">- {testimonial.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Animation Blob */}
      <motion.div
        className="absolute -top-32 -left-32 w-[400px] h-[400px] rounded-full bg-indigo-700 opacity-20 blur-3xl"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 360, 0] }}
        transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
      />
    </main>
  );
}
