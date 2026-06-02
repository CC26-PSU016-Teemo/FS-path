import {
  useState,
} from "react";

import {
  Calendar,
  Users,
  Eye,
  Pencil,
  Trash2,
  ShieldCheck,
  Clock3,
  XCircle,
} from "lucide-react";

import {
  Link,
} from "react-router-dom";

import EditCompetitionModal from "./EditCompetitionModal";

function MyCompetitionCard({

  competition,

  onDelete,

}) {

  // =========================
  // Modal State
  // =========================

  const [
    openEditModal,
    setOpenEditModal,
  ] = useState(false);

  const [
    editLoading,
    setEditLoading,
  ] = useState(false);

  // =========================
  // Destructure
  // =========================

  const {

    _id,

    image,

    title,

    category,

    description,

    deadline,

    status,

    totalTeams,

  } = competition;

  // =========================
  // Status Config
  // =========================

  const statusConfig = {

    accepted: {

      label:
        "Accepted",

      icon:
        ShieldCheck,

      className:
        "bg-green-100 text-green-700 border-green-200",

    },

    pending: {

      label:
        "Pending",

      icon:
        Clock3,

      className:
        "bg-yellow-100 text-yellow-700 border-yellow-200",

    },

    rejected: {

      label:
        "Rejected",

      icon:
        XCircle,

      className:
        "bg-red-100 text-red-700 border-red-200",

    },

  };

  const currentStatus =
    statusConfig[
    status
    ] ||
    statusConfig.pending;

  const StatusIcon =
    currentStatus.icon;

  // =========================
  // Deadline Format
  // =========================

  const deadlineDate =
    deadline
      ? new Date(deadline)
        .toLocaleDateString(
          "id-ID",
          {

            day: "numeric",

            month: "long",

            year: "numeric",

          }
        )
      : "-";

  // =========================
  // Delete Handler
  // =========================

  const handleDelete =
    () => {

      const confirmDelete =
        window.confirm(
          `Hapus kompetisi "${title}"?`
        );

      if (!confirmDelete) {

        return;

      }

      onDelete?.(_id);

    };

  // =========================
  // Submit Edit Competition
  // =========================

  const handleSubmitEditCompetition =
    async (formData) => {

      try {

        setEditLoading(true);

        const response =
          await fetch(
            `http://localhost:5000/api/competitions/request-edit/${competition._id}`,
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",
                Authorization:
                  `Bearer ${localStorage.getItem("token")}`,

              },

              body: JSON.stringify(
                formData
              ),
            }
          );

        const data =
          await response.json();

        if (!response.ok) {

          alert(
            data.message
          );

        }

        console.log(data);

        setOpenEditModal(false);

      } catch (error) {

        console.log(error);

      } finally {

        setEditLoading(false);

      }

    };

  // =========================

  return (

    <>

      <div className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-indigo-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">

        {/* ========================= */}
        {/* Image */}
        {/* ========================= */}

        <div className="relative h-52 overflow-hidden bg-slate-100">

          <img
            src={
              image ||
              "https://placehold.co/600x400?text=Teemo"
            }
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />

          {/* Status */}

          <div className="absolute top-4 right-4">

            <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-full border text-xs font-semibold backdrop-blur-md ${currentStatus.className}`}>

              <StatusIcon size={14} />

              {
                currentStatus.label
              }

            </div>

          </div>

        </div>

        {/* ========================= */}
        {/* Content */}
        {/* ========================= */}

        <div className="p-6 flex flex-col flex-1">

          {/* Category */}

          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">

            {
              category ||
              "Kompetisi"
            }

          </p>

          {/* Title */}

          <h2 className="mt-3 text-2xl font-bold text-slate-900 line-clamp-2 min-h-[64px]">

            {
              title
            }

          </h2>

          {/* Description */}

          <p className="mt-3 text-slate-500 text-sm leading-relaxed line-clamp-3 min-h-[64px]">

            {
              description
            }

          </p>

          {/* Divider */}

          <div className="border-t border-slate-100 my-5" />

          {/* Meta */}

          <div className="space-y-3 text-sm text-slate-600">

            {/* Deadline */}

            <div className="flex items-center gap-3">

              <Calendar
                size={16}
                className="text-indigo-500"
              />

              <span>

                Deadline:
                {" "}
                {
                  deadlineDate
                }

              </span>

            </div>

            {/* Teams */}

            <div className="flex items-center gap-3">

              <Users
                size={16}
                className="text-indigo-500"
              />

              <span>

                {
                  totalTeams || 0
                }

                {" "}
                team terdaftar

              </span>

            </div>

          </div>

          {/* ========================= */}
          {/* Actions */}
          {/* ========================= */}

          <div className="grid grid-cols-2 gap-3 mt-6">

            {/* Manage */}

            <Link
              to={`/my-competitions/${_id}/teams`}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 transition text-white font-semibold"
            >

              <Eye size={18} />

              Kelola

            </Link>

            {/* Edit */}

            <button
              onClick={() =>
                setOpenEditModal(true)
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50 transition text-slate-700 font-semibold"
            >

              <Pencil size={18} />

              Edit

            </button>

          </div>

          {/* Delete */}

          <button
            onClick={handleDelete}
            className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border border-red-100 bg-red-50 hover:bg-red-100 transition text-red-600 font-semibold"
          >

            <Trash2 size={18} />

            Hapus Kompetisi

          </button>

        </div>

      </div>

      {/* ========================= */}
      {/* Edit Modal */}
      {/* ========================= */}

      <EditCompetitionModal
        open={openEditModal}
        onClose={() =>
          setOpenEditModal(false)
        }
        competition={competition}
        onSubmit={
          handleSubmitEditCompetition
        }
        loading={editLoading}
      />

    </>

  );

}

export default MyCompetitionCard;