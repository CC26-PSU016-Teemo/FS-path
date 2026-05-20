export default function FormTextarea({
  label,
  placeholder = "",
  value,
  onChange,
  rows = 4,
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

      <textarea
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        rows={rows}
        required={required}
        disabled={disabled}
        className={`
          w-full rounded-xl border border-gray-300
          px-4 py-3
          outline-none
          transition
          resize-none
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