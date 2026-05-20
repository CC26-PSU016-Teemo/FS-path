export default function ExperienceCard({
  role,
  company,
  startDate,
  endDate,
  description,
}) {

  const formattedPeriod =
    `${new Date(startDate)
      .toLocaleDateString(
        "id-ID",
        {
          month: "short",
          year: "numeric",
        }
      )} - ${
        endDate
          ? new Date(endDate)
              .toLocaleDateString(
                "id-ID",
                {
                  month: "short",
                  year: "numeric",
                }
              )
          : "Present"
      }`;

  return (

    <div className="relative pl-6 pb-8 border-l border-gray-200">

      {/* Dot */}
      <div className="absolute -left-[7px] top-1 w-3 h-3 rounded-full bg-blue-500" />

      <h3 className="font-semibold text-gray-800">
        {role}
      </h3>

      <p className="text-sm text-gray-500">
        {company}
      </p>

      <p className="text-xs text-gray-400 mt-1">
        {formattedPeriod}
      </p>

      <p className="text-sm text-gray-600 mt-3 leading-relaxed">
        {description}
      </p>

    </div>

  );
}