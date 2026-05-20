export default function FormInput({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  required = false,
  disabled = false,
  min,
  max,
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

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        min={min}
        max={max}
        className={`
          w-full rounded-xl border border-gray-300
          px-4 py-3
          outline-none
          transition
          focus:border-green-500
          focus:ring-2 focus:ring-green-500/20
          disabled:cursor-not-allowed
          disabled:bg-gray-100
          disabled:text-gray-500
        `}
      />
    </div>
  );
}