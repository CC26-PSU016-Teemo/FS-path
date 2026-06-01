import SectionCard from "./Ui Create Competitions/SectionCard";
import FormInput from "./Ui Create Competitions/FormInput";
import FormSelect from "./Ui Create Competitions/FormSelect";

const teamTypeOptions = [
  {
    label: "individual",
    value: "individual",
  },
  {
    label: "Tim",
    value: "team",
  },
];

export default function TeamSection({
  formData,
  setFormData,
}) {
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <SectionCard title="Pengaturan Tim">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <FormSelect
          label="Tipe Kompetisi"
          value={formData.teamType}
          options={teamTypeOptions}
          placeholder="Pilih tipe"
          onChange={(e) =>
            handleChange("teamType", e.target.value)
          }
          required
        />

        <FormInput
          label="Minimal Anggota"
          type="number"
          min={1}
          value={formData.minMembers}
          onChange={(e) =>
            handleChange(
              "minMembers",
              e.target.value
            )
          }
          disabled={formData.teamType === "individual"}
        />

        <FormInput
          label="Maksimal Anggota"
          type="number"
          min={1}
          value={formData.maxMembers}
          onChange={(e) =>
            handleChange(
              "maxMembers",
              e.target.value
            )
          }
          disabled={formData.teamType === "individual"}
        />
      </div>
    </SectionCard>
  );
}