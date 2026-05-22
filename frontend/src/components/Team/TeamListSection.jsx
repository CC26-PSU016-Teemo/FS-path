import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import TeamCard from "./TeamCard";

export default function TeamListSection() {

  const { id } =
    useParams();

  const [teams, setTeams] =
    useState([]);

  useEffect(() => {

    const fetchTeams =
      async () => {

        try {

          const response =
            await fetch(
              `http://localhost:5000/api/team/competition/${id}`
            );

          const data =
            await response.json();

          setTeams(
            data.teams || []
          );

        } catch (error) {

          console.log(error);

        }

      };

    fetchTeams();

  }, [id]);

  return (

    <div className="space-y-6">

      {/* Title */}
      <h2 className="text-center text-xl font-semibold">

        🔍 Tim yang Tersedia

      </h2>

      {/* Empty State */}
      {teams.length === 0 && (

        <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-10 text-center">

          <h3 className="text-lg font-semibold text-gray-700">

            Belum Ada Tim

          </h3>

          <p className="text-sm text-gray-500 mt-2">

            Jadilah tim pertama yang mendaftar di kompetisi ini 🚀

          </p>

        </div>

      )}

      {/* Grid */}
      {teams.length > 0 && (

        <div className="grid md:grid-cols-3 gap-6">

          {teams.map((team) => (

            <TeamCard
              key={team._id}
              team={team}
            />

          ))}

        </div>

      )}

    </div>

  );

}