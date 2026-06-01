export const formatCurrency = (
  value,
  currency = "IDR"
) => {

  // =========================
  // Invalid Value
  // =========================

  if (
    value === null ||
    value === undefined
  ) {

    return "-";

  }

  // =========================
  // USD
  // =========================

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

  // =========================
  // IDR
  // =========================

  return new Intl.NumberFormat(
    "id-ID",
    {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }
  ).format(value);

};