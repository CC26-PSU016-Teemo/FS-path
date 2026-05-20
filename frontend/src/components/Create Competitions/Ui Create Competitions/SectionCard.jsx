export default function SectionCard({
  title,
  description,
  children,
  className = "",
}) {
  return (
    <section
      className={`
        rounded-2xl
        border border-gray-200
        bg-white
        p-6
        shadow-sm
        ${className}
      `}
    >
      {(title || description) && (
        <div className="mb-6">
          {title && (
            <h2 className="text-xl font-semibold text-gray-800">
              {title}
            </h2>
          )}

          {description && (
            <p className="mt-2 text-sm text-gray-500">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="space-y-5">
        {children}
      </div>
    </section>
  );
}