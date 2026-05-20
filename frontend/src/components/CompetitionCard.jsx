import { Calendar, Users, Trophy } from "lucide-react";

function CompetitionCard({ competition = {}, onDetail }) {
  const { title, category, description, tags = [], deadline, registrationFee, prizePool, teamType, minMembers, maxMembers,} = competition;

  const deadlineStr = deadline
    ? new Date(deadline).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "-";

  const teamLabel =
    teamType === "team"
      ? `Tim ${minMembers}–${maxMembers} orang`
      : "Individual";

  return (
    <div
      onClick={onDetail}
      className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition cursor-pointer bg-white flex flex-col gap-3"
    >
      {/* Category */}
      <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">
        {category}
      </p>

      {/* Title */}
      <h3 className="font-extrabold text-gray-800 text-base leading-snug">
        {title}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
        {description}
      </p>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs bg-slate-100 text-slate-600 rounded-full px-2 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Divider */}
      <div className="border-t border-gray-100" />

      {/* Meta info */}
      <div className="flex flex-col gap-1.5 text-xs text-gray-400">
        <div className="flex items-center gap-1.5">
          <Calendar size={12} />
          <span>Deadline: {deadlineStr}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Users size={12} />
          <span>{teamLabel}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Trophy size={12} />
          <span className="text-green-600 font-semibold">{prizePool}</span>
          <span className="ml-auto">{registrationFee}</span>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDetail?.();
        }}
        className="mt-1 w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl py-2 transition"
      >
        Lihat Detail
      </button>
    </div>
  );
}

export default CompetitionCard;