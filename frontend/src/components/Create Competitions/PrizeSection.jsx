import SectionCard from "./Ui Create Competitions/SectionCard";
import FormInput from "./Ui Create Competitions/FormInput";
import FormTextarea from "./Ui Create Competitions/FormTextarea";

export default function PrizeSection({ formData, setFormData }) {
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <SectionCard title="Biaya & Hadiah" description="Silakan tentukan biaya pendaftaran dan detail hadiah untuk kompetisi ini.">
      <div className="space-y-5">
        <FormInput
          label="Biaya Pendaftaran"
          placeholder="Contoh: Rp 50.000"
          value={formData.registrationFee}
          onChange={(e) =>
            handleChange(
              "registrationFee",
              e.target.value
            )
          }
        />

        <FormInput
          label="Total Prize Pool"
          placeholder="Contoh: Rp 100.000.000"
          value={formData.prizePool}
          onChange={(e) =>
            handleChange(
              "prizePool",
              e.target.value
            )
          }
          required
        />

        <FormTextarea
          label="Detail Hadiah"
          placeholder={`Contoh:
Juara 1: Rp 70.000.000 + Trophy
Juara 2: Rp 20.000.000 + Sertifikat
Juara 3: Rp 10.000.000`}
          value={formData.prizeDetails}
          onChange={(e) =>
            handleChange(
              "prizeDetails",
              e.target.value
            )
          }
          rows={5}
        />
      </div>
    </SectionCard>
  );
}