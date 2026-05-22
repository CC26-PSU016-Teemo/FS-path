import { useState } from "react";
import { useAuth } from "../context/UseAuth";

function PostCard({ _id, user, content, image, likes = [], comments = [], createdAt, }) {

  const [openMenu, setOpenMenu] = useState(false);

  const [isEditing, setIsEditing] = useState(false);

  const [editContent, setEditContent] = useState(content);
  const { user: currentUser } = useAuth();

  const isOwner = currentUser?._id === user?._id;

  // =========================
  // Update Feed
  // =========================

  const handleUpdate = async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await fetch(
          `http://localhost:5000/api/feed/${_id}`,
          {
            method: "PATCH",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },

            body: JSON.stringify({
              content:
                editContent,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {

        alert(data.message);

        return;

      }

      setIsEditing(false);

      window.location.reload();

    } catch (error) {

      console.log(error);

    }

  };

  // =========================
  // Delete Feed
  // =========================

  const handleDelete = async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );

      const response =
        await fetch(
          `http://localhost:5000/api/feed/${_id}`,
          {
            method: "DELETE",

            headers: {
              Authorization:
                `Bearer ${token}`,
            },
          }
        );

      const data =
        await response.json();

      if (!response.ok) {

        alert(data.message);

        return;

      }

      window.location.reload();

    } catch (error) {

      console.log(error);

    }

  };

  // Link Content
  const formatContent = (text) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;

    return text.split(urlRegex)
      .map((part, index) =>

        urlRegex.test(part)
          ? (
            <a
              key={index}
              href={part}
              target="_blank"
              rel="noreferrer"
              className="text-blue-500 hover:underline break-all"
            >
              {part}
            </a>
          )
          : part

      );

  };

  return (

    <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 space-y-4">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <img
            src={
              user?.profilePicture ||
              `https://api.dicebear.com/7.x/adventurer/svg?seed=${user?.username}`
            }
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover border"
          />

          <div>

            <h3 className="font-semibold text-sm text-gray-800">

              {user?.fullName}

            </h3>

            <p className="text-xs text-gray-500">

              @{user?.username}

            </p>

            {createdAt && (

              <p className="text-xs text-gray-400">
                {new Date(createdAt).toLocaleString('id-ID', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                })}

              </p>

            )}

          </div>

        </div>

        {/* Menu */}
        {
          isOwner && (

            <div className="relative">

              <button
                onClick={() =>
                  setOpenMenu(!openMenu)
                }
                className="text-gray-400 hover:text-gray-600 text-xl"
              >
                ⋯
              </button>

              {openMenu && (
                <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden z-20">
                  <button
                    onClick={() => {
                      setIsEditing(true);
                      setOpenMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition"
                  >
                    ✏️ Edit
                  </button>

                  <button
                    onClick={handleDelete}
                    className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition"
                  >
                    🗑 Delete
                  </button>
                </div>
              )}
            </div>
          )
        }

      </div>

      {/* Content */}
      {isEditing ? (

        <div className="space-y-3">

          <textarea
            value={editContent}
            onChange={(e) =>
              setEditContent(
                e.target.value
              )
            }
            rows={4}
            className="w-full p-3 border border-gray-200 rounded-xl outline-none resize-none focus:ring-2 focus:ring-blue-200"
          />

          <div className="flex justify-end gap-2">

            <button
              onClick={() =>
                setIsEditing(false)
              }
              className="px-4 py-2 text-sm border border-gray-200 rounded-lg"
            >

              Cancel

            </button>

            <button
              onClick={handleUpdate}
              className="px-4 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >

              Save

            </button>

          </div>

        </div>

      ) : (

        content && (

          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">

            {formatContent(content)}

          </p>

        )

      )}

      {/* Image */}
      {image && (

        <img
          src={image}
          alt="post"
          className="w-full rounded-xl max-h-[500px] object-cover border"
        />

      )}

      {/* Stats */}
      <div className="flex gap-4 text-sm text-gray-500">

        <span>
          👍 {likes.length}
        </span>

        <span>
          💬 {comments.length}
        </span>

      </div>

      {/* Actions */}
      <div className="flex justify-around border-t pt-3 text-sm text-gray-600">

        <button className="hover:text-blue-500 transition">

          👍 Suka

        </button>

        <button className="hover:text-blue-500 transition">

          💬 Komentar

        </button>

        <button className="hover:text-blue-500 transition">

          📤 Bagikan

        </button>

      </div>

    </div>

  );

}

export default PostCard;