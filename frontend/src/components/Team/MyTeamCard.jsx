import {
  Users,
  Crown,
  ArrowRight,
} from "lucide-react";

import {
  Link,
} from "react-router-dom";

function MyTeamCard({ team }) {
  return (
    <Link
      to={`/team-room/${team._id}`}
      className="block border border-gray-200 rounded-2xl p-5 hover:shadow-lg hover:border-indigo-300 transition duration-300 bg-white group"
    >

      {/* Top */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 group-hover:text-indigo-600 transition">
            {team.teamName}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {
              team.competition?.title ||
              "Kompetisi tidak ditemukan"
            }
          </p>
        </div>

        <div className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-xs font-medium flex items-center gap-1">
          <Users size={13} />
          {
            team.members?.length || 0
          }

          {' / '}

          {
            team.maxMembers || 5
          }

        </div>

      </div>

      {/* Description */}

      <div className="mt-5">

        <p className="text-sm text-gray-600 leading-relaxed">
          {
            team.description ||
            "Belum ada deskripsi team."
          }
        </p>
      </div>
      {/* Captain */}

      <div className="mt-6 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 border">
          <img
            src={
              team.captain?.profilePicture ||
              "https://ui-avatars.com/api/?name=Captain"
            }
            alt="captain"
            className="w-full h-full object-cover"
          />
        </div>

        <div>
          <div className="flex items-center gap-2">
            <Crown
              size={15}
              className="text-yellow-500"
            />
            <span className="text-sm font-medium text-gray-700">
              Team Captain
            </span>
          </div>
          <p className="text-sm text-gray-500">
            {
              team.captain?.fullName
            }
          </p>
        </div>
      </div>

      {/* Members */}

      <div className="mt-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Users
              size={16}
              className="text-indigo-500"
            />
            <span className="text-sm font-medium text-gray-700">
              Anggota Team
            </span>
          </div>
          <span className="text-xs text-gray-400">
            {
              team.members?.length || 0
            }
            {' '}
            Member
          </span>
        </div>
        <div className="flex flex-wrap gap-3">
          {
            team.members?.map((member) => (
              <div
                key={member._id}
                className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-2"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200">
                  <img
                    src={
                      member.profilePicture ||
                      "https://ui-avatars.com/api/?name=User"
                    }
                    alt="member"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm text-gray-700">
                  {member.fullName}
                </span>
              </div>
            ))
          }

          {
            team.members?.length === 0 && (
              <p className="text-sm text-gray-500">
                Belum ada anggota team
              </p>
            )
          }
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
        <span className="text-sm text-gray-500">
          Masuk ke workspace team
        </span>

        <div className="flex items-center gap-2 text-indigo-600 font-medium text-sm">
          Buka Room
          <ArrowRight
            size={16}
            className="group-hover:translate-x-1 transition"
          />
        </div>
      </div>
    </Link>
  );
}

export default MyTeamCard;