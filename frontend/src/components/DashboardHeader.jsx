import { useAuth } from "../context/UseAuth";

import {
  Sparkles,
  Trophy,
  Users,
  Plus,
} from "lucide-react";

import { Link } from "react-router-dom";

function DashboardHeader() {

  const { user } =
    useAuth();

  const preferences =
    user?.preferences || [];

  return (

    <div className="bg-gradient-to-r from-blue-900 to-indigo-500 text-white relative overflow-hidden">

      {/* Background Glow */}

      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/20 blur-3xl rounded-full" />

      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-400/10 blur-3xl rounded-full" />

      {/* Content */}

      <div className="relative max-w-7xl mx-auto px-6 py-16">

        {/* Top Content */}

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

          {/* Left */}

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-sm mb-5 backdrop-blur-md">

              <Sparkles size={16} />

              Personalized Dashboard

            </div>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">

              Selamat datang kembali,
              <br />

              <span className="text-cyan-300">

                {user?.fullName}

              </span>

              👋

            </h1>

            <p className="mt-5 text-white/80 text-lg leading-relaxed">

              Temukan kompetisi terbaik, bangun kolaborasi tim,
              dan tingkatkan pengalaman kompetitifmu bersama Teemo.

            </p>

            {/* Preferences */}

            <div className="flex flex-wrap gap-3 mt-6">

              {
                preferences.length > 0 ? (

                  preferences.slice(0, 5).map((item) => (

                    <div
                      key={item}
                      className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm backdrop-blur-md"
                    >

                      {item}

                    </div>

                  ))

                ) : (

                  <div className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm">

                    Belum ada preferensi dipilih

                  </div>

                )
              }

            </div>

          </div>

          {/* Right Stats */}

<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-xl">

  {/* Kompetisi */}

  <Link
    to="/competitions"
    className="group bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-md hover:bg-white/20 hover:-translate-y-1 transition duration-300"
  >

    <div className="flex items-center justify-between">

      <div className="w-14 h-14 rounded-2xl bg-yellow-400/20 flex items-center justify-center">

        <Trophy
          size={28}
          className="text-yellow-300"
        />

      </div>

      <div className="text-right">

        <p className="text-white/60 text-sm">

          Kompetisi Aktif

        </p>

        <h2 className="text-4xl font-bold mt-1">

          3

        </h2>

      </div>

    </div>

    <div className="mt-6">

      <p className="text-sm text-white/70 leading-relaxed">

        Lanjutkan kompetisi dan lihat event terbaru sesuai preferensimu.

      </p>

      <div className="mt-4 flex items-center gap-2 text-yellow-200 text-sm font-medium group-hover:translate-x-1 transition">

        Explore Competitions

        <Plus size={16} />

      </div>

    </div>

  </Link>

  {/* Team */}

  <Link
    to="/my-team"
    className="group bg-white/10 border border-white/10 rounded-3xl p-5 backdrop-blur-md hover:bg-white/20 hover:-translate-y-1 transition duration-300"
  >

    <div className="flex items-center justify-between">

      <div className="w-14 h-14 rounded-2xl bg-cyan-400/20 flex items-center justify-center">

        <Users
          size={28}
          className="text-cyan-300"
        />

      </div>

      <div className="text-right">

        <p className="text-white/60 text-sm">

          Team Saya

        </p>

        <h2 className="text-4xl font-bold mt-1">

          2

        </h2>

      </div>

    </div>

    <div className="mt-6">

      <p className="text-sm text-white/70 leading-relaxed">

        Masuk ke workspace team dan lanjutkan kolaborasi bersama anggota.

      </p>

      <div className="mt-4 flex items-center gap-2 text-cyan-200 text-sm font-medium group-hover:translate-x-1 transition">

        Open Team Workspace

        <Users size={16} />

      </div>

    </div>

  </Link>

  {/* Explore CTA */}

  <Link
    to="/my-competitions"
    className="sm:col-span-2 bg-white rounded-3xl px-6 py-5 flex items-center justify-between hover:scale-[1.01] transition duration-300 shadow-lg"
  >

    <div>
{/* 
      <p className="text-sm text-slate-500">

        Temukan challenge dan event terbaru

      </p> */}

      <h3 className="text-2xl font-bold text-slate-900 mt-1">

        Lihat Kompetisi Saya

      </h3>

    </div>

    <div className="w-14 h-14 rounded-2xl bg-indigo-100 flex items-center justify-center">

      <Plus
        size={24}
        className="text-indigo-600"
      />

    </div>

  </Link>

</div>

        </div>

      </div>

    </div>

  );

}

export default DashboardHeader;