import {
  Users,
  HandCoins,
  Monitor,
} from "lucide-react";

import {
  Link,
  useParams,
} from "react-router-dom";

import { formatCurrency } from "../../utils/formatCurrency";

export default function HeroSection({

  image,

  category,

  title,

  description,

  registrationFee,

  currency,

  teamType,

  minMembers,

  maxMembers,

  competitionMode,

}) {

  const { id } = useParams();

  // =========================
  // Team Label
  // =========================

  const teamLabel =
    teamType === "team"
      ? `Tim ${minMembers}–${maxMembers} orang`
      : "Individual";

  // =========================
  // Competition Mode
  // =========================

  const modeLabel = competitionMode === "online" ? "Online"
        : competitionMode === "offline" ? "Offline" : "Online & Offline";

  // =========================
  // Registration Fee 
  // =========================

  const formattedRegistrationFee =
    registrationFee > 0
      ? formatCurrency(
        registrationFee,
        currency
      )
      : "Gratis";

  // =========================

  return (

    <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

      {/* ========================= */}
      {/* Left Image */}
      {/* ========================= */}

      <div className="bg-[#EEF2FF] rounded-3xl overflow-hidden flex justify-center items-center h-64 md:h-96">

        <img
          src={
            image ||
            "https://placehold.co/1200x800?text=Teemo"
          }
          alt={title}
          onError={(e) => {

            e.target.src =
              "https://placehold.co/1200x800?text=Teemo";

          }}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />

      </div>

      {/* ========================= */}
      {/* Right Content */}
      {/* ========================= */}

      <div>

        {/* Category */}

        <p className="text-indigo-500 font-semibold uppercase tracking-wide mb-4">

          {category}

        </p>

        {/* Title */}

        <h1 className="text-4xl md:text-5xl font-bold text-indigo-950 leading-tight mb-6">

          {title}

        </h1>

        {/* Description */}

        <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-10">

          {description}

        </p>

        {/* ========================= */}
        {/* Stats */}
        {/* ========================= */}

        <div className="flex flex-wrap justify-between gap-6 border-b border-slate-200 pb-8 mb-8">

          {/* Registration Fee */}

          <div className="flex flex-col items-center text-center min-w-[100px]">

            <HandCoins
              className="text-indigo-500 mb-2"
              size={22}
            />

            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">

              Biaya

            </p>

            <p className="text-slate-700 font-semibold">

              {formattedRegistrationFee}

            </p>

          </div>

          {/* Team Type */}

          <div className="flex flex-col items-center text-center min-w-[100px]">

            <Users
              className="text-indigo-500 mb-2"
              size={22}
            />

            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">

              Tipe

            </p>

            <p className="text-slate-700 font-semibold">

              {teamLabel}

            </p>

          </div>

          {/* Competition Mode */}

          <div className="flex flex-col items-center text-center min-w-[100px]">

            <Monitor
              className="text-indigo-500 mb-2"
              size={22}
            />

            <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">

              Mode

            </p>

            <p className="text-slate-700 font-semibold">

              {modeLabel}

            </p>

          </div>

        </div>

        {/* ========================= */}
        {/* Actions */}
        {/* ========================= */}

        <div className="flex flex-wrap gap-4 max-lg:justify-center max-sm:justify-around">

          <Link
            to={`/team/${id}`}
            className="bg-indigo-500 hover:bg-indigo-600 transition text-white font-semibold px-8 py-4 rounded-2xl"
          >

            ✓ Ikuti Kompetisi

          </Link>

          <button className="border border-indigo-500 text-indigo-500 hover:bg-indigo-50 transition font-semibold px-8 py-4 rounded-2xl">

            📌 Simpan

          </button>

        </div>

      </div>

    </section>

  );

}