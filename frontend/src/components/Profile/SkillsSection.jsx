import { useState } from "react";

export default function SkillsSection({
  skills = [],
  setSkills,
}) {

  const [
    showInput,
    setShowInput
  ] = useState(false);

  const [
    newSkill,
    setNewSkill
  ] = useState("");

  // =========================
  // Add Skill
  // =========================

  const handleAddSkill =
    async () => {

      if (!newSkill.trim())
        return;

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            "http://localhost:5000/api/auth/skills",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body: JSON.stringify({
                skill: newSkill,
              }),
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

        setSkills(
          data.skills
        );

        setNewSkill("");

        setShowInput(false);

      } catch (error) {

        console.log(error);

      }

    };

  // =========================
  // Remove Skill
  // =========================

  const handleRemoveSkill =
    async (skillToRemove) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            "http://localhost:5000/api/auth/skills",
            {
              method: "DELETE",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body: JSON.stringify({
                skill: skillToRemove,
              }),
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

        setSkills(
          data.skills
        );

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <div
      className="
        bg-white
        rounded-2xl
        shadow-sm
        p-6
      "
    >

      {/* Header */}
      <div
        className="
          flex
          items-center
          justify-between
        "
      >

        <h2
          className="
            text-lg
            font-semibold
            text-gray-800
          "
        >
          Keahlian
        </h2>

        <button
          onClick={() =>
            setShowInput(
              !showInput
            )
          }
          className="
            px-3 py-1.5
            text-sm
            font-medium
            text-blue-600
            bg-blue-50
            border border-blue-100
            rounded-full
            hover:bg-blue-100
            transition
          "
        >
          + Add Skill
        </button>

      </div>

      {/* Divider */}
      <div
        className="
          h-px
          bg-gray-100
          my-4
        "
      />

      {/* Add Skill Input */}
      {showInput && (

        <div
          className="
            flex gap-2 mb-4
          "
        >

          <input
            type="text"
            placeholder="Type a skill..."
            value={newSkill}
            onChange={(e) =>
              setNewSkill(
                e.target.value
              )
            }
            className="
              flex-1
              px-4 py-2
              text-sm
              border border-gray-200
              rounded-xl
              outline-none
              focus:ring-2
              focus:ring-blue-200
            "
          />

          <button
            onClick={
              handleAddSkill
            }
            className="
              px-4 py-2
              text-sm
              font-medium
              text-white
              bg-blue-500
              rounded-xl
              hover:bg-blue-600
              transition
            "
          >
            Add
          </button>

        </div>

      )}

      {/* Skills */}
      <div
        className="
          flex
          flex-wrap
          gap-2
        "
      >

        {skills.map(
          (skill) => (

            <div
              key={skill}
              className="
                inline-flex
                items-center
                gap-2
                px-3 py-1.5
                text-xs font-semibold
                text-blue-600
                bg-blue-50
                border border-blue-100
                rounded-full
                transition
                hover:bg-blue-100
              "
            >

              <span>
                {skill}
              </span>

              <button
                onClick={() =>
                  handleRemoveSkill(
                    skill
                  )
                }
                className="
                  text-blue-400
                  hover:text-red-500
                  transition
                "
              >
                ×
              </button>

            </div>

          )
        )}

      </div>

    </div>

  );
}