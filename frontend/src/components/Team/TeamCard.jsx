import { Users }
  from "lucide-react";

export default function TeamCard({
  team,
}) {

  const isFull =
    team.members.length >=
    team.maxMembers;

  // =========================
  // Join Team
  // =========================

  const handleJoinTeam =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `http://localhost:5000/api/team-request/${team._id}`,
            {
              method: "POST",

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
          "Permintaan bergabung berhasil dikirim!"
        );

        window.location.reload();

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div className="bg-white rounded-xl shadow-md border border-gray-200 p-5 space-y-4">

      {/* Header */}
      <div className="flex items-start justify-between gap-4">

        <div>

          <h3 className="font-semibold text-lg text-gray-800">

            {team.teamName}

          </h3>

          <p className="text-sm text-gray-500 mt-1">

            Leader:
            {" "}
            {team.captain?.fullName}

          </p>

        </div>

        <div className="flex items-center gap-1 text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-lg">

          <Users size={15} />

          {team.members.length}
          /
          {team.maxMembers}

        </div>

      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 leading-relaxed">

        {team.description}

      </p>

      {/* Skills */}
      {team.requiredSkills?.length > 0 && (

        <div className="flex flex-wrap gap-2">

          {team.requiredSkills.map(
            (skill, index) => (

              <span
                key={index}
                className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full"
              >

                {skill}

              </span>

            )
          )}

        </div>

      )}

      {/* Members */}
      <div>

        <p className="text-sm font-medium text-gray-700 mb-2">

          Anggota Tim

        </p>

        <div className="flex flex-wrap gap-2">

          {team.members.map(
            (member) => (

              <div
                key={member._id}
                className="bg-gray-100 px-3 py-1 rounded-lg text-xs text-gray-700"
              >

                {member.fullName}

              </div>

            )
          )}

          {!isFull && (

            <div className="bg-blue-50 text-blue-600 px-3 py-1 rounded-lg text-xs">

              +
              {team.maxMembers - team.members.length}
              {" "}
              slot kosong

            </div>

          )}

        </div>

      </div>

      {/* Button */}
      <button
        onClick={handleJoinTeam}
        disabled={isFull}
        className={`w-full py-2.5 rounded-xl font-medium transition ${
          isFull
            ? "bg-gray-200 text-gray-500 cursor-not-allowed"
            : "bg-cyan-500 hover:bg-cyan-600 text-white"
        }`}
      >

        {isFull
          ? "Tim Penuh"
          : "✓ Minta Bergabung"}

      </button>

    </div>

  );

}