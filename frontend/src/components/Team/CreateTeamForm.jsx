import { useState } from "react";
import { useParams } from "react-router-dom";

import InputField from "./InputField";
import TextAreaField from "./TextAreaField";
import InfoBox from "./InfoBox";

export default function CreateTeamForm() {

  const { id } =
    useParams();

  const [form, setForm] =
    useState({
      teamName: "",
      description: "",
      maxMembers: 5,
      requiredSkills: "",
    });

  const [errors, setErrors] =
    useState({});

  // =========================
  // Handle Change
  // =========================

  const handleChange =
    (e) => {

      const {
        name,
        value,
      } = e.target;

      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));

    };

  // =========================
  // Validate
  // =========================

  const validate =
    () => {

      const newErrors = {};

      if (
        !form.teamName ||
        form.teamName.length < 3
      ) {

        newErrors.teamName =
          "Nama tim minimal 3 karakter";

      }

      if (
        !form.description
      ) {

        newErrors.description =
          "Deskripsi wajib diisi";

      }

      if (
        form.maxMembers < 2
      ) {

        newErrors.maxMembers =
          "Minimal 2 anggota";

      }

      return newErrors;

    };

  // =========================
  // Submit
  // =========================

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      const validationErrors =
        validate();

      setErrors(
        validationErrors
      );

      if (
        Object.keys(validationErrors)
          .length > 0
      ) return;

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            "http://localhost:5000/api/team",
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,
              },

              body: JSON.stringify({
                ...form,
                competition: id,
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

        alert(
          "Tim berhasil dibuat!"
        );

        console.log(data);

      } catch (error) {

        console.log(error);

      }

    };

  return (

    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-md p-6 max-w-2xl mx-auto space-y-5"
    >

      <h2 className="text-lg font-semibold text-center">

        ✨ Buat Tim Baru

      </h2>

      {/* Team Name */}
      <InputField
        label="Nama Tim"
        name="teamName"
        value={form.teamName}
        onChange={handleChange}
        placeholder="Contoh: Code Warriors"
        maxLength={50}
        required
        error={errors.teamName}
      />

      {/* Description */}
      <TextAreaField
        label="Deskripsi Tim"
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Jelaskan visi tim dan anggota yang dicari..."
        maxLength={300}
        error={errors.description}
      />

      {/* Max Members */}
      <div>

        <label className="block text-sm font-medium text-gray-700 mb-2">

          Maksimal Anggota

        </label>

        <input
          type="number"
          name="maxMembers"
          value={form.maxMembers}
          onChange={handleChange}
          min={2}
          max={100}
          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200"
        />

        {errors.maxMembers && (

          <p className="text-sm text-red-500 mt-1">

            {errors.maxMembers}

          </p>

        )}

      </div>

      {/* Skills */}
      <InputField
        label="Skill yang Dibutuhkan"
        name="requiredSkills"
        value={form.requiredSkills}
        onChange={handleChange}
        placeholder="Contoh: React, UI/UX, Node.js"
      />

      {/* Info */}
      <InfoBox
        title="Informasi"
        items={[
          "Anda otomatis menjadi leader tim",
          "Tim akan otomatis tertutup jika anggota penuh",
          "Setelah dibuat, tim akan muncul di halaman kompetisi",
          "User lain dapat mengirim permintaan join",
        ]}
      />

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-blue-700 to-blue-500 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
      >
        Buat Tim
      </button>

    </form>

  );

}