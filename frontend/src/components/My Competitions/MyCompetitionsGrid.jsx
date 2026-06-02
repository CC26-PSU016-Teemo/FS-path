import MyCompetitionCard from "./MyCompetitionCard";

function MyCompetitionsGrid({

  competitions = [],

  loading = false,

  onDelete,

}) {

  // =========================
  // Loading State
  // =========================

  if (loading) {

    return (

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        {
          Array.from({
            length: 6,
          }).map((_, index) => (

            <div
              key={index}
              className="h-[360px] rounded-3xl bg-white border border-slate-200 animate-pulse"
            />

          ))
        }

      </div>

    );

  }

  // =========================
  // Empty State
  // =========================

  if (
    competitions.length === 0
  ) {

    return (

      <div className="bg-white border border-slate-200 rounded-3xl p-14 text-center shadow-sm">

        <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-6">

          <span className="text-4xl">

            🏆

          </span>

        </div>

        <h2 className="text-2xl font-bold text-slate-900">

          Belum Ada Kompetisi

        </h2>

        <p className="text-slate-500 mt-3 max-w-md mx-auto leading-relaxed">

          Kamu belum membuat kompetisi apa pun. Mulai buat kompetisi pertamamu dan bangun komunitas terbaik di Teemo.

        </p>

      </div>

    );

  }

  // =========================
  // Grid
  // =========================

  return (

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

      {
        competitions.map(
          (competition) => (
            <MyCompetitionCard
              key={competition._id}
              competition={competition}
              onDelete={onDelete}
            />
          )
        )
      }

    </div>

  );

}

export default MyCompetitionsGrid;