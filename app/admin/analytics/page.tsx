"use client";

import { useEffect, useState } from "react";

export default function AnalyticsPage() {

  const [products, setProducts] =
    useState<any[]>([]);

  const [analytics, setAnalytics] =
    useState<any>({});

  useEffect(() => {

    const savedProducts = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    const savedAnalytics = JSON.parse(
      localStorage.getItem("analytics") || "{}"
    );

    setProducts(savedProducts.reverse());

    setAnalytics(savedAnalytics);

  }, []);

  // TOTAL CLICKS
  const totalClicks = (
  Object.values(analytics) as number[]
).reduce(
  (acc, curr) => acc + curr,
  0
);

  return (
    <main className="min-h-screen bg-[#fcf7f4] p-5">

      {/* Header */}
      <div>

        <h1 className="text-3xl font-serif text-[#4b3131]">
          Analytics
        </h1>

        <p className="text-[#8b7777] mt-1">
          Track affiliate performance ✨
        </p>

      </div>

      {/* Total Clicks Card */}
      <section className="bg-white rounded-[30px] p-6 shadow-sm mt-8">

        <p className="text-sm text-[#8b7777]">
          Total Product Clicks
        </p>

        <h2 className="text-5xl font-bold text-[#4b3131] mt-3">
          {totalClicks}
        </h2>

      </section>

      {/* Product Analytics */}
      <section className="mt-8 space-y-4">

        {products.map((product) => (

          <div
            key={product.id}
            className="bg-white rounded-[28px] p-4 shadow-sm flex gap-4"
          >

            {/* Product Image */}
            <img
              src={product.image}
              alt={product.name}
              className="w-24 h-24 rounded-2xl object-cover"
            />

            {/* Product Info */}
            <div className="flex-1">

              <h2 className="font-semibold text-[#4b3131]">
                {product.name}
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                {product.category}
              </p>

              <div className="mt-4">

                <p className="text-sm text-[#8b7777]">
                  Clicks
                </p>

                <h3 className="text-2xl font-bold text-[#d98f9f]">
                  {analytics[product.id] || 0}
                </h3>

              </div>

            </div>

          </div>

        ))}

      </section>

    </main>
  );
}