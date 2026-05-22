import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import HeroSection from "../components/Competitions/HeroSection";
import SectionHeader from "../components/Competitions/SectionHeader";
import CategoryFilter from "../components/Competitions/CategoryFilter";
import CompetitionCard from "../components/Competitions/CompetitionCard";
import Navbar from "../components/Navbar";

function CompetitionPage() {

  const navigate = useNavigate();

  const [competitions, setCompetitions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [activeCategory, setActiveCategory] = useState("Semua");

  useEffect(() => {

    const fetchCompetitions =
      async () => {

        try {

          const res = await fetch(
            "http://localhost:5000/api/competitions"
          );

          const data =
            await res.json();

          setCompetitions(
            data.competitions || []
          );

        } catch (error) {

          console.log(error);

          setCompetitions([]);

        } finally {

          setLoading(false);
        }
      };

    fetchCompetitions();

  }, []);

  // Dynamic categories
  const categories = [

    "Semua",

    ...new Set(

      (competitions || []).flatMap(
        (competition) =>
          competition.category || []
      )

    ),
  ];

  // Filter competition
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

      <div className="min-h-screen font-sans">

        <HeroSection
          searchValue={search}
          onSearchChange={setSearch}
          // onCreateTeam={() =>
          //   alert("Buat Tim diklik!")
          // }
        />

        <main className="max-w-7xl mx-auto px-6 py-10">

          <SectionHeader
            count={filtered.length}
            title="Kompetisi Pilihan"
          />

          <CategoryFilter
            categories={categories}
            active={activeCategory}
            onSelect={setActiveCategory}
          />

          {loading ? (

            <div className="text-center py-20 text-slate-400">
              Loading competitions...
            </div>

          ) : filtered.length > 0 ? (

            <div className="
              grid grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-6
            ">

              {filtered.map(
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
              )}

            </div>

          ) : (

            <div className="
              text-center py-20
              text-slate-400 text-base
            ">
              Tidak ada kompetisi yang sesuai filter.
            </div>

          )}

        </main>
      </div>
    </>
  );
}

export default CompetitionPage;