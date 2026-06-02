import {
  Calendar,
  Users,
  Trophy,
  GraduationCap,
} from "lucide-react";

import { formatCurrency } from "../../utils/formatCurrency";

function CompetitionCard({
  competition = {},
  onDetail,
}) {

  const {
    title,
    category,
    description,

    deadline,

    registrationFee,
    prizePool,

    currency,

    teamType,
    minMembers,
    maxMembers,

    academicLevel,

    competitionMode,

    image,

  } = competition;

  // =========================
  // Format Deadline
  // =========================

  const deadlineStr =
    deadline
      ? new Date(deadline)
        .toLocaleDateString(
          "id-ID",
          {
            day: "numeric",
            month: "long",
            year: "numeric",
          }
        )
      : "-";

  // =========================
  // Team Label
  // =========================

  const teamLabel =
    teamType === "team"
      ? `Tim ${minMembers}–${maxMembers} orang`
      : "Individual";

  // =========================
  // Prize & Fee
  // =========================

  const formattedPrizePool =
    prizePool
      ? formatCurrency(
        prizePool,
        currency
      )
      : "Coming Soon";

  const formattedRegistrationFee =
    registrationFee > 0
      ? formatCurrency(
        registrationFee,
        currency
      )
      : "Gratis";

  // =========================

  return (

    <div
      onClick={onDetail}
      className="bg-white border border-gray-200 rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >

      {/* ========================= */}
      {/* Banner */}
      {/* ========================= */}

      <div className="w-full h-48 bg-gray-100 overflow-hidden">

        <img
          src={
            image ||
            "https://placehold.co/600x400?text=Teemo"
          }
          alt={title}
          onError={(e) => {

            e.target.src =
              "https://placehold.co/600x400?text=Teemo";

          }}
          className="w-full h-full object-cover hover:scale-105 transition duration-300"
        />

      </div>

      {/* ========================= */}
      {/* Content */}
      {/* ========================= */}

      <div className="p-5 flex flex-col flex-1">

        {/* ========================= */}
        {/* Category + Mode */}
        {/* ========================= */}

        <div className="flex items-center justify-between gap-2 mb-4">

          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">

            {category || "Kompetisi"}

          </p>

          {
            competitionMode && (

              <span className="text-[10px] px-2 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold capitalize">

                {competitionMode}

              </span>

            )
          }

        </div>

        {/* ========================= */}
        {/* Title */}
        {/* ========================= */}

        <h3 className="text-xl font-bold text-gray-800 leading-tight line-clamp-2 min-h-[32px] mb-3">

          {title}

        </h3>

        {/* ========================= */}
        {/* Description */}
        {/* ========================= */}

        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 min-h-[44px] mb-4">

          {description}

        </p>

        {/* ========================= */}
        {/* Divider */}
        {/* ========================= */}

        <div className="border-t border-gray-100 mb-4" />

        {/* ========================= */}
        {/* Meta Info */}
        {/* ========================= */}

        <div className="flex flex-col gap-3 text-sm text-gray-600 min-h-[130px]">

          {/* Deadline */}

          <div className="flex items-center gap-2">

            <Calendar size={16} />

            <span>

              Deadline:
              {" "}
              {deadlineStr}

            </span>

          </div>

          {/* Team */}

          <div className="flex items-center gap-2">

            <Users size={16} />

            <span>

              {teamLabel}

            </span>

          </div>

          {/* Academic Level */}

          {
            academicLevel && (

              <div className="flex items-center gap-2">

                <GraduationCap size={16} />

                <span>

                  {academicLevel}

                </span>

              </div>

            )
          }

          {/* Prize */}

          <div className="flex items-center gap-2">

            <Trophy size={16} />

            <span className="font-bold text-green-600">

              {formattedPrizePool}

            </span>

            <span className="ml-auto text-gray-500">

              {formattedRegistrationFee}

            </span>

          </div>

        </div>

        {/* ========================= */}
        {/* Button */}
        {/* ========================= */}

        <button
          onClick={(e) => {

            e.stopPropagation();

            onDetail?.();

          }}
          className="mt-auto w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
        >

          Lihat Detail

        </button>

      </div>

    </div>

  );

}

export default CompetitionCard;