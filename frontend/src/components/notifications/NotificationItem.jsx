export default function NotificationItem({
  request,
}) {

  // =========================
  // Accept
  // =========================

  const handleAccept =
    async (e) => {

      e.stopPropagation();

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `http://localhost:5000/api/team-request/accept/${request._id}`,
            {
              method: "PATCH",

              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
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

        alert(
          "Request diterima"
        );

        window.location.reload();

      } catch (error) {

        console.log(error);

      }

    };

  // =========================
  // Reject
  // =========================

  const handleReject =
    async (e) => {

      e.stopPropagation();

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `http://localhost:5000/api/team-request/reject/${request._id}`,
            {
              method: "PATCH",

              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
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

        alert(
          "Request ditolak"
        );

        window.location.reload();

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="px-4 py-4 border-b border-gray-100 hover:bg-gray-50 transition">

      <div className="flex items-start gap-3">

        {/* Avatar */}
        <img
          src={
            request.sender?.profilePicture ||
            `https://api.dicebear.com/7.x/adventurer/svg?seed=${request.sender?.username}`
          }
          alt="avatar"
          className="w-10 h-10 rounded-full object-cover border"
        />

        {/* Content */}
        <div className="flex-1 min-w-0">

          {/* Title */}
          <p className="text-sm text-gray-800 leading-relaxed">

            <span className="font-semibold">

              {request.sender?.fullName}

            </span>

            {" "}
            ingin bergabung ke team

            {" "}

            <span className="font-semibold text-blue-600">

              {request.team?.teamName}

            </span>

          </p>

          {/* Time */}
          <p className="text-xs text-gray-400 mt-1">

            {new Date(
              request.createdAt
            ).toLocaleString()}

          </p>

          {/* Actions */}
          <div className="flex gap-2 mt-3">

            <button
              onClick={handleAccept}
              className="px-3 py-1.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium transition"
            >

              Accept

            </button>

            <button
              onClick={handleReject}
              className="px-3 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 text-xs font-medium transition"
            >

              Reject

            </button>

          </div>

        </div>

        {/* Dot */}
        <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />

      </div>

    </div>

  );

}