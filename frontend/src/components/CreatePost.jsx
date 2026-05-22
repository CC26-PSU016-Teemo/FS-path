import { useState } from "react";

// import { useAuth } from "../context/UseAuth";

function CreatePost({ onCreate, }) {

  const [text, setText] = useState("");

  const [image, setImage] = useState(null);

  // const { user } = useAuth();

  // =========================
  // Submit Post
  // =========================

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      if (!text.trim() && !image) return;

      try {

        const token = localStorage.getItem("token");

        const formData = new FormData();

        formData.append("content", text);

        if (image) {

          formData.append("image", image);

        }

        const response =
          await fetch(
            "http://localhost:5000/api/feed",
            {
              method: "POST",

              headers: {
                Authorization:
                  `Bearer ${token}`,
              },

              body:
                formData,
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

        onCreate?.(
          data.feed
        );

        setText("");

        setImage(null);

      } catch (error) {

        console.log(error);

      }

    };

  // =========================

  return (

    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 mb-16">

      <form
        onSubmit={
          handleSubmit
        }
      >

        {/* Text */}
        <textarea
          value={text}
          onChange={(e) =>
            setText(
              e.target.value
            )
          }
          placeholder="Bagikan sesuatu dengan jaringan Anda..."
          className="w-full resize-none p-3 rounded-lg border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
        />

        {/* Preview */}
        {image && (

          <div className="mt-4">

            <img
              src={
                URL.createObjectURL(
                  image
                )
              }
              alt="preview"
              className="w-full max-h-80 object-cover rounded-xl"
            />

          </div>

        )}

        {/* Actions */}
        <div className="flex justify-between items-center mt-4">

          {/* Upload */}
          <label className="cursor-pointer text-sm text-gray-600 hover:text-blue-500">

            📷 Foto

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setImage(
                  e.target.files[0]
                )
              }
              className="hidden"
            />

          </label>

          {/* Submit */}
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
          >

            Post

          </button>

        </div>

      </form>

    </div>

  );

}

export default CreatePost;