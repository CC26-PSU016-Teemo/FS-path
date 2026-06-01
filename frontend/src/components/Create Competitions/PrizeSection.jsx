import SectionCard from "./Ui Create Competitions/SectionCard";

export default function PrizeSection({
  formData,
  setFormData,
}) {

  const handleChange = (field, value) => {

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

  };

  // =========================
  // Currency Helpers
  // =========================

  const currency =
    formData.currency || "IDR";

  const currencySymbol =
    currency === "USD"
      ? "$"
      : "Rp";

  const feePlaceholder =
    currency === "USD"
      ? "50"
      : "50000";

  const prizePlaceholder =
    currency === "USD"
      ? "10000"
      : "100000000";

  // =========================
  // Currency Formatter
  // =========================

  const formatCurrency = (value) => {

    if (!value || value <= 0) {

      return "Gratis";

    }

    if (currency === "USD") {

      return new Intl.NumberFormat(
        "en-US",
        {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }
      ).format(value);

    }

    return new Intl.NumberFormat(
      "id-ID",
      {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }
    ).format(value);

  };

  // =========================

  return (

    <SectionCard
      title="Biaya & Hadiah"
      description="Atur biaya pendaftaran dan hadiah kompetisi agar peserta memahami benefit yang akan didapat."
    >

      <div className="space-y-6">

        {/* ========================= */}
        {/* Currency */}
        {/* ========================= */}

        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Mata Uang

          </label>

          <select
            value={currency}
            onChange={(e) =>
              handleChange(
                "currency",
                e.target.value
              )
            }
            className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-white outline-none transition focus:ring-2 focus:ring-blue-200"
          >

            <option value="IDR">

              IDR (Rp)

            </option>

            <option value="USD">

              USD ($)

            </option>

          </select>

        </div>

        {/* ========================= */}
        {/* Registration Fee */}
        {/* ========================= */}

        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Biaya Pendaftaran

          </label>

          <div className="relative">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">

              {currencySymbol}

            </span>

            <input
              type="number"
              min={0}
              placeholder={feePlaceholder}
              value={formData.registrationFee}
              onChange={(e) =>
                handleChange(
                  "registrationFee",
                  Number(e.target.value) || 0
                )
              }
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 bg-white outline-none transition focus:ring-2 focus:ring-blue-200"
            />

          </div>

          <p className="text-sm text-gray-500 mt-2">

            Preview:
            {" "}
            {formatCurrency(
              formData.registrationFee
            )}

          </p>

          <p className="text-xs text-gray-400 mt-1">

            Isi 0 jika kompetisi gratis.

          </p>

        </div>

        {/* ========================= */}
        {/* Prize Pool */}
        {/* ========================= */}

        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Total Prize Pool

          </label>

          <div className="relative">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">

              {currencySymbol}

            </span>

            <input
              type="number"
              min={0}
              placeholder={prizePlaceholder}
              value={formData.prizePool}
              onChange={(e) =>
                handleChange(
                  "prizePool",
                  Number(e.target.value) || 0
                )
              }
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 bg-white outline-none transition focus:ring-2 focus:ring-blue-200"
              required
            />

          </div>

          <p className="text-sm text-gray-500 mt-2">

            Preview:
            {" "}
            {formatCurrency(
              formData.prizePool
            )}

          </p>

        </div>

        {/* ========================= */}
        {/* Prize Details */}
        {/* ========================= */}

        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Detail Hadiah

          </label>

          <textarea
            rows={7}
            value={formData.prizeDetails}
            onChange={(e) =>
              handleChange(
                "prizeDetails",
                e.target.value
              )
            }
            placeholder={`🏆 Juara 1
${currencySymbol} 70.000.000 + Trophy + Sertifikat

🥈 Juara 2
${currencySymbol} 20.000.000 + Sertifikat

🥉 Juara 3
${currencySymbol} 10.000.000`}
            className="w-full px-4 py-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-700 leading-relaxed placeholder:text-gray-400 outline-none resize-none transition focus:ring-2 focus:ring-blue-200 focus:bg-white"
          />

          <div className="mt-3 p-4 rounded-2xl bg-blue-50 border border-blue-100">

            <p className="text-sm font-medium text-blue-800 mb-1">

              Tips

            </p>

            <p className="text-xs text-blue-700 leading-relaxed">

              Jelaskan hadiah utama, sertifikat, trophy,
              merchandise, mentoring, uang tunai,
              internship, atau benefit lain agar
              kompetisi terlihat lebih menarik.

            </p>

          </div>

        </div>

      </div>

    </SectionCard>

  );

}