import SectionCard from "./Ui Create Competitions/SectionCard";

import FormInput from "./Ui Create Competitions/FormInput";

import FormTextarea from "./Ui Create Competitions/FormTextarea";

export default function PrizeSection({

  formData,

  setFormData,

}) {

  const handleChange =
    (field, value) => {

      setFormData((prev) => ({

        ...prev,

        [field]: value,

      }));

    };

  // =========================
  // Currency Symbol
  // =========================

  const currencySymbol =
    formData.currency === "USD"
      ? "$"
      : "Rp";

  // =========================

  return (

    <SectionCard
      title="Biaya & Hadiah"
      description="Silakan tentukan biaya pendaftaran dan detail hadiah untuk kompetisi ini."
    >

      <div className="space-y-5">

        {/* Currency */}
        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Mata Uang

          </label>

          <select
            value={
              formData.currency ||
              "IDR"
            }
            onChange={(e) =>
              handleChange(
                "currency",
                e.target.value
              )
            }
            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200"
          >

            <option value="IDR">
              IDR (Rp)
            </option>

            <option value="USD">
              USD ($)
            </option>

          </select>

        </div>

        {/* Registration Fee */}
        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Biaya Pendaftaran

          </label>

          <div className="relative">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">

              {currencySymbol}

            </span>

            <input
              type="number"
              placeholder={
                formData.currency === "USD"
                  ? "50"
                  : "50000"
              }
              value={
                formData.registrationFee
              }
              onChange={(e) =>
                handleChange(
                  "registrationFee",
                  e.target.value
                )
              }
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200"
            />

          </div>

        </div>

        {/* Prize Pool */}
        <div>

          <label className="block text-sm font-medium text-gray-700 mb-2">

            Total Prize Pool

          </label>

          <div className="relative">

            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm">

              {currencySymbol}

            </span>

            <input
              type="number"
              placeholder={
                formData.currency === "USD"
                  ? "10000"
                  : "100000000"
              }
              value={
                formData.prizePool
              }
              onChange={(e) =>
                handleChange(
                  "prizePool",
                  e.target.value
                )
              }
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200"
              required
            />

          </div>

        </div>

        {/* Prize Details */}
        <FormTextarea
          label="Detail Hadiah"
          placeholder={`Contoh:
Juara 1: ${currencySymbol} 70.000.000 + Trophy
Juara 2: ${currencySymbol} 20.000.000 + Sertifikat
Juara 3: ${currencySymbol} 10.000.000`}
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