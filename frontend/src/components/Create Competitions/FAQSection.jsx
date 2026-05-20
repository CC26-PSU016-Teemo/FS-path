import SectionCard from "./Ui Create Competitions/SectionCard";

export default function FAQSection({
  formData,
  setFormData,
}) {
  const faqs = formData.faqs || [];

  const handleFAQChange = (
    index,
    field,
    value
  ) => {
    const updatedFaqs = [...faqs];

    updatedFaqs[index] = {
      ...updatedFaqs[index],
      [field]: value,
    };

    setFormData((prev) => ({
      ...prev,
      faqs: updatedFaqs,
    }));
  };

  const addFAQ = () => {
    setFormData((prev) => ({
      ...prev,
      faqs: [
        ...faqs,
        {
          question: "",
          answer: "",
        },
      ],
    }));
  };

  const removeFAQ = (index) => {
    const updatedFaqs = faqs.filter(
      (_, i) => i !== index
    );

    setFormData((prev) => ({
      ...prev,
      faqs: updatedFaqs,
    }));
  };

  return (
    <SectionCard title="Frequently Asked Questions" description="Tambahkan pertanyaan yang sering diajukan beserta jawabannya untuk membantu peserta memahami kompetisi ini.">
      <div className="space-y-5">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-200 p-5 space-y-4"
          >
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Pertanyaan
              </label>

              <input
                type="text"
                value={faq.question}
                onChange={(e) =>
                  handleFAQChange(
                    index,
                    "question",
                    e.target.value
                  )
                }
                placeholder={`Pertanyaan ${
                  index + 1
                }`}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Jawaban
              </label>

              <textarea
                value={faq.answer}
                onChange={(e) =>
                  handleFAQChange(
                    index,
                    "answer",
                    e.target.value
                  )
                }
                placeholder="Masukkan jawaban"
                rows={4}
                className="w-full rounded-xl border border-gray-300 p-4 outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <button
              type="button"
              onClick={() => removeFAQ(index)}
              className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
            >
              Hapus FAQ
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addFAQ}
          className="rounded-xl bg-green-600 px-5 py-3 text-white hover:bg-green-700"
        >
          + Tambah FAQ
        </button>
      </div>
    </SectionCard>
  );
}