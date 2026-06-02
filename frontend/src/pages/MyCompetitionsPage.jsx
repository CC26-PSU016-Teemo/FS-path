import {
  useEffect,
  useState,
} from "react";

import Navbar from "../components/Navbar";

import MyCompetitionsHeader from "../components/My Competitions/MyCompetitionsHeader";

import MyCompetitionsGrid from "../components/My Competitions/MyCompetitionsGrid";

function MyCompetitionsPage() {

  // =========================
  // States
  // =========================

  const [
    competitions,
    setCompetitions,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  // =========================
  // Fetch Competitions
  // =========================

  useEffect(() => {

    const fetchCompetitions =
      async () => {

        try {

          const token =
            localStorage.getItem(
              "token"
            );

          const response =
            await fetch(
              "http://localhost:5000/api/competitions/my",
              {

                headers: {

                  Authorization:
                    `Bearer ${token}`,

                },

              }
            );

          const result =
            await response.json();

          if (!response.ok) {

            throw new Error(
              result.message ||
              "Failed fetch competitions"
            );

          }

          setCompetitions(
            result.competitions || []
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchCompetitions();

  }, []);

  // =========================
  // Delete Competition
  // =========================

  const handleDeleteCompetition =
    async (competitionId) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `http://localhost:5000/api/competitions/${competitionId}`,
            {

              method: "DELETE",

              headers: {

                Authorization:
                  `Bearer ${token}`,

              },

            }
          );

        const result =
          await response.json();

        if (!response.ok) {

          throw new Error(
            result.message ||
            "Failed delete competition"
          );

        }

        // =========================
        // Remove Local State
        // =========================

        setCompetitions(
          (prev) =>
            prev.filter(
              (competition) =>
                competition._id !==
                competitionId
            )
        );

        alert(
          "Kompetisi berhasil dihapus"
        );

      } catch (error) {

        console.log(error);

        alert(error.message);

      }

    };

  return (

    <>

      <Navbar />

      <main className="min-h-screen bg-slate-50 py-8">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">

          {/* ========================= */}
          {/* Header */}
          {/* ========================= */}

          <MyCompetitionsHeader
            totalCompetitions={
              competitions.length
            }
          />

          {/* ========================= */}
          {/* Grid */}
          {/* ========================= */}

          <MyCompetitionsGrid
            competitions={competitions}
            loading={loading}
            onDelete={handleDeleteCompetition}
          />
        </div>

      </main>

    </>

  );

}

export default MyCompetitionsPage;