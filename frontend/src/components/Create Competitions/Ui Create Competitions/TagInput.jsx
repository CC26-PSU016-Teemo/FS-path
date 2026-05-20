import { useState } from "react";

export default function TagInput({
  label,
  tags = [],
  setTags,
  placeholder = "Tambah tag",
  maxTags = 10,
}) {
  const [inputValue, setInputValue] =
    useState("");

  const addTag = () => {
    const trimmedValue =
      inputValue.trim();

    if (
      !trimmedValue ||
      tags.includes(trimmedValue) ||
      tags.length >= maxTags
    ) {
      return;
    }

    setTags([...tags, trimmedValue]);
    setInputValue("");
  };

  const removeTag = (tagToRemove) => {
    setTags(
      tags.filter(
        (tag) => tag !== tagToRemove
      )
    );
  };

  const handleKeyDown = (e) => {
    if (
      e.key === "Enter" ||
      e.key === ","
    ) {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <div
        className="
          rounded-xl border border-gray-300
          p-3
          focus-within:border-green-500
          focus-within:ring-2 focus-within:ring-green-500/20
        "
      >
        <div className="flex flex-wrap gap-2 mb-3">
          {tags.map((tag, index) => (
            <div
              key={index}
              className="
                flex items-center gap-2
                rounded-full
                bg-green-100
                px-3 py-1
                text-sm text-green-700
              "
            >
              <span>{tag}</span>

              <button
                type="button"
                onClick={() =>
                  removeTag(tag)
                }
                className="font-bold hover:text-red-500"
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <input
          type="text"
          value={inputValue}
          onChange={(e) =>
            setInputValue(e.target.value)
          }
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="
            w-full bg-transparent
            outline-none
            placeholder:text-gray-400
          "
        />
      </div>

      <p className="text-xs text-gray-500">
        Tekan Enter atau koma untuk
        menambahkan tag.
      </p>
    </div>
  );
}