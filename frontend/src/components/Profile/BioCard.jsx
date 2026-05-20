import { useState } from "react";

export default function BioCard({
  bio = "",
  setBio,
}) {

  const [isEditing, setIsEditing] =
    useState(false);

  // =========================
  // Update Bio
  // =========================

  const handleUpdateBio =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            "http://localhost:5000/api/auth/bio",
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body: JSON.stringify({
                bio,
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

        setIsEditing(false);

      } catch (error) {

        console.log(error);

        alert(
          "Something went wrong"
        );

      }

    };

  // =========================

  return (

    <div className="bg-white rounded-2xl shadow-sm p-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <h2 className="text-lg font-semibold text-gray-800">
          Tentang Saya
        </h2>

        {!isEditing ? (

          <button
            onClick={() =>
              setIsEditing(true)
            }
            className="px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-100 rounded-full hover:bg-blue-100 transition"
          >
            Edit
          </button>

        ) : (

          <div className="flex items-center gap-2">

            <button
              onClick={() =>
                setIsEditing(false)
              }
              className="px-3 py-1.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-full hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              onClick={handleUpdateBio}
              className="px-3 py-1.5 text-sm font-medium text-white bg-blue-500 rounded-full hover:bg-blue-600 transition"
            >
              Save
            </button>

          </div>

        )}

      </div>

      {/* Divider */}
      <div className="h-px bg-gray-100 my-3" />

      {/* Content */}
      {!isEditing ? (

        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
          {bio || "Belum ada bio"}
        </p>

      ) : (

        <textarea
          value={bio}
          onChange={(e) =>
            setBio(
              e.target.value
            )
          }
          rows={6}
          placeholder="Tulis bio kamu..."
          className="w-full px-4 py-3 text-sm border border-gray-200 rounded-xl outline-none resize-none focus:ring-2 focus:ring-blue-200"
        />

      )}

    </div>

  );
}