import {
  useState,
  useRef,
} from "react";

import {
  MapPin,
  Pencil,
} from "lucide-react";

import {
  useAuth,
} from "../../context/UseAuth";

export default function ProfileHeader({

  role = "",

  location = "",

  setRole,

  setLocation,

  avatar,

}) {

  const { user } =
    useAuth();

  // =========================
  // States
  // =========================

  const [isEditing,
    setIsEditing] =
    useState(false);

  const [
    editedRole,
    setEditedRole
  ] = useState(role);

  const [
    editedLocation,
    setEditedLocation
  ] = useState(location);

  const fileInputRef =
    useRef(null);

  // =========================
  // Edit Profile
  // =========================

  const handleUpdateProfile =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            "http://localhost:5000/api/auth/profile",
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body: JSON.stringify({
                role:
                  editedRole,

                location:
                  editedLocation,
              }),
            }
          );

        const data =
          await response.json();

        if (!response.ok) {

          alert(
            data.message
          );

          return;

        }

        setRole(
          editedRole
        );

        setLocation(
          editedLocation
        );

        setIsEditing(false);

      } catch (error) {

        console.log(error);

      }

    };

  // =========================
  // Avatar Upload
  // =========================

  const handleAvatarClick =
    () => {

      fileInputRef.current.click();

    };

  const handleAvatarChange =
    async (e) => {

      try {

        const file =
          e.target.files[0];

        if (!file) return;

        const token =
          localStorage.getItem(
            "token"
          );

        const formData =
          new FormData();

        formData.append(
          "avatar",
          file
        );

        const response =
          await fetch(
            "http://localhost:5000/api/auth/profile-picture",
            {
              method: "PATCH",

              headers: {
                Authorization:
                  `Bearer ${token}`,
              },

              body: formData,
            }
          );

        const data =
          await response.json();

        if (!response.ok) {

          alert(
            data.message
          );

          return;

        }

        window.location.reload();

      } catch (error) {

        console.log(error);

      }

    };

  // =========================

  return (

    <div className="w-full max-w-5xl mx-auto px-4">

      <div className="relative bg-white rounded-2xl shadow-md overflow-hidden">

        {/* Cover */}
        <div className="h-32 sm:h-40 bg-gradient-to-r from-blue-700 to-blue-500" />

        {/* Content */}
        <div className="relative px-6 pb-6 pt-16 sm:pt-12 flex flex-col items-center text-center">

          {/* Avatar */}
          <div className="absolute -top-12 sm:left-6 sm:translate-x-0 left-1/2 -translate-x-1/2">

            <div
              onClick={handleAvatarClick}
              className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-2 shadow-md cursor-pointer group"
            >

              <img
                src={
                  avatar ||
                  user?.profilePicture ||
                  `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.username}`
                }
                alt="avatar"
                className="w-full h-full rounded-full object-cover"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 rounded-full bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-xs font-medium">

                Change

              </div>

            </div>

            {/* Hidden Input */}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleAvatarChange}
              className="hidden"
            />

          </div>

          {/* Edit Button */}
          {!isEditing ? (

            <button
              onClick={() =>
                setIsEditing(true)
              }
              className="mt-2 sm:mt-0 sm:absolute sm:right-6 sm:top-20 flex items-center gap-2 px-4 py-2 bg-white border rounded-xl shadow-sm hover:bg-gray-50 transition"
            >

              <Pencil size={16} />

              Edit Profil

            </button>

          ) : (

            <div className="mt-2 sm:mt-0 sm:absolute sm:right-6 sm:top-20 flex items-center gap-2">

              <button
                onClick={() => {

                  setEditedRole(
                    role
                  );

                  setEditedLocation(
                    location
                  );

                  setIsEditing(false);

                }}
                className="px-4 py-2 bg-white border rounded-xl shadow-sm hover:bg-gray-50 transition"
              >
                Cancel
              </button>

              <button
                onClick={
                  handleUpdateProfile
                }
                className="px-4 py-2 text-white bg-blue-500 rounded-xl hover:bg-blue-600 transition"
              >
                Save
              </button>

            </div>

          )}

          {/* Name */}
          <h1 className="text-xl sm:text-2xl font-bold text-blue-900 mt-2">

            {user?.fullName}

          </h1>

          {/* Role */}
          {!isEditing ? (

            <p className="text-sm text-gray-600 mt-1">

              {role || "Belum ada role"}

            </p>

          ) : (

            <input
              type="text"
              value={editedRole}
              onChange={(e) =>
                setEditedRole(
                  e.target.value
                )
              }
              placeholder="Your role"
              className="mt-2 px-4 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200"
            />

          )}

          {/* Location */}
          {!isEditing ? (

            <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">

              <MapPin size={14} />

              {location || "Belum ada lokasi"}

            </div>

          ) : (

            <div className="mt-3 w-full max-w-xs">

              <input
                type="text"
                value={editedLocation}
                onChange={(e) =>
                  setEditedLocation(
                    e.target.value
                  )
                }
                placeholder="Your location"
                className="w-full px-4 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200"
              />

            </div>

          )}

        </div>

      </div>

    </div>

  );

}