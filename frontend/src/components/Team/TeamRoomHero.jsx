import {
  Crown,
  Trophy,
  Users,
  Sparkles,
  Trash2,
  LogOut,
} from "lucide-react";

function TeamRoomHero({

  team,

  isCaptain = false,

  onDeleteTeam,

  onLeaveTeam,

}) {

  // =========================
  // Total Members
  // =========================

  const totalMembers =
    team.members?.length || 0;

  // =========================
  // Delete Team
  // =========================

  const handleDeleteClick =
    () => {

      const confirmDelete =
        window.confirm(
          "Yakin ingin menghapus team ini?"
        );

      if (!confirmDelete) {

        return;

      }

      onDeleteTeam?.();

    };

  // =========================
  // Leave Team
  // =========================

  const handleLeaveClick =
    () => {

      const confirmLeave =
        window.confirm(
          "Yakin ingin keluar dari team ini?"
        );

      if (!confirmLeave) {

        return;

      }

      onLeaveTeam?.();

    };

  // =========================

  return (

    <div className="relative overflow-hidden bg-gradient-to-r from-indigo-700 via-blue-700 to-cyan-600 text-white">

      {/* ========================= */}
      {/* Background Glow */}
      {/* ========================= */}

      <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-400/20 blur-3xl rounded-full" />

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 blur-3xl rounded-full" />

      {/* ========================= */}
      {/* Content */}
      {/* ========================= */}

      <div className="relative max-w-7xl mx-auto px-6 py-14">

        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-10">

          {/* ========================= */}
          {/* Left */}
          {/* ========================= */}

          <div className="flex-1">

            {/* Competition Badge */}

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-sm text-white/80 mb-6">

              <Trophy size={16} />

              {
                team.competition?.title ||
                "Kompetisi Tidak Ditemukan"
              }

            </div>

            {/* Team Name */}

            <h1 className="text-4xl md:text-5xl font-bold leading-tight max-w-3xl">

              {
                team.teamName
              }

            </h1>

            {/* Description */}

            <p className="mt-5 text-white/80 leading-relaxed max-w-3xl text-base md:text-lg">

              {
                team.description ||
                "Belum ada deskripsi untuk team ini."
              }

            </p>

            {/* ========================= */}
            {/* Stats */}
            {/* ========================= */}

            <div className="flex flex-wrap gap-4 mt-8">

              {/* Members */}

              <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-md min-w-[180px]">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-cyan-400/20 flex items-center justify-center">

                    <Users
                      size={20}
                      className="text-cyan-200"
                    />

                  </div>

                  <div>

                    <p className="text-white/60 text-sm">

                      Total Member

                    </p>

                    <h2 className="text-3xl font-bold mt-1">

                      {
                        totalMembers
                      }

                    </h2>

                  </div>

                </div>

              </div>

              {/* Skills */}

              <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-md min-w-[220px]">

                <div className="flex items-center gap-3">

                  <div className="w-11 h-11 rounded-xl bg-yellow-400/20 flex items-center justify-center">

                    <Sparkles
                      size={20}
                      className="text-yellow-200"
                    />

                  </div>

                  <div>

                    <p className="text-white/60 text-sm">

                      Required Skills

                    </p>

                    <div className="flex flex-wrap gap-2 mt-2">

                      {
                        team.requiredSkills?.length > 0 ? (

                          team.requiredSkills
                            .slice(0, 3)
                            .map((skill, index) => (

                              <span
                                key={index}
                                className="px-2 py-1 rounded-lg bg-white/10 text-xs text-white/90 border border-white/10"
                              >

                                {skill}

                              </span>

                            ))

                        ) : (

                          <span className="text-sm text-white/70">

                            No skills added

                          </span>

                        )
                      }

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* ========================= */}
          {/* Captain Card */}
          {/* ========================= */}

          <div className="w-full xl:w-[340px] bg-white/10 border border-white/20 backdrop-blur-xl rounded-3xl p-6 shadow-2xl">

            <div className="flex items-center gap-4">

              <img
                src={
                  team.captain?.profilePicture ||
                  "https://ui-avatars.com/api/?name=Captain"
                }
                alt="captain"
                className="w-20 h-20 rounded-3xl object-cover border-2 border-white/30 shadow-lg"
              />

              <div>

                <div className="flex items-center gap-2 text-yellow-300">

                  <Crown size={16} />

                  <span className="text-sm font-medium">

                    Team Captain

                  </span>

                </div>

                <h3 className="text-2xl font-bold mt-2">

                  {
                    team.captain?.fullName
                  }

                </h3>

                <p className="text-white/70 text-sm mt-1">

                  @
                  {
                    team.captain?.username ||
                    "captain"
                  }

                </p>

              </div>

            </div>

            {/* Divider */}

            <div className="my-6 border-t border-white/10" />

            {/* Info */}

            <div className="space-y-3 text-sm text-white/75">

              <p>

                Captain bertanggung jawab mengatur anggota, strategi kompetisi, dan koordinasi workspace team.

              </p>

              <div className="flex items-center justify-between pt-2">

                <span>

                  Max Members

                </span>

                <span className="font-semibold text-white">

                  {
                    team.maxMembers || 0
                  }

                </span>

              </div>

            </div>

            {/* ========================= */}
            {/* Action Button */}
            {/* ========================= */}

            {
              isCaptain ? (

                <button
                  onClick={handleDeleteClick}
                  className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-red-500 hover:bg-red-600 transition-all duration-200 text-white font-semibold shadow-lg hover:shadow-red-500/30"
                >

                  <Trash2 size={18} />

                  Hapus Team

                </button>

              ) : (

                <button
                  onClick={handleLeaveClick}
                  className="w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/10 transition-all duration-200 text-white font-semibold"
                >

                  <LogOut size={18} />

                  Keluar Team

                </button>

              )
            }

          </div>

        </div>

      </div>

    </div>

  );

}

export default TeamRoomHero;