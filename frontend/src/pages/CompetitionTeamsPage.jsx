import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import Navbar
  from "../components/Navbar";

import TeamApplicantList
  from "../components/My Competitions/TeamApplicantList";

function CompetitionTeamsPage() {

  const { id } =
    useParams();

  const [teams, setTeams] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // =========================
  // Fetch Teams
  // =========================

  useEffect(() => {

    const fetchTeams =
      async () => {

        try {

          const token =
            localStorage.getItem(
              "token"
            );

          const response =
            await fetch(
              `http://localhost:5000/api/team/competitions/${id}/teams`,
              {
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                },
              }
            );

          const data =
            await response.json();

          if (response.ok) {

            setTeams(
              data.teams || []
            );

          }

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchTeams();

  }, [id]);

  // =========================
  // Remove Team
  // =========================

  const handleRemoveTeam =
    async (teamId) => {

      const confirmDelete =
        window.confirm(
          "Remove this team from competition?"
        );

      if (!confirmDelete)
        return;

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `http://localhost:5000/api/team/competitions/${id}/team/${teamId}`,
            {
              method: "DELETE",

              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );

        if (!response.ok)
          return;

        // update UI
        setTeams((prev) =>
          prev.filter(
            (team) =>
              team._id !== teamId
          )
        );

      } catch (error) {

        console.log(error);

      }

    };

  // =========================

  if (loading) {

    return (

      <div className="h-screen flex items-center justify-center">

        Loading...

      </div>

    );

  }

  return (

    <div className="min-h-screen bg-gray-50">

      <Navbar />

      <div className="max-w-5xl mx-auto px-4 py-8">

        {/* Header */}
        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900">

            Competition Teams

          </h1>

          <p className="text-gray-500 mt-2">

            Manage teams registered
            for this competition.

          </p>

        </div>

        {/* Total */}
        <div className="mb-6">

          <div className="inline-flex items-center px-4 py-2 rounded-xl bg-white border border-gray-200 text-sm text-gray-700">

            Total Teams:
            {" "}
            <span className="ml-2 font-semibold">

              {teams.length}

            </span>

          </div>

        </div>

        {/* Team List */}
        <TeamApplicantList
          teams={teams}
          onRemove={handleRemoveTeam}
        />

      </div>

    </div>

  );

}

export default CompetitionTeamsPage;