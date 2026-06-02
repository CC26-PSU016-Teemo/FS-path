import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import HeroSection from "../components/Competitions/HeroSection";

import SectionHeader from "../components/Competitions/SectionHeader";

import CategoryFilter from "../components/Competitions/CategoryFilter";

import CompetitionCard from "../components/Competitions/CompetitionCard";

function CompetitionPage() {

  const navigate = useNavigate();

  // =========================
  // State
  // =========================

  const [competitions, setCompetitions] =
    useState([]);

  const [recommendations, setRecommendations] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [activeCategory, setActiveCategory] =
    useState("Semua");

  // =========================
  // Pagination
  // =========================

  const [currentPage, setCurrentPage] =
    useState(1);

  const competitionsPerPage = 6;

  // =========================
  // Fetch Data
  // =========================

  useEffect(() => {

    const fetchData =
      async () => {

        try {

          // =========================
          // Fetch Competitions
          // =========================

          const competitionsResponse =
            await fetch(
              "http://localhost:5000/api/competitions"
            );

          const competitionsData =
            await competitionsResponse.json();

          setCompetitions(
            competitionsData.competitions || []
          );

          // =========================
          // Fetch Recommendations
          // =========================

          const recommendationResponse =
            await fetch(
              "http://localhost:5000/api/competitions/recommendation",
              {
                headers: {
                  Authorization:
                    `Bearer ${localStorage.getItem("token")}`,
                },
              }
            );

          const recommendationData =
            await recommendationResponse.json();

          setRecommendations(
            recommendationData?.recommendations || []
          );

        } catch (error) {

          console.log(error);

          setCompetitions([]);

          setRecommendations([]);

        } finally {

          setLoading(false);

        }

      };

    fetchData();

  }, []);

  // =========================
  // Dynamic Categories
  // =========================

  const categories = [

    "Semua",

    ...new Set(
      (competitions || []).flatMap(
        (competition) =>
          competition.category || []
      )
    ),

  ];

  // =========================
  // Filter Competitions
  // =========================

  const filtered =
    (competitions || []).filter(
      (competition) => {

        const matchCategory =
          activeCategory === "Semua" ||

          competition.category?.includes(
            activeCategory
          );

        const matchSearch =

          !search ||

          competition.title
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||

          competition.category
            ?.toString()
            ?.toLowerCase()
            .includes(
              search.toLowerCase()
            );

        return (
          matchCategory &&
          matchSearch
        );

      }
    );

  // =========================
  // Pagination Logic
  // =========================

  const totalPages =
    Math.ceil(
      filtered.length /
      competitionsPerPage
    );

  const startIndex =
    (currentPage - 1) *
    competitionsPerPage;

  const paginatedCompetitions =
    filtered.slice(
      startIndex,
      startIndex +
      competitionsPerPage
    );

  // =========================
  // Render
  // =========================

  return (

    <>

      <Navbar />

      <div className="min-h-screen font-sans bg-slate-50">

        {/* ========================= */}
        {/* Hero */}
        {/* ========================= */}

        <HeroSection
          searchValue={search}
          onSearchChange={(value) => {
            setSearch(value);
            setCurrentPage(1);
          }} />

        {/* ========================= */}
        {/* Main */}
        {/* ========================= */}

        <main className="max-w-7xl mx-auto px-6 py-10">

          {/* ========================= */}
{/* AI Recommendation */}
{/* ========================= */}

{
  recommendations.length > 0 && (

    <section className="mb-16">

      <div className="mb-8">

        <h2 className="text-3xl font-bold text-slate-900">

          Recommended For You ✨

        </h2>

        <p className="text-slate-500 mt-2">

          Kompetisi rekomendasi AI berdasarkan preferensi akunmu.

        </p>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {
          recommendations.map(
            (competition) => (

              <div
                key={competition._id}
                className="bg-white border border-indigo-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition"
              >

                <img
                  src={competition.image}
                  alt={competition.title}
                  className="w-full h-48 object-cover"
                />

                <div className="p-6">

                  <div className="flex items-center justify-between mb-4">

                    <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">

                      AI Match

                    </span>

                    <span className="text-sm font-bold text-indigo-600">

                      {
                        (
                          competition.score * 100
                        ).toFixed(1)
                      }%

                    </span>

                  </div>

                  <h3 className="text-lg font-bold text-slate-800 leading-snug mb-3">

                    {competition.title}

                  </h3>

                  <div className="space-y-2 mb-5">

                    <p className="text-sm text-slate-500">

                      🏷️ {competition.category}

                    </p>

                    <p className="text-sm text-slate-500">

                      🏢 {competition.organizerName}

                    </p>

                    <p className="text-sm text-slate-500">

                      🎓 {competition.academicLevel}

                    </p>

                    <p className="text-sm text-slate-500">

                      💰 Rp{" "}

                      {
                        competition.registrationFee
                          ?.toLocaleString()
                      }

                    </p>

                  </div>

                  <button
                    onClick={() =>
                      navigate(
                        `/competitions/${competition._id}`
                      )
                    }
                    className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-2xl transition"
                  >

                    Lihat Detail

                  </button>

                </div>

              </div>

            )
          )
        }

      </div>

    </section>

  )
}
          {/* ========================= */}
          {/* Competition List */}
          {/* ========================= */}

          <SectionHeader
            count={filtered.length}
            title="Kompetisi Pilihan"
          />

          <CategoryFilter
            categories={categories}
            active={activeCategory}
            onSelect={(category) => {
              setActiveCategory(category);
              setCurrentPage(1);
            }}
          />

          {/* ========================= */}
          {/* Loading */}
          {/* ========================= */}

          {
            loading ? (

              <div className="text-center py-20 text-slate-400">

                Loading competitions...

              </div>

            ) : filtered.length > 0 ? (

              <>

                {/* ========================= */}
                {/* Competition Grid */}
                {/* ========================= */}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

                  {
                    paginatedCompetitions.map(
                      (competition) => (

                        <CompetitionCard
                          key={competition._id}
                          competition={competition}
                          onDetail={() =>
                            navigate(
                              `/competitions/${competition._id}`
                            )
                          }
                        />

                      )
                    )
                  }

                </div>

                {/* ========================= */}
                {/* Pagination */}
                {/* ========================= */}

                {
                  totalPages > 1 && (

                    <div className="flex flex-wrap justify-center items-center gap-3 mt-12">

                      {/* Prev */}

                      <button
                        onClick={() =>
                          setCurrentPage(
                            (prev) =>
                              Math.max(
                                prev - 1,
                                1
                              )
                          )
                        }
                        disabled={currentPage === 1}
                        className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-white"
                      >

                        Prev

                      </button>

                      {/* Pages */}

                      {
                        Array.from({
                          length: totalPages,
                        }).map((_, index) => {

                          const page =
                            index + 1;

                          return (

                            <button
                              key={page}
                              onClick={() =>
                                setCurrentPage(page)
                              }
                              className={`px-4 py-2 rounded-xl transition ${currentPage === page
                                ? "bg-indigo-500 text-white"
                                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                                }`}
                            >

                              {page}

                            </button>

                          );

                        })
                      }

                      {/* Next */}

                      <button
                        onClick={() =>
                          setCurrentPage(
                            (prev) =>
                              Math.min(
                                prev + 1,
                                totalPages
                              )
                          )
                        }
                        disabled={
                          currentPage === totalPages
                        }
                        className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 disabled:opacity-50 disabled:hover:bg-white"
                      >

                        Next

                      </button>

                    </div>

                  )
                }

              </>

            ) : (

              <div className="text-center py-20 text-slate-400 text-base">

                Tidak ada kompetisi yang sesuai filter.

              </div>

            )
          }

        </main>

      </div>

    </>

  );

}

export default CompetitionPage;