import SectionCard from "./Ui Create Competitions/SectionCard";
import DateInput from "./Ui Create Competitions/DateInput";

export default function TimelineSection({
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
    <SectionCard title="Waktu Penting" description="Silakan tentukan tanggal-tanggal penting untuk kompetisi ini.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <DateInput
          label="Deadline Pendaftaran"
          value={formData.deadline}
          onChange={(e) =>
            handleChange("deadline", e.target.value)
          }
          required
        />

        <DateInput
          label="Tanggal Mulai"
          value={formData.startDate}
          onChange={(e) =>
            handleChange("startDate", e.target.value)
          }
          required
        />

        <DateInput
          label="Tanggal Selesai"
          value={formData.endDate}
          onChange={(e) =>
            handleChange("endDate", e.target.value)
          }
        />

        <DateInput
          label="Pengumuman Pemenang"
          value={formData.announcementDate}
          onChange={(e) =>
            handleChange(
              "announcementDate",
              e.target.value
            )
          }
        />
      </div>
    </SectionCard>
  );
}