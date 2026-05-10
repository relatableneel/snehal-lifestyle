"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminPage() {

  const [password, setPassword] =
    useState("");

  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  useEffect(() => {

    const savedLogin =
      localStorage.getItem("admin-auth");

    if (savedLogin === "true") {
      setIsLoggedIn(true);
    }

  }, []);

  const handleLogin = () => {

    if (password === "snehal123") {

      localStorage.setItem(
        "admin-auth",
        "true"
      );

      setIsLoggedIn(true);

    } else {

      alert("Wrong Password");

    }

  };

  const handleLogout = () => {

    localStorage.removeItem(
      "admin-auth"
    );

    setIsLoggedIn(false);

  };

  // LOGIN
  if (!isLoggedIn) {

    return (
      <main className="min-h-screen bg-[#fcf7f4] flex items-center justify-center px-5">

        <div className="bg-white rounded-[35px] p-8 w-full max-w-sm shadow-sm">

          <h1 className="text-3xl font-serif text-center text-[#4b3131]">
            Admin Login
          </h1>

          <p className="text-center text-[#8b7777] mt-2">
            Snehal & Rupesh Lifestyle
          </p>

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="w-full mt-8 border border-[#f1dddd] rounded-full px-5 py-4 outline-none"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-[#d98f9f] text-white rounded-full py-4 mt-5 font-medium"
          >
            Login
          </button>

        </div>

      </main>
    );

  }

  // DASHBOARD
  return (
    <main className="min-h-screen bg-[#fcf7f4] p-5">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-serif text-[#4b3131]">
            Dashboard
          </h1>

          <p className="text-[#8b7777] mt-1">
            Welcome back ✨
          </p>

        </div>

        <button
          onClick={handleLogout}
          className="bg-white px-5 py-3 rounded-full shadow-sm"
        >
          Logout
        </button>

      </div>

      {/* Dashboard Cards */}
<section className="mt-10 flex flex-col gap-6 pb-10">

        {/* Add Product */}
        <Link href="/admin/add-product">

          <div className="bg-white rounded-[32px] p-6 shadow-sm cursor-pointer transition-all active:scale-[0.98]">

            <h2 className="text-lg font-semibold text-[#4b3131]">
              Add Product
            </h2>

            <p className="text-sm text-[#8b7777] mt-1">
              Upload affiliate products
            </p>

          </div>

        </Link>

        {/* Manage Products */}
        <Link href="/admin/manage-products">

          <div className="bg-white rounded-[28px] p-5 shadow-sm cursor-pointer">

            <h2 className="text-lg font-semibold text-[#4b3131]">
              Manage Products
            </h2>

            <p className="text-sm text-[#8b7777] mt-1">
              Delete uploaded products
            </p>

          </div>

        </Link>

        {/* Edit Profile */}
        <Link href="/admin/edit-profile">

          <div className="bg-white rounded-[28px] p-5 shadow-sm cursor-pointer">

            <h2 className="text-lg font-semibold text-[#4b3131]">
              Edit Profile
            </h2>

            <p className="text-sm text-[#8b7777] mt-1">
              Update creator profile
            </p>

          </div>

        </Link>

        {/* Analytics */}
        <Link href="/admin/analytics">

          <div className="bg-white rounded-[28px] p-5 shadow-sm cursor-pointer">

            <h2 className="text-lg font-semibold text-[#4b3131]">
              Analytics
            </h2>

            <p className="text-sm text-[#8b7777] mt-1">
              Track affiliate clicks
            </p>

          </div>

        </Link>

      </section>

    </main>
  );
}