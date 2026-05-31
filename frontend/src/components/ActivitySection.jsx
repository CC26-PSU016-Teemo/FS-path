import ActivityItem from "./ActivityItem";

function ActivitySection() {

  const activities = [

    {
      title:
        "3 kompetisi baru sesuai preferensimu",

      subtitle:
        "AI • UI/UX • Web Development",

      status:
        "Baru",

      statusColor:
        "bg-indigo-500 text-white",
    },

    {
      title:
        "Kompetisi Hackathon Nasional telah diterima admin",

      subtitle:
        "1 jam yang lalu",

      status:
        "Accepted",

      statusColor:
        "bg-green-500 text-white",
    },

    {
      title:
        "2 pengguna meminta bergabung ke team kamu",

      subtitle:
        "Mobile App Challenge",

      status:
        "Request",

      statusColor:
        "bg-orange-500 text-white",
    },

    {
      title:
        "Feed komunitas UI/UX sedang trending",

      subtitle:
        "12 diskusi baru hari ini",

      status:
        "Trending",

      statusColor:
        "bg-pink-500 text-white",
    },

  ];

  return (

    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">

      {/* Header */}

      <div className="flex justify-between items-center mb-5">

        <div>

          <h2 className="font-semibold text-gray-800 text-lg">

            Aktivitas Terkini

          </h2>

          <p className="text-sm text-gray-500 mt-1">

            Update terbaru dari kompetisi dan komunitas

          </p>

        </div>

        <button className="text-sm text-indigo-600 hover:underline font-medium">

          Lihat Semua

        </button>

      </div>

      {/* List */}

      <div className="space-y-3">

        {
          activities.map((item, index) => (

            <ActivityItem
              key={index}
              {...item}
            />

          ))
        }

      </div>

    </div>

  );

}

export default ActivitySection;