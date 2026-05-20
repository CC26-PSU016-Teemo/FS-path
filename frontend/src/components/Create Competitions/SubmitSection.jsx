import SectionCard from "./Ui Create Competitions/SectionCard";

export default function SubmitSection({
  onCancel,
  onSubmit,
  isLoading,
}) {
  return (
    <SectionCard>
      <div className="flex flex-col sm:flex-row items-center justify-end gap-4">
        <button
          type="button"
          onClick={onCancel}
          className="w-full sm:w-auto rounded-xl border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
        >
          Batal
        </button>

        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading}
          className="w-full sm:w-auto rounded-xl bg-green-600 px-6 py-3 font-medium text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading
            ? "Membuat Kompetisi..."
            : "Buat Kompetisi"}
        </button>
      </div>
    </SectionCard>
  );
}