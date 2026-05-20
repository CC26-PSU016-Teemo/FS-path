import SectionCard from "./Ui Create Competitions/SectionCard";
import FormInput from "./Ui Create Competitions/FormInput";
import FormTextarea from "./Ui Create Competitions/FormTextarea";
import ImageUploader from "./Ui Create Competitions/ImageUploader";

export default function OrganizerSection({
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
    <SectionCard title="Informasi Penyelenggara" description="Berikan informasi tentang penyelenggara kompetisi ini agar peserta dapat mengenal lebih dekat.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT SIDE */}
        <div className="space-y-5">
          <FormInput
            label="Nama Penyelenggara"
            placeholder="Masukkan nama organisasi / komunitas"
            value={formData.organizerName}
            onChange={(e) =>
              handleChange(
                "organizerName",
                e.target.value
              )
            }
            required
          />

          <FormInput
            label="Email Kontak"
            type="email"
            placeholder="contoh@email.com"
            value={formData.organizerEmail}
            onChange={(e) =>
              handleChange(
                "organizerEmail",
                e.target.value
              )
            }
          />

          <FormInput
            label="Nomor WhatsApp"
            placeholder="08xxxxxxxxxx"
            value={formData.organizerWhatsapp}
            onChange={(e) =>
              handleChange(
                "organizerWhatsapp",
                e.target.value
              )
            }
          />

          <FormInput
            label="Website"
            placeholder="https://website.com"
            value={formData.organizerWebsite}
            onChange={(e) =>
              handleChange(
                "organizerWebsite",
                e.target.value
              )
            }
          />

          <FormInput
            label="Instagram"
            placeholder="@username"
            value={formData.organizerInstagram}
            onChange={(e) =>
              handleChange(
                "organizerInstagram",
                e.target.value
              )
            }
          />

          <FormTextarea
            label="Deskripsi Penyelenggara"
            placeholder="Ceritakan tentang organisasi atau komunitas penyelenggara"
            value={formData.organizerDescription}
            onChange={(e) =>
              handleChange(
                "organizerDescription",
                e.target.value
              )
            }
            rows={4}
          />
        </div>

        {/* RIGHT SIDE */}
        <div>
          <ImageUploader
            label="Logo Penyelenggara"
            image={formData.organizerLogo}
            onChange={(image) =>
              handleChange(
                "organizerLogo",
                image
              )
            }
          />
        </div>
      </div>
    </SectionCard>
  );
}