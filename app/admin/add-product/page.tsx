"use client";

import { useState } from "react";

import {
  collection,
  addDoc,
} from "firebase/firestore";

import { db } from "@/firebase/config";

export default function AddProductPage() {

  const [productName, setProductName] =
    useState("");

  const [brand, setBrand] =
    useState("");

  const [affiliateLink, setAffiliateLink] =
    useState("");

  const [category, setCategory] =
    useState("Fashion");

  const [selectedImage, setSelectedImage] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {

    if (
      e.target.files &&
      e.target.files[0]
    ) {

      setSelectedImage(
        e.target.files[0]
      );

    }

  };

  const handleAddProduct =
    async () => {

      if (
        !productName ||
        !brand ||
        !affiliateLink ||
        !selectedImage
      ) {

        alert(
          "Please fill all fields"
        );

        return;

      }

      try {

        setLoading(true);

        // Upload image to Cloudinary
        const formData =
          new FormData();

        formData.append(
          "file",
          selectedImage
        );

        formData.append(
          "upload_preset",
          "snehal_uploads"
        );

        const cloudinaryResponse =
          await fetch(
            "https://api.cloudinary.com/v1_1/drapihrhf/image/upload",
            {
              method: "POST",
              body: formData,
            }
          );

        const cloudinaryData =
          await cloudinaryResponse.json();

        // Create Product Object
        const newProduct = {
          id: Date.now(),
          name: productName,
          brand,
          image:
            cloudinaryData.secure_url,
          link: affiliateLink,
          category,
          createdAt:
            new Date(),
        };

        // SAVE TO FIREBASE
        await addDoc(
          collection(
            db,
            "products"
          ),
          newProduct
        );

        alert(
          "Product Added Successfully ✨"
        );

        // Reset Fields
        setProductName("");
        setBrand("");
        setAffiliateLink("");
        setCategory("Fashion");
        setSelectedImage(null);

      } catch (error) {

        console.error(error);

        alert(
          "Something went wrong"
        );

      } finally {

        setLoading(false);

      }

    };

  return (
    <main className="min-h-screen bg-[#fcf7f4] p-5">

      {/* Header */}
      <div>

        <h1 className="text-3xl font-serif text-[#4b3131]">
          Add Product
        </h1>

        <p className="text-[#8b7777] mt-1">
          Upload your latest affiliate find ✨
        </p>

      </div>

      {/* Form */}
      <section className="bg-white rounded-[35px] p-6 shadow-sm mt-8 space-y-5">

        {/* Product Name */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Product Name
          </label>

          <input
            type="text"
            placeholder="Floral Maxi Dress"
            value={productName}
            onChange={(e) =>
              setProductName(
                e.target.value
              )
            }
            className="w-full mt-2 border border-[#f1dddd] rounded-2xl px-5 py-4 outline-none"
          />

        </div>

        {/* Brand */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Brand / Platform
          </label>

          <input
            type="text"
            placeholder="Amazon / Myntra"
            value={brand}
            onChange={(e) =>
              setBrand(
                e.target.value
              )
            }
            className="w-full mt-2 border border-[#f1dddd] rounded-2xl px-5 py-4 outline-none"
          />

        </div>

        {/* Category */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Select Category
          </label>

          <select
            value={category}
            onChange={(e) =>
              setCategory(
                e.target.value
              )
            }
            className="w-full mt-2 border border-[#f1dddd] rounded-2xl px-5 py-4 outline-none bg-white"
          >

            <option>
              Fashion
            </option>

            <option>
              Fitness
            </option>

            <option>
              Beauty
            </option>

            <option>
              Home
            </option>

          </select>

        </div>

        {/* Affiliate Link */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Affiliate Link
          </label>

          <input
            type="text"
            placeholder="Paste affiliate link"
            value={affiliateLink}
            onChange={(e) =>
              setAffiliateLink(
                e.target.value
              )
            }
            className="w-full mt-2 border border-[#f1dddd] rounded-2xl px-5 py-4 outline-none"
          />

        </div>

        {/* Image Upload */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Upload Product Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={
              handleImageChange
            }
            className="w-full mt-2 border border-[#f1dddd] rounded-2xl px-5 py-4 outline-none bg-white"
          />

        </div>

        {/* Submit */}
        <button
          onClick={
            handleAddProduct
          }
          disabled={loading}
          className="w-full bg-[#d98f9f] text-white rounded-full py-4 mt-3 font-medium"
        >

          {loading
            ? "Uploading..."
            : "Add Product ✨"}

        </button>

      </section>

    </main>
  );
}