export default function FormSelect({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Pilih opsi",
  required = false,
  disabled = false,
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}

          {required && (
            <span className="ml-1 text-red-500">
              *
            </span>
          )}
        </label>
      )}

      <select
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`
          w-full rounded-xl border border-gray-300
          bg-white
          px-4 py-3
          outline-none
          transition
          focus:border-green-500
          focus:ring-2 focus:ring-green-500/20
          disabled:cursor-not-allowed
          disabled:bg-gray-100
          disabled:text-gray-500
        `}
      >
        <option value="">
          {placeholder}
        </option>

        {options.map((option, index) => {
          if (typeof option === "string") {
            return (
              <option
                key={index}
                value={option}
              >
                {option}
              </option>
            );
          }

          return (
            <option
              key={index}
              value={option.value}
            >
              {option.label}
            </option>
          );
        })}
      </select>
    </div>
  );
}