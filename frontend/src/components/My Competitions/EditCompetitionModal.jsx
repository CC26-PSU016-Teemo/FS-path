import {
  useEffect,
  useState,
} from "react";

import {
  X,
  Save,
} from "lucide-react";

function EditCompetitionModal({

  open,

  onClose,

  competition,

  onSubmit,

  loading = false,

}) {

  // =========================
  // Form State
  // =========================

  const [
    formData,
    setFormData,
  ] = useState({

    title: "",

    category: "",

    description: "",

    image: "",

    deadline: "",

    registrationFee: 0,

    prizePool: 0,

    competitionMode: "",

    teamType: "",

    academicLevel: "",

  });

  // =========================
  // Sync Competition
  // =========================

  useEffect(() => {

    if (!competition) {

      return;

    }

    const timeout =
      setTimeout(() => {

        setFormData({

          title:
            competition.title || "",

          category:
            competition.category || "",

          description:
            competition.description || "",

          image:
            competition.image || "",

          deadline:
            competition.deadline
              ?.split("T")[0] || "",

          registrationFee:
            competition.registrationFee || 0,

          prizePool:
            competition.prizePool || 0,

          competitionMode:
            competition.competitionMode || "",

          teamType:
            competition.teamType || "",

          academicLevel:
            competition.academicLevel || "",

        });

      }, 0);

    return () =>
      clearTimeout(timeout);

  }, [competition]);

  // =========================
  // Handle Change
  // =========================

  const handleChange =
    (field, value) => {
      setFormData(
        (prev) => ({
          ...prev,
          [field]: value,
        })
      );

    };

  // =========================
  // Handle Submit
  // =========================

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      await onSubmit(
        formData
      );

    };

  // =========================

  if (!open) {

    return null;

  }

  // =========================

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

      {/* ========================= */}
      {/* Modal */}
      {/* ========================= */}

      <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl">

        {/* ========================= */}
        {/* Header */}
        {/* ========================= */}

        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-8 py-6">

          <div>

            <h2 className="text-3xl font-bold text-slate-900">

              Edit Kompetisi

            </h2>

            <p className="text-slate-500 mt-2">

              Perubahan kompetisi akan dikirim ke admin untuk direview terlebih dahulu.

            </p>

          </div>

          <button
            onClick={onClose}
            className="w-12 h-12 rounded-2xl hover:bg-slate-100 transition flex items-center justify-center"
          >

            <X size={24} />

          </button>

        </div>

        {/* ========================= */}
        {/* Form */}
        {/* ========================= */}

        <form
          onSubmit={handleSubmit}
          className="p-8 space-y-8"
        >

          {/* ========================= */}
          {/* Basic Info */}
          {/* ========================= */}

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Informasi Dasar
              </h3>
              <p className="text-slate-500 mt-1">
                Ubah informasi utama kompetisi.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Title */}

              <div className="space-y-2">

                <label className="text-sm font-semibold text-slate-700">

                  Judul Kompetisi

                </label>

                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    handleChange(
                      "title",
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />

              </div>

              {/* Category */}

              <div className="space-y-2">

                <label className="text-sm font-semibold text-slate-700">

                  Kategori

                </label>

                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) =>
                    handleChange(
                      "category",
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />

              </div>

            </div>

            {/* Description */}

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">
                Deskripsi
              </label>
              <textarea
                rows={6}
                value={formData.description}
                onChange={(e) =>
                  handleChange(
                    "description",
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none resize-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />

            </div>

            {/* Image */}

            <div className="space-y-2">

              <label className="text-sm font-semibold text-slate-700">

                Banner URL

              </label>

              <input
                type="text"
                value={formData.image}
                onChange={(e) =>
                  handleChange(
                    "image",
                    e.target.value
                  )
                }
                className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />

            </div>

          </div>

          {/* ========================= */}
          {/* Competition Info */}
          {/* ========================= */}

          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Detail Kompetisi
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Deadline */}

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Deadline
                </label>

                <input
                  type="date"
                  value={formData.deadline}
                  onChange={(e) =>
                    handleChange(
                      "deadline",
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />

              </div>
              {/* Academic Level */}

              <div className="space-y-2">

                <label className="text-sm font-semibold text-slate-700">

                  Jenjang Pendidikan

                </label>

                <select value={formData.academicLevel} onChange={
                  (e) => handleChange("academicLevel", e.target.value)
                }
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >

                  <option value="TK">
                    TK
                  </option>

                  <option value="SD">
                    SD
                  </option>

                  <option value="SMP">
                    SMP
                  </option>

                  <option value="SMA">
                    SMA
                  </option>

                  <option value="Mahasiswa">
                    Mahasiswa
                  </option>

                  <option value="Umum">
                    Umum
                  </option>
                </select>
              </div>

              {/* Competition Mode */}

              <div className="space-y-2">

                <label className="text-sm font-semibold text-slate-700">

                  Mode Kompetisi

                </label>

                <select
                  value={formData.competitionMode}
                  onChange={(e) =>
                    handleChange(
                      "competitionMode",
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >

                  <option value="online">
                    Online
                  </option>

                  <option value="offline">
                    Offline
                  </option>

                  <option value="online & offline">
                    Online & Offline
                  </option>
                </select>
              </div>

              {/* Team Type */}

              <div className="space-y-2">

                <label className="text-sm font-semibold text-slate-700">

                  Tipe Kompetisi

                </label>

                <select
                  value={formData.teamType}
                  onChange={(e) =>
                    handleChange(
                      "teamType",
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                >

                  <option value="individual">

                    Individual

                  </option>

                  <option value="team">

                    Team

                  </option>

                </select>

              </div>

              {/* Registration Fee */}

              <div className="space-y-2">

                <label className="text-sm font-semibold text-slate-700">

                  Biaya Registrasi

                </label>

                <input
                  type="number"
                  value={formData.registrationFee}
                  onChange={(e) =>
                    handleChange(
                      "registrationFee",
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />

              </div>

              {/* Prize Pool */}

              <div className="space-y-2 lg:col-span-2">

                <label className="text-sm font-semibold text-slate-700">

                  Prize Pool

                </label>

                <input
                  type="number"
                  value={formData.prizePool}
                  onChange={(e) =>
                    handleChange(
                      "prizePool",
                      e.target.value
                    )
                  }
                  className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                />

              </div>

            </div>

          </div>

          {/* ========================= */}
          {/* Footer */}
          {/* ========================= */}

          <div className="sticky bottom-0 flex items-center justify-end gap-4 border-t border-slate-200 bg-white pt-6">

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-4 rounded-2xl border border-slate-200 hover:bg-slate-100 transition font-semibold text-slate-700"
            >

              Batal

            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 transition text-white font-semibold"
            >

              <Save size={18} />

              {
                loading
                  ? "Menyimpan..."
                  : "Kirim Perubahan"
              }

            </button>

          </div>

        </form>

      </div>

    </div>

  );

}

export default EditCompetitionModal;