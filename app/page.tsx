"use client";

import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "@/firebase/config";

export default function HomePage() {

  const [products, setProducts] =
    useState<any[]>([]);

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [profile, setProfile] = useState({
    followers: "21.5K",
    bio: "Fashion | Fitness | Lifestyle",
    instagram: "@themillennialsoul_s",
    youtube: "youtube.com/@themillennialsoul_s",
    profileImage: "",
    bannerImage: "",
  });

  useEffect(() => {

    // FETCH PRODUCTS FROM FIREBASE
    const fetchProducts =
      async () => {

        try {

          const querySnapshot =
            await getDocs(
              collection(
                db,
                "products"
              )
            );

          const fetchedProducts =
            querySnapshot.docs.map(
              (doc) => ({
                firestoreId: doc.id,
                ...doc.data(),
              })
            );

          setProducts(
            fetchedProducts.reverse()
          );

        } catch (error) {

          console.error(
            "Error fetching products:",
            error
          );

        }

      };

    fetchProducts();

    // Load Profile
    // FETCH PROFILE FROM FIREBASE
const fetchProfile =
  async () => {

    try {

      const {
        doc,
        getDoc,
      } = await import(
        "firebase/firestore"
      );

      const docRef =
        doc(
          db,
          "profile",
          "mainProfile"
        );

      const docSnap =
        await getDoc(
          docRef
        );

      if (
        docSnap.exists()
      ) {

        const data =
          docSnap.data();

        setProfile({
          followers:
            data.followers ||
            "21.5K",

          bio:
            data.bio ||
            "Fashion | Fitness | Lifestyle",

          instagram:
            data.instagram ||
            "@themillennialsoul_s",

          youtube:
            data.youtube ||
            "youtube.com/@themillennialsoul_s",

          profileImage:
            data.profileImage ||
            "",

          bannerImage:
            data.bannerImage ||
            "",
        });

      }

    } catch (error) {

      console.error(
        error
      );

    }

  };

fetchProfile();

  }, []);

  // Track Product Clicks
  const handleProductClick = (
    productId: number
  ) => {

    const analytics =
      JSON.parse(
        localStorage.getItem(
          "analytics"
        ) || "{}"
      );

    analytics[productId] =
      (analytics[productId] || 0) + 1;

    localStorage.setItem(
      "analytics",
      JSON.stringify(
        analytics
      )
    );

  };

  return (
    <main className="min-h-screen bg-[#fcf7f4] pb-32">

      {/* Instagram Style Header */}
      <section className="px-5 pt-6">

        {/* Top Row */}
        <div className="flex items-center gap-5">

          {/* Profile Image */}
          <img
            src={
              profile.profileImage ||
              "/images/profile.png"
            }
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover border-[4px] border-white shadow-md"
          />

          {/* Right Content */}
          <div className="flex-1">

            {/* Name */}
            <h1 className="text-[24px] leading-[30px] font-serif text-[#4b3131]">
              Snehal & Rupesh
            </h1>

            {/* Subtitle */}
            <p className="text-[#9b7b7b] italic text-lg mt-1">
              Lifestyle ♡
            </p>

            {/* Followers */}
            <div className="mt-3">

              <h2 className="text-3xl font-bold text-[#4b3131] leading-none">
                {profile.followers}
              </h2>

              <p className="text-[#8b7777] text-sm mt-1">
                Followers
              </p>

            </div>

          </div>

        </div>

        {/* Bio */}
        <div className="mt-5 text-[#6f5b5b] leading-7">

          <p>📍 Pune | IN</p>

          <p>{profile.bio}</p>

        </div>

        {/* Social Buttons */}
        <div className="flex gap-3 mt-5">

          {/* Instagram */}
          <a
            href={`https://instagram.com/${profile.instagram.replace(
              "@",
              ""
            )}`}
            target="_blank"
            className="bg-white px-5 py-3 rounded-full shadow-sm text-sm text-[#d28f9f] font-medium"
          >
            Instagram
          </a>

          {/* YouTube */}
          <a
            href={`https://${profile.youtube}`}
            target="_blank"
            className="bg-white px-5 py-3 rounded-full shadow-sm text-sm text-[#d28f9f] font-medium"
          >
            YouTube
          </a>

        </div>

      </section>

      {/* Banner */}
      <section className="px-5 mt-8">

        <img
          src={
            profile.bannerImage ||
            "/images/banner.png"
          }
          alt="Banner"
          className="rounded-[30px] w-full"
        />

      </section>

      {/* Categories */}
      <section className="flex gap-4 overflow-x-auto px-5 mt-8 pb-2">

        {[
          "All",
          "Fashion",
          "Fitness",
          "Beauty",
          "Home",
        ].map((item) => (

          <button
            key={item}
            onClick={() =>
              setSelectedCategory(
                item
              )
            }
            className="flex flex-col items-center min-w-[72px]"
          >

            <div
              className={`w-20 h-20 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                selectedCategory ===
                item
                  ? "bg-[#d98f9f] text-white"
                  : "bg-white text-[#5e4b4b]"
              } shadow-sm`}
            >

              ♡

            </div>

            <p className="text-xs text-[#6f5b5b] mt-2">
              {item}
            </p>

          </button>

        ))}

      </section>

      {/* Products */}
      <section className="mt-10 px-5">

        <h2 className="text-2xl font-serif text-[#4b3131] mb-5">
          Recent Finds ♡
        </h2>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-4">

          {products
            .filter((product) => {

              if (
                selectedCategory ===
                "All"
              ) {
                return true;
              }

              return (
                product.category ===
                selectedCategory
              );

            })
            .map((product: any) => (

              <div
                key={product.id}
                className="bg-white rounded-[28px] overflow-hidden shadow-sm"
              >

                {/* Product Image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-52 object-cover"
                />

                {/* Product Info */}
                <div className="p-4">

                  <h3 className="font-semibold text-[#4b3131]">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">
                    {product.brand}
                  </p>

                  <p className="text-xs text-[#d28f9f] mt-1">
                    {product.category}
                  </p>

                  {/* Shop Button */}
                  <a
                    href={product.link}
                    target="_blank"
                    onClick={() =>
                      handleProductClick(
                        product.id
                      )
                    }
                  >

                    <button className="bg-[#d98f9f] text-white w-full rounded-full py-3 mt-4">
                      Shop Now
                    </button>

                  </a>

                </div>

              </div>

            ))}

        </div>

      </section>

    </main>
  );
}