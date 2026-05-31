import { useEffect, useState } from "react";

import MyTeamCard from "./MyTeamCard";

import {
  Users,
  ArrowRight,
} from "lucide-react";

import {
  Link,
} from "react-router-dom";

function MyTeamSection() {

  const [teams, setTeams] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // =========================
  // Fetch My Teams
  // =========================

  useEffect(() => {

    const fetchTeams =
      async () => {

        try {

          const response =
            await fetch(
              "http://localhost:5000/api/team/me",
              {
                headers: {
                  Authorization:
                    `Bearer ${localStorage.getItem("token")}`,
                },
              }
            );

          const data =
            await response.json();

          setTeams(
            data.teams || []
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchTeams();

  }, []);

  return (

    <section className="max-w-7xl mx-auto px-6 py-10">

      {/* Header */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

        <div>

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center">

              <Users
                size={24}
                className="text-indigo-600"
              />

            </div>

            <div>

              <h2 className="text-3xl font-bold text-slate-900">

                Team Saya

              </h2>

              <p className="text-slate-500 mt-1">

                Kelola workspace, anggota, dan progress kompetisi team kamu

              </p>

            </div>

          </div>

        </div>

        <Link
          to="/my-team"
          className="flex items-center gap-2 text-indigo-600 font-medium hover:gap-3 transition"
        >

          Lihat Semua

          <ArrowRight size={18} />

        </Link>

      </div>

      {/* Loading */}

      {
        loading && (

          <div className="bg-white border border-gray-200 rounded-3xl p-10 text-center shadow-sm">

            <div className="w-14 h-14 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-5"></div>

            <h3 className="text-lg font-semibold text-slate-800">

              Memuat Team...

            </h3>

            <p className="text-slate-500 text-sm mt-2">

              Sedang mengambil data workspace team kamu

            </p>

          </div>

        )
      }

      {/* Empty State */}

      {
        !loading &&
        teams.length === 0 && (

          <div className="bg-white border border-dashed border-gray-300 rounded-3xl p-14 text-center shadow-sm">

            <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-6">

              <Users
                size={34}
                className="text-indigo-600"
              />

            </div>

            <h3 className="text-2xl font-bold text-slate-800">

              Belum Memiliki Team

            </h3>

            <p className="text-slate-500 mt-3 max-w-md mx-auto leading-relaxed">

              Mulai bangun kolaborasi dengan membuat atau bergabung ke team kompetisi sesuai minatmu.

            </p>

            <Link
              to="/feed"
              className="inline-flex items-center gap-2 mt-7 bg-indigo-600 text-white px-6 py-3 rounded-2xl hover:bg-indigo-700 transition"
            >

              Cari Team

              <ArrowRight size={18} />

            </Link>

          </div>

        )
      }

      {/* Team Grid */}

      {
        !loading &&
        teams.length > 0 && (

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            {
              teams.map((team) => (

                <MyTeamCard
                  key={team._id}
                  team={team}
                />

              ))
            }

          </div>

        )
      }

    </section>

  );

}

export default MyTeamSection;