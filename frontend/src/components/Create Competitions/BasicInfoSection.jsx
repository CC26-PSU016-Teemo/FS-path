import FormInput from "./Ui Create Competitions/FormInput";
import FormTextarea from "./Ui Create Competitions/FormTextarea";
import FormSelect from "./Ui Create Competitions/FormSelect";
import TagInput from "./Ui Create Competitions/TagInput";
import ImageUploader from "./Ui Create Competitions/ImageUploader";
import SectionCard from "./Ui Create Competitions/SectionCard";
import competitionCategories from '../../utils/competitionCategories'

// const categoryOptions = [
//   "Web Development",
//   "Mobile Development",
//   "Cybersecurity",
//   "UI/UX",
//   "Machine Learning",
//   "Game Development",
// ];

export default function BasicInfoSection({ formData, setFormData, }) {
  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <SectionCard title="Informasi Dasar">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT SIDE */}
        <div className="space-y-5">
          <FormInput
            label="Judul Kompetisi"
            placeholder="Masukkan judul kompetisi"
            value={formData.title}
            onChange={(e) =>
              handleChange("title", e.target.value)
            }
            required
          />

          <FormSelect
            label="Kategori"
            value={formData.category}
            options={competitionCategories}
            placeholder="Pilih kategori"
            onChange={(e) =>
              handleChange("category", e.target.value)
            }
            required
          />

          <FormTextarea
            label="Deskripsi"
            placeholder="Jelaskan detail kompetisi"
            value={formData.description}
            onChange={(e) =>
              handleChange("description", e.target.value)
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
              handleChange("image", image)
            }
          />
        </div>
      </div>
    </SectionCard>
  );
}