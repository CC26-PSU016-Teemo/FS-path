import SectionCard from "./Ui Create Competitions/SectionCard";

export default function RequirementSection({
  formData,
  setFormData,
}) {
  const requirements = formData.requirements || [];

  const handleRequirementChange = (index, value) => {
    const updatedRequirements = [...requirements];

    updatedRequirements[index] = value;

    setFormData((prev) => ({
      ...prev,
      requirements: updatedRequirements,
    }));
  };

  const addRequirement = () => {
    setFormData((prev) => ({
      ...prev,
      requirements: [...requirements, ""],
    }));
  };

  const removeRequirement = (index) => {
    const updatedRequirements = requirements.filter(
      (_, i) => i !== index
    );

    setFormData((prev) => ({
      ...prev,
      requirements: updatedRequirements,
    }));
  };

  return (
    <SectionCard title="Persyaratan Peserta">
      <div className="space-y-4">
        {requirements.map((requirement, index) => (
          <div
            key={index}
            className="flex gap-3 bg-slate-50 border border-slate-100 rounded-2xl p-4 sm:p-5 items-center"
          >
            <textarea
              value={requirement}
              onChange={(e) =>
                handleRequirementChange(
                  index,
                  e.target.value
                )
              }
              placeholder={`Persyaratan ${
                index + 1
              }`}
              className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-green-500"
              rows={2}
            />

            <button
              type="button"
              onClick={() =>
                removeRequirement(index)
              }
              className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
            >
              Hapus
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addRequirement}
          className="rounded-xl bg-green-600 px-5 py-3 text-white hover:bg-green-700"
        >
          + Tambah Persyaratan
        </button>
      </div>
    </SectionCard>
  );
}