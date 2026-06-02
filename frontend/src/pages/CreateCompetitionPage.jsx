import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import Toast from "../components/Create Competitions/Ui Create Competitions/Toast";

import buildCompetitionFormData from "../utils/buildCompetitionFormData";

// =========================
// Sections
// =========================

import BasicInfoSection from "../components/Create Competitions/BasicInfoSection";
import TimelineSection from "../components/Create Competitions/TimelineSection";
import PrizeSection from "../components/Create Competitions/PrizeSection";
import TeamSection from "../components/Create Competitions/TeamSection";
import RequirementSection from "../components/Create Competitions/RequirementSection";
import RulesSection from "../components/Create Competitions/RulesSection";
import OrganizerSection from "../components/Create Competitions/OrganizerSection";
import FAQSection from "../components/Create Competitions/FAQSection";
import SubmitSection from "../components/Create Competitions/SubmitSection";

export default function CreateCompetitionPage() {

  const navigate = useNavigate();

  // =========================
  // Form State
  // =========================

  const [formData, setFormData] =
    useState({

      // =========================
      // Basic Info
      // =========================

      title: "",
      category: "",
      description: "",
      image: "",

      academicLevel: "online & offline",
      competitionMode: "Umum",

      // =========================
      // Timeline
      // =========================

      deadline: "",
      startDate: "",
      endDate: "",
      announcementDate: "",

      // =========================
      // Prize
      // =========================

      currency: "IDR",

      registrationFee: 0,

      prizePool: 0,

      prizeDetails: "",

      // =========================
      // Team
      // =========================

      teamType: "team",

      minMembers: 1,

      maxMembers: 5,

      // =========================
      // Requirements
      // =========================

      requirements: [""],

      // =========================
      // Rules
      // =========================

      rules: [""],

      // =========================
      // Organizer
      // =========================

      organizerName: "",

      organizerEmail: "",

      organizerWhatsapp: "",

      organizerWebsite: "",

      organizerInstagram: "",

      organizerDescription: "",

      organizerLogo: "",

      // =========================
      // FAQ
      // =========================

      faqs: [
        {
          question: "",
          answer: "",
        },
      ],

    });

  // =========================
  // UI State
  // =========================

  const [isLoading, setIsLoading] =
    useState(false);

  const [toast, setToast] =
    useState({
      message: "",
      type: "success",
    });

  // =========================
  // Submit Handler
  // =========================

  const handleSubmit =
    async () => {

      try {

        setIsLoading(true);

        const formDataToSend =
          buildCompetitionFormData(
            formData
          );

        const res = await fetch(
          "http://localhost:5000/api/competitions",
          {
            method: "POST",

            headers: {
              Authorization:
                `Bearer ${localStorage.getItem("token")}`,
            },

            body: formDataToSend,
          }
        );

        const data =
          await res.json();

        if (!res.ok) {

          throw new Error(
            data.message ||
            "Failed to create competition"
          );

        }

        setToast({
          message:
            "Kompetisi berhasil dibuat!",
          type: "success",
        });

        // =========================
        // Redirect Delay
        // =========================

        setTimeout(() => {

          navigate("/");

        }, 1500);

      } catch (error) {

        console.log(error);

        setToast({
          message:
            error.message,
          type: "error",
        });

      } finally {

        setIsLoading(false);

      }

    };

  // =========================
  // Cancel Handler
  // =========================

  const handleCancel = () => {

    const confirmLeave =
      window.confirm(
        "Yakin ingin membatalkan pembuatan kompetisi?"
      );

    if (!confirmLeave) {

      return;

    }

    navigate(-1);

  };

  // =========================
  // Render
  // =========================

  return (

    <>

      <Navbar />

      {/* ========================= */}
      {/* Toast */}
      {/* ========================= */}

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() =>
          setToast({
            message: "",
            type: "success",
          })
        }
      />

      {/* ========================= */}
      {/* Page */}
      {/* ========================= */}

      <main className="min-h-screen bg-slate-50 py-10">

        <div className="w-full max-w-4xl mx-auto px-4 space-y-6">

          {/* Basic Info */}

          <BasicInfoSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* Timeline */}

          <TimelineSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* Prize */}

          <PrizeSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* Team */}

          <TeamSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* Requirements */}

          <RequirementSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* Rules */}

          <RulesSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* Organizer */}

          <OrganizerSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* FAQ */}

          <FAQSection
            formData={formData}
            setFormData={setFormData}
          />

          {/* Submit */}

          <SubmitSection
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={isLoading}
          />

        </div>

      </main>

    </>

  );

}