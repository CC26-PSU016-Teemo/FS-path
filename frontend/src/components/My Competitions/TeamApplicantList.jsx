import TeamApplicantCard
  from "./TeamApplicantCard";

function TeamApplicantList({

  teams = [],

  onRemove,

}) {

  // kosong
  if (teams.length === 0) {

    return (

      <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-gray-500">

        Belum ada tim yang mendaftar.

      </div>

    );

  }

  return (

    <div className="grid gap-4">

      {teams.map((team) => (

        <TeamApplicantCard
          key={team._id}
          team={team}
          onRemove={onRemove}
        />

      ))}

    </div>

  );

}

export default TeamApplicantList;