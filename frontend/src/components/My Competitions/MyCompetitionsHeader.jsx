import {
  Plus,
  Trophy,
} from "lucide-react";

import { Link } from "react-router-dom";

function MyCompetitionsHeader({

  totalCompetitions = 0,

}) {

  return (

    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">

      {/* ========================= */}
      {/* Background Glow */}
      {/* ========================= */}

      <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 blur-3xl rounded-full" />

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-300/10 blur-3xl rounded-full" />

      {/* ========================= */}
      {/* Content */}
      {/* ========================= */}

      <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

        {/* Left */}

        <div className="max-w-2xl">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-sm text-white/90 mb-5">

            <Trophy size={16} />

            Creator Dashboard

          </div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight">

            Lomba Saya

          </h1>

          <p className="mt-4 text-white/80 text-base md:text-lg leading-relaxed">

            Kelola seluruh kompetisi yang telah kamu buat, pantau team yang mendaftar, dan atur detail kompetisi dengan mudah.

          </p>

          {/* Stats */}

          <div className="flex flex-wrap gap-4 mt-8">

            <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 backdrop-blur-md min-w-[180px]">

              <p className="text-white/70 text-sm">

                Total Kompetisi

              </p>

              <h2 className="text-3xl font-bold mt-1">

                {
                  totalCompetitions
                }

              </h2>

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="flex flex-col sm:flex-row gap-4">

          <Link
            to="/create-competition"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white text-indigo-700 hover:bg-slate-100 transition font-semibold shadow-lg"
          >

            <Plus size={20} />

            Buat Kompetisi

          </Link>

        </div>

      </div>

    </div>

  );

}

export default MyCompetitionsHeader;