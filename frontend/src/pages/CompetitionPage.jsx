import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import HeroSection from "../components/Competitions/HeroSection";
import SectionHeader from "../components/Competitions/SectionHeader";
import CategoryFilter from "../components/Competitions/CategoryFilter";
import CompetitionCard from "../components/Competitions/CompetitionCard";
import Navbar from "../components/Navbar";

function CompetitionPage() {

  const navigate =
    useNavigate();

  // =========================
  // State
  // =========================

  const [
    competitions,
    setCompetitions,
  ] = useState([]);

  const [
    recommendations,
    setRecommendations,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    activeCategory,
    setActiveCategory,
  ] = useState("Semua");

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
          // Fetch AI Recommendations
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
            recommendationData
              ?.recommendations
              ?.recommendations || []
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
  // Filter Competition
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

  return (

    <>
      <Navbar />

      <div className="min-h-screen font-sans bg-slate-50">

        {/* Hero */}

        <HeroSection
          searchValue={search}
          onSearchChange={setSearch}
        />

        {/* Main */}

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

                <div className="
                  grid grid-cols-1
                  sm:grid-cols-2
                  lg:grid-cols-3
                  gap-6
                ">

                  {
                    recommendations.map(
                      (
                        competition,
                        index
                      ) => (

                        <div
                          key={index}
                          className="
                            bg-white
                            border border-indigo-100
                            rounded-3xl
                            p-6
                            shadow-sm
                            hover:shadow-lg
                            transition
                          "
                        >

                          <div className="flex items-center justify-between mb-4">

                            <span className="
                              text-xs font-semibold
                              bg-indigo-100
                              text-indigo-700
                              px-3 py-1
                              rounded-full
                            ">

                              AI Match

                            </span>

                            <span className="
                              text-sm font-bold
                              text-indigo-600
                            ">

                              {
                                (
                                  competition.score * 100
                                ).toFixed(1)
                              }%

                            </span>

                          </div>

                          <h3 className="
                            text-lg font-bold
                            text-slate-800
                            leading-snug
                            mb-3
                          ">

                            {
                              competition.Judul
                            }

                          </h3>

                          <div className="space-y-2 mb-5">

                            <p className="text-sm text-slate-500">

                              🏢 {
                                competition.Penyelenggara
                              }

                            </p>

                            <p className="text-sm text-slate-500">

                              🎓 {
                                competition.Jenjang
                              }

                            </p>

                            <p className="text-sm text-slate-500">

                              💰 Rp {
                                competition.Biaya_Rata_Rata?.toLocaleString()
                              }

                            </p>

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
            onSelect={setActiveCategory}
          />

          {
            loading ? (

              <div className="
                text-center py-20
                text-slate-400
              ">

                Loading competitions...

              </div>

            ) : filtered.length > 0 ? (

              <div className="
                grid grid-cols-1
                sm:grid-cols-2
                lg:grid-cols-3
                gap-6
              ">

                {
                  filtered.map(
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

            ) : (

              <div className="
                text-center py-20
                text-slate-400
                text-base
              ">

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