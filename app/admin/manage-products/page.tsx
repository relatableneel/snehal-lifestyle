"use client";

import { useEffect, useState } from "react";

export default function ManageProductsPage() {

  const [products, setProducts] =
    useState<any[]>([]);

  useEffect(() => {

    const savedProducts = JSON.parse(
      localStorage.getItem("products") || "[]"
    );

    setProducts(savedProducts.reverse());

  }, []);

  const handleDelete = (id: number) => {

    const updatedProducts =
      products.filter(
        (product) => product.id !== id
      );

    setProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts.reverse())
    );

  };

  return (
    <main className="min-h-screen bg-[#fcf7f4] p-5">

      {/* Header */}
      <div>

        <h1 className="text-3xl font-serif text-[#4b3131]">
          Manage Products
        </h1>

        <p className="text-[#8b7777] mt-1">
          Delete uploaded products
        </p>

      </div>

      {/* Product List */}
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

              {/* Delete Button */}
              <button
                onClick={() =>
                  handleDelete(product.id)
                }
                className="bg-red-100 text-red-500 px-4 py-2 rounded-full text-sm mt-4"
              >
                Delete Product
              </button>

            </div>

          </div>

        ))}

        {/* Empty State */}
        {products.length === 0 && (

          <div className="bg-white rounded-[28px] p-10 text-center text-[#8b7777]">

            No products uploaded yet ✨

          </div>

        )}

      </section>

    </main>
  );
}