import {
  Plus,
  Search,
  Users,
  Trophy,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

function StatsSection() {

  const quickActions = [

    {
      title: "Cari Kompetisi",
      description:
        "Temukan lomba terbaru sesuai minatmu",

      icon: Trophy,

      to: "/competitions",

      gradient:
        "from-blue-500 to-indigo-500",
    },

    {
      title: "Cari Team",
      description:
        "Bangun kolaborasi dan cari anggota",

      icon: Users,

      to: "/feed",

      gradient:
        "from-purple-500 to-pink-500",
    },

    {
      title: "Buat Kompetisi",
      description:
        "Publikasikan event dan challenge",

      icon: Plus,

      to: "/create-competition",

      gradient:
        "from-orange-500 to-red-500",
    },

    {
      title: "Explore Feed",
      description:
        "Lihat diskusi dan aktivitas komunitas",

      icon: Search,

      to: "/feed",

      gradient:
        "from-cyan-500 to-sky-500",
    },

  ];

  return (

    <div className="relative z-10 px-6 mt-8">

      <div className="max-w-7xl mx-auto">

        {/* Section Header */}

        <div className="flex items-center justify-between mb-6">

          <div>

            <h2 className="text-2xl font-bold text-slate-900">

              Quick Actions

            </h2>

            <p className="text-slate-500 mt-1">

              Mulai aktivitasmu lebih cepat di Teemo

            </p>

          </div>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          {
            quickActions.map((item, index) => {

              const Icon =
                item.icon;

              return (

                <Link
                  key={index}
                  to={item.to}
                  className="group bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300"
                >

                  {/* Icon */}

                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${item.gradient} flex items-center justify-center text-white mb-5`}>

                    <Icon size={26} />

                  </div>

                  {/* Text */}

                  <h3 className="text-lg font-bold text-slate-900">

                    {item.title}

                  </h3>

                  <p className="text-slate-500 text-sm mt-2 leading-relaxed">

                    {item.description}

                  </p>

                  {/* Bottom */}

                  <div className="flex items-center gap-2 mt-6 text-indigo-600 font-medium text-sm">

                    Jelajahi

                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition"
                    />

                  </div>

                </Link>

              );

            })
          }

        </div>

      </div>

    </div>

  );

}

export default StatsSection;