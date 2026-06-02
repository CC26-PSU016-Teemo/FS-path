import FormInput from "./Ui Create Competitions/FormInput";
import FormTextarea from "./Ui Create Competitions/FormTextarea";
import FormSelect from "./Ui Create Competitions/FormSelect";
import TagInput from "./Ui Create Competitions/TagInput";
import ImageUploader from "./Ui Create Competitions/ImageUploader";
import SectionCard from "./Ui Create Competitions/SectionCard";

import competitionCategories from "../../utils/competitionCategories";

// =========================
// Academic Level Options
// =========================

const academicLevelOptions = ["TK", "SD", "SMP", "SMA", "Mahasiswa", "Umum", ];

// =========================
// Competition Mode Options
// =========================

const competitionModeOptions = ["online", "offline", "online & offline"];

export default function BasicInfoSection({ formData, setFormData, }) {

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (

    <SectionCard title="Informasi Dasar">

      <div className="
        grid grid-cols-1
        lg:grid-cols-2
        gap-6
      ">

        {/* LEFT SIDE */}

        <div className="space-y-5">

          {/* ========================= */}
          {/* Title */}
          {/* ========================= */}

          <FormInput
            label="Judul Kompetisi"
            placeholder="Masukkan judul kompetisi"
            value={formData.title}
            onChange={(e) =>
              handleChange(
                "title",
                e.target.value
              )
            }
            required
          />

          {/* ========================= */}
          {/* Category */}
          {/* ========================= */}

          <FormSelect
            label="Kategori"
            value={formData.category}
            options={competitionCategories}
            placeholder="Pilih kategori"
            onChange={(e) =>
              handleChange(
                "category",
                e.target.value
              )
            }
            required
          />

          {/* ========================= */}
          {/* Academic Level */}
          {/* ========================= */}

          <FormSelect
            label="Jenjang Pendidikan"
            value={formData.academicLevel}
            options={academicLevelOptions}
            placeholder="Pilih jenjang pendidikan"
            onChange={(e) =>
              handleChange(
                "academicLevel",
                e.target.value
              )
            }
            required
          />

          {/* ========================= */}
          {/* Competition Mode */}
          {/* ========================= */}

          <FormSelect
            label="Mode Kompetisi"
            value={formData.competitionMode}
            options={competitionModeOptions}
            placeholder="Pilih mode kompetisi"
            onChange={(e) =>
              handleChange(
                "competitionMode",
                e.target.value
              )
            }
            required
          />

          {/* ========================= */}
          {/* Description */}
          {/* ========================= */}

          <FormTextarea
            label="Deskripsi"
            placeholder="Jelaskan detail kompetisi"
            value={formData.description}
            onChange={(e) =>
              handleChange(
                "description",
                e.target.value
              )
            }
            rows={6}
            required
          />

          {/* <TagInput
            label="Tags"
            tags={formData.tags}
            setTags={(tags) =>
              handleChange("tags", tags)
            }
            placeholder="Tambah tag"
          /> */}

        </div>

        {/* RIGHT SIDE */}

        <div>

          <ImageUploader
            label="Banner Kompetisi"
            image={formData.image}
            onChange={(image) =>
              handleChange(
                "image",
                image
              )
            }
          />

        </div>

      </div>

    </SectionCard>

  );

}