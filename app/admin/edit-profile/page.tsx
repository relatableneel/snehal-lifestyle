"use client";

import {
  useEffect,
  useState,
} from "react";

import {
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";

import { db } from "@/firebase/config";

export default function EditProfilePage() {

  const [followers, setFollowers] =
    useState("21.5K");

  const [bio, setBio] =
    useState(
      "Fashion | Fitness | Lifestyle"
    );

  const [instagram, setInstagram] =
    useState(
      "@themillennialsoul_s"
    );

  const [youtube, setYoutube] =
    useState(
      "youtube.com/@themillennialsoul_s"
    );

  const [profileImage, setProfileImage] =
    useState("");

  const [bannerImage, setBannerImage] =
    useState("");

  // LOAD PROFILE
  useEffect(() => {

    const fetchProfile =
      async () => {

        try {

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

            setFollowers(
              data.followers ||
                "21.5K"
            );

            setBio(
              data.bio ||
                ""
            );

            setInstagram(
              data.instagram ||
                ""
            );

            setYoutube(
              data.youtube ||
                ""
            );

            setProfileImage(
              data.profileImage ||
                ""
            );

            setBannerImage(
              data.bannerImage ||
                ""
            );

          }

        } catch (error) {

          console.error(
            error
          );

        }

      };

    fetchProfile();

  }, []);

  // IMAGE UPLOAD
  const uploadImage =
    async (
      file: File
    ) => {

      const formData =
        new FormData();

      formData.append(
        "file",
        file
      );

      formData.append(
        "upload_preset",
        "snehal_uploads"
      );

      const response =
        await fetch(
          "https://api.cloudinary.com/v1_1/drapihrhf/image/upload",
          {
            method:
              "POST",
            body: formData,
          }
        );

      const data =
        await response.json();

      return data.secure_url;

    };

  // SAVE PROFILE
  const handleSave =
    async () => {

      try {

        const profileData =
          {
            followers,
            bio,
            instagram,
            youtube,
            profileImage,
            bannerImage,
          };

        await setDoc(
          doc(
            db,
            "profile",
            "mainProfile"
          ),
          profileData
        );

        alert(
          "Profile Updated ✨"
        );

      } catch (error) {

        console.error(
          error
        );

        alert(
          "Failed to update profile"
        );

      }

    };

  return (
    <main className="min-h-screen bg-[#fcf7f4] p-5">

      {/* Header */}
      <div>

        <h1 className="text-3xl font-serif text-[#4b3131]">
          Edit Profile
        </h1>

        <p className="text-[#8b7777] mt-1">
          Update creator profile
        </p>

      </div>

      {/* Form */}
      <section className="bg-white rounded-[35px] p-6 shadow-sm mt-8 space-y-5">

        {/* Followers */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Followers Count
          </label>

          <input
            type="text"
            value={followers}
            onChange={(e) =>
              setFollowers(
                e.target.value
              )
            }
            className="w-full mt-2 border border-[#f1dddd] rounded-2xl px-5 py-4 outline-none"
          />

        </div>

        {/* Bio */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Bio
          </label>

          <textarea
            value={bio}
            onChange={(e) =>
              setBio(
                e.target.value
              )
            }
            className="w-full mt-2 border border-[#f1dddd] rounded-2xl px-5 py-4 outline-none min-h-[120px]"
          />

        </div>

        {/* Instagram */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Instagram Username
          </label>

          <input
            type="text"
            value={instagram}
            onChange={(e) =>
              setInstagram(
                e.target.value
              )
            }
            className="w-full mt-2 border border-[#f1dddd] rounded-2xl px-5 py-4 outline-none"
          />

        </div>

        {/* YouTube */}
        <div>

          <label className="text-sm text-[#7b6666]">
            YouTube Link
          </label>

          <input
            type="text"
            value={youtube}
            onChange={(e) =>
              setYoutube(
                e.target.value
              )
            }
            className="w-full mt-2 border border-[#f1dddd] rounded-2xl px-5 py-4 outline-none"
          />

        </div>

        {/* Profile Image */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Upload Profile Picture
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={
              async (e) => {

                const file =
                  e.target
                    .files?.[0];

                if (!file)
                  return;

                const uploadedUrl =
                  await uploadImage(
                    file
                  );

                setProfileImage(
                  uploadedUrl
                );

              }
            }
            className="w-full mt-2"
          />

        </div>

        {/* Banner Image */}
        <div>

          <label className="text-sm text-[#7b6666]">
            Upload Banner Image
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={
              async (e) => {

                const file =
                  e.target
                    .files?.[0];

                if (!file)
                  return;

                const uploadedUrl =
                  await uploadImage(
                    file
                  );

                setBannerImage(
                  uploadedUrl
                );

              }
            }
            className="w-full mt-2"
          />

        </div>

        {/* Save Button */}
        <button
          onClick={
            handleSave
          }
          className="w-full bg-[#d98f9f] text-white rounded-full py-4 mt-3 font-medium"
        >
          Save Profile ✨
        </button>

      </section>

    </main>
  );
}