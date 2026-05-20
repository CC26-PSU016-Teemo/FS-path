import { useState, useEffect } from "react";

import ExperienceCard from "./ExperienceCard";
import ExperienceModal from "./ExperienceModal";

export default function ExperienceSection() {

  const [showModal, setShowModal] =
    useState(false);

  const [experiences, setExperiences] = useState([]);

  // =========================
  // Add Experience
  // =========================

  const handleAddExperience = async (newExperience) => {

    try {

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/auth/experiences",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",

            Authorization:
              `Bearer ${token}`,
          },

          body: JSON.stringify(
            newExperience
          ),
        }
      );

      const data =
        await response.json();

      if (!response.ok) {

        alert(
          data.message
        );

        return;
      }

      setExperiences(
        data.experiences
      );

      setShowModal(false);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    const fetchUser = async () => {

        try {

          const token = localStorage.getItem("token");

          if (!token) return;

          const response =
            await fetch(
              "http://localhost:5000/api/auth/me",
              {
                headers: {
                  Authorization:
                    `Bearer ${token}`,
                },
              }
            );

          const data = await response.json();

          if (!response.ok) {

            console.log(
              data.message
            );

            return;

          }

          setExperiences(data.user.experiences || []);

        } catch (error) {

          console.log(error);

        }

      };

    fetchUser();

  }, []);

  return (

    <div className="bg-white rounded-2xl shadow-sm p-6">

      {/* Header */}
      <div className="flex items-center justify-between">

        <h2 className="text-lg font-semibold text-gray-800">
          Pengalaman
        </h2>

        <button
          onClick={() =>
            setShowModal(true)
          }
          className="px-3 py-1.5 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-100 rounded-full hover:bg-blue-100 transition"
        >
          + Add
        </button>

      </div>

      {/* Divider */}
      <div className="h-px bg-gray-100 my-3" />

      {/* Timeline */}
      <div>

        {experiences.map(
          (exp, index) => (

            <ExperienceCard
              key={index}
              {...exp}
            />

          )
        )}

      </div>

      {/* Modal */}
      <ExperienceModal
        open={showModal}
        onClose={() =>
          setShowModal(false)
        }
        onSave={
          handleAddExperience
        }
      />

    </div>

  );
}