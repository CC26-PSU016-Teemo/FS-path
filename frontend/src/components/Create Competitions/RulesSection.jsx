import SectionCard from "./Ui Create Competitions/SectionCard";

export default function RulesSection({
  formData,
  setFormData,
}) {
  const rules = formData.rules || [];

  const handleRuleChange = (index, value) => {
    const updatedRules = [...rules];

    updatedRules[index] = value;

    setFormData((prev) => ({
      ...prev,
      rules: updatedRules,
    }));
  };

  const addRule = () => {
    setFormData((prev) => ({
      ...prev,
      rules: [...rules, ""],
    }));
  };

  const removeRule = (index) => {
    const updatedRules = rules.filter(
      (_, i) => i !== index
    );

    setFormData((prev) => ({
      ...prev,
      rules: updatedRules,
    }));
  };

  return (
    <SectionCard title="Peraturan Kompetisi">
      <div className="space-y-4">
        {rules.map((rule, index) => (
          <div
            key={index}
            className="flex gap-3 bg-slate-50 border border-slate-100 rounded-2xl p-4 sm:p-5 items-center"
          >
            <textarea
              value={rule}
              onChange={(e) =>
                handleRuleChange(
                  index,
                  e.target.value
                )
              }
              placeholder={`Peraturan ${
                index + 1
              }`}
              className="w-full rounded-xl border border-gray-300 p-3 outline-none focus:ring-2 focus:ring-green-500"
              rows={2}
            />

            <button
              type="button"
              onClick={() => removeRule(index)}
              className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
            >
              Hapus
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addRule}
          className="rounded-xl bg-green-600 px-5 py-3 text-white hover:bg-green-700"
        >
          + Tambah Peraturan
        </button>
      </div>
    </SectionCard>
  );
}