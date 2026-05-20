function TimelineItem({
  label,
  date,
}) {

  const formattedDate =
    date
      ? new Date(date)
          .toLocaleDateString(
            "id-ID",
            {
              day: "numeric",
              month: "long",
              year: "numeric",
            }
          )
      : "-";

  return (

    <div className="
      border border-slate-200
      rounded-xl p-4
      bg-white
    ">

      <p className="
        text-sm text-slate-500 mb-1
      ">
        {label}
      </p>

      <h3 className="
        font-bold text-slate-800
      ">
        {formattedDate}
      </h3>

    </div>
  );
}

function TimelineSection({
  deadline,
  startDate,
  endDate,
  announcementDate,
}) {

  return (

    <section className="space-y-4">

      <h2 className="
        text-xl font-bold text-slate-900
      ">
        Timeline Kompetisi
      </h2>

      <div className="
        grid grid-cols-1
        sm:grid-cols-2
        gap-4
      ">

        <TimelineItem
          label="Deadline Registrasi"
          date={deadline}
        />

        <TimelineItem
          label="Mulai Kompetisi"
          date={startDate}
        />

        <TimelineItem
          label="Berakhir Kompetisi"
          date={endDate}
        />

        <TimelineItem
          label="Pengumuman"
          date={announcementDate}
        />

      </div>

    </section>
  );
}

export default TimelineSection;