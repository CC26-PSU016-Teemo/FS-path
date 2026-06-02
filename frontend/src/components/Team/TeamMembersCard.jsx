import {
  Users,
} from "lucide-react";

import TeamMemberItem from "./TeamMemberItem";

function TeamMembersCard({ team, currentUser, onKickMember, }) {

  // =========================
  // Members
  // =========================

  const members =
    team.members || [];

  // =========================
  // Captain Check
  // =========================

  const isCurrentUserCaptain =
    currentUser?.id ===
    team.captain?._id;

  // =========================

  return (

    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-6">

      {/* ========================= */}
      {/* Header */}
      {/* ========================= */}

      <div className="flex items-center justify-between mb-6">

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center">

            <Users
              size={22}
              className="text-indigo-600"
            />

          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-900">

              Anggota Team

            </h2>

            <p className="text-sm text-slate-500 mt-1">

              {
                members.length
              }

              {" "}

              anggota aktif di workspace

            </p>

          </div>

        </div>

      </div>

      {/* ========================= */}
      {/* Members List */}
      {/* ========================= */}

      {
        members.length > 0 ? (

          <div className="space-y-4">

            {
              members.map((member) => {

                // =========================
                // Captain Check
                // =========================

                const isCaptain =
                  member._id ===
                  team.captain?._id;

                // =========================
                // Can Kick
                // =========================

                const canKick =

                  isCurrentUserCaptain &&

                  !isCaptain;

                return (

                  <TeamMemberItem
                    key={member._id}

                    member={member}

                    isCaptain={isCaptain}

                    canKick={canKick}

                    onKick={() =>
                      onKickMember?.(
                        member._id
                      )
                    }
                  />

                );

              })
            }

          </div>

        ) : (

          <div className="text-center py-10">

            <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-4">

              <Users
                size={28}
                className="text-indigo-600"
              />

            </div>

            <h3 className="font-semibold text-slate-800">

              Belum Ada Anggota

            </h3>

            <p className="text-sm text-slate-500 mt-2">

              Team ini masih belum memiliki anggota aktif.

            </p>

          </div>

        )
      }

    </div>

  );

}

export default TeamMembersCard;