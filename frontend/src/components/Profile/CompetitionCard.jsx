import { Calendar, Users, Tag } from "lucide-react";

export default function CompetitionCard({ competition = {}, onDetail }) {
  const {
    title,
    description,
    category,
    tags = [],
    deadline,
    registrationFee,
    prizePool,
    teamType,
    minMembers,
    maxMembers,
    image,
  } = competition;

  const deadlineStr = deadline
    ? new Date(deadline).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "-";

  const teamLabel =
    teamType === "team"
      ? `${minMembers}–${maxMembers} orang`
      : "Individual";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition flex flex-col">
      {/* Image */}
      {image && (
        <img
          src={image}
          alt={title}
          className="w-full h-40 object-cover"
        />
      )}

      <div className="p-5 flex flex-col flex-1 gap-3">
        {/* Category badge */}
        <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
          {category}
        </span>

        {/* Title */}
        <h3 className="text-sm font-bold text-gray-800 leading-snug">
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs text-gray-500 line-clamp-2">{description}</p>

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

        {/* Info row */}
        <div className="flex flex-wrap gap-3 text-xs text-gray-400 mt-auto pt-2 border-t border-gray-100">
          <span className="flex items-center gap-1">
            <Calendar size={12} />
            Deadline: {deadlineStr}
          </span>
          <span className="flex items-center gap-1">
            <Users size={12} />
            {teamLabel}
          </span>
        </div>

        {/* Prize & Fee */}
        <div className="flex items-center justify-between text-xs">
          <span className="text-green-600 font-semibold">{prizePool}</span>
          <span className="text-gray-400">{registrationFee}</span>
        </div>

        {/* CTA */}
        <button
          onClick={onDetail}
          className="mt-1 w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl py-2 transition"
        >
          Lihat Detail
        </button>
      </div>
    </div>
  );
}