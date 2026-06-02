function TeamApplicantCard({

  team,

  onRemove,

}) {

  return (

    <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        {/* LEFT */}
        <div className="flex items-start gap-4">

          {/* Team Avatar */}
          <img
            src={
              team?.teamImage ||
              `https://api.dicebear.com/7.x/shapes/svg?seed=${team?.teamName}`
            }
            alt="team"
            className="w-14 h-14 rounded-xl object-cover border"
          />

          {/* Team Info */}
          <div className="space-y-1">

            <h2 className="text-lg font-semibold text-gray-800">

              {team?.teamName}

            </h2>

            <p className="text-sm text-gray-500">

              Captain:
              {" "}
              <span className="font-medium text-gray-700">

                {team?.captain?.fullName ||
                  "Unknown"}

              </span>

            </p>

            <p className="text-sm text-gray-500">

              Members:
              {" "}
              <span className="font-medium text-gray-700">

                {team?.members?.length || 0}

              </span>

            </p>

            {team?.description && (

              <p className="text-sm text-gray-600 line-clamp-2">

                {team.description}

              </p>

            )}

          </div>

        </div>

        {/* RIGHT */}
        <div className="flex items-center justify-end">

          <button
            onClick={() =>
              onRemove(team._id)
            }
            className="px-4 py-2 rounded-xl bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition"
          >

            Remove Team

          </button>

        </div>

      </div>

    </div>

  );

}

export default TeamApplicantCard;