import {
  Crown,
  Users,
} from "lucide-react";

function TeamMemberItem({
  member,
  isCaptain,
}) {

  return (

    <div className="flex items-center justify-between gap-4 p-4 rounded-2xl border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/40 transition">

      {/* Left */}

      <div className="flex items-center gap-4">

        <img
          src={
            member.profilePicture ||
            "https://ui-avatars.com/api/?name=User"
          }
          alt="member"
          className="w-14 h-14 rounded-2xl object-cover border border-gray-200"
        />

        <div>

          <h3 className="font-semibold text-slate-900">

            {
              member.fullName
            }

          </h3>

          <p className="text-sm text-slate-500 mt-1">

            {
              member.username ||
              "Teemo User"
            }

          </p>

        </div>

      </div>

      {/* Right */}

      <div>

        {
          isCaptain ? (

            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium">

              <Crown size={15} />

              Captain

            </div>

          ) : (

            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-indigo-100 text-indigo-700 text-sm font-medium">

              <Users size={15} />

              Member

            </div>

          )
        }

      </div>

    </div>

  );

}

export default TeamMemberItem;