import { useState } from "react";
import Toast from "../components/Create Competitions/Ui Create Competitions/Toast";
import buildCompetitionFormData from "../utils/buildCompetitionFormData";
import Navbar from "../components/Navbar";

// SECTIONS
import BasicInfoSection from "../components/Create Competitions/BasicInfoSection";
import TimelineSection from "../components/Create Competitions/TimelineSection";
import PrizeSection from "../components/Create Competitions/PrizeSection";
import TeamSection from "../components/Create Competitions/TeamSection";
import RequirementSection from "../components/Create Competitions/RequirementSection";
import RulesSection from "../components/Create Competitions/RulesSection";
import OrganizerSection from "../components/Create Competitions/OrganizerSection";
import FAQSection from "../components/Create Competitions/FAQSection";
import SubmitSection from "../components/Create Competitions/SubmitSection";
import { Navigate, useNavigate } from "react-router-dom";

export default function CreateCompetitionPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    // BASIC INFO
    title: "",
    category: "",
    description: "",
    image: "",
    tags: [],

    // TIMELINE
    deadline: "",
    startDate: "",
    endDate: "",
    announcementDate: "",

    // PRIZE
    registrationFee: "",
    prizePool: "",
    prizeDetails: "",

    // TEAM
    teamType: "team",
    minMembers: 1,
    maxMembers: 5,

    // REQUIREMENTS
    requirements: [""],

    // RULES
    rules: [""],

    // ORGANIZER
    organizerName: "",
    organizerEmail: "",
    organizerWhatsapp: "",
    organizerWebsite: "",
    organizerInstagram: "",
    organizerDescription: "",
    organizerLogo: "",

    // FAQ
    faqs: [
      {
        question: "",
        answer: "",
      },
    ],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "success" });

  const handleSubmit = async () => {

    try {

      setIsLoading(true)

      const formDataToSend =
        buildCompetitionFormData(
          formData
        )

      const res = await fetch(
        "http://localhost:5000/api/competitions",
        {
          method: "POST",

          headers: {
            Authorization:
              `Bearer ${localStorage.getItem('token')}`,
          },
          body: formDataToSend,
        }
      )

      const data = await res.json()

      if (!res.ok) {

        throw new Error(
          data.message ||
          "Failed to create competition"
        )
      }

      setToast({
        message:
          "Kompetisi berhasil dibuat!",
        type: "success",
      })

    } catch (error) {

      console.log(error)

      setToast({
        message:
          error.message,
        type: "error",
      })

    } finally {

      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    const confirmLeave = window.confirm(
      "Yakin ingin membatalkan pembuatan kompetisi?"
    );

    if (!confirmLeave) return;

    navigate(-1);

    // console.log("Cancel create competition");
  };

  return (
    <>
      <Navbar />
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: "", type: "success" })}
      />
      <div className="space-y-6 md:w-3/4 lg:w-1/2 mx-auto py-10">
        {/* BASIC INFO */}
        <BasicInfoSection
          formData={formData}
          setFormData={setFormData}
        />

        {/* TIMELINE */}
        <TimelineSection
          formData={formData}
          setFormData={setFormData}
        />

        {/* PRIZE */}
        <PrizeSection
          formData={formData}
          setFormData={setFormData}
        />

        {/* TEAM */}
        <TeamSection
          formData={formData}
          setFormData={setFormData}
        />

        {/* REQUIREMENTS */}
        <RequirementSection
          formData={formData}
          setFormData={setFormData}
        />

        {/* RULES */}
        <RulesSection
          formData={formData}
          setFormData={setFormData}
        />

        {/* ORGANIZER */}
        <OrganizerSection
          formData={formData}
          setFormData={setFormData}
        />

        {/* FAQ */}
        <FAQSection
          formData={formData}
          setFormData={setFormData}
        />

        {/* SUBMIT */}
        <SubmitSection
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      </div>
    </>
  );
}