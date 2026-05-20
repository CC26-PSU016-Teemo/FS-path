import { useRef } from "react";

export default function ImageUploader({
  label,
  image,
  onChange,
}) {

  const fileInputRef =
    useRef(null);

  const handleImageChange = (e) => {

    const file =
      e.target.files?.[0];

    if (!file) return;

    // kirim FILE asli
    onChange(file);
  };

  const handleClick = () => {

    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">

      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <div
        onClick={handleClick}
        className="
          flex h-[320px] w-full cursor-pointer
          items-center justify-center
          overflow-hidden rounded-2xl
          border-2 border-dashed border-gray-300
          bg-gray-50
          transition
          hover:border-green-500
          hover:bg-green-50
        "
      >

        {image ? (

          <img
            src={
              typeof image === "string"
                ? image
                : URL.createObjectURL(image)
            }
            alt="Preview"
            className="h-full w-full object-cover"
          />

        ) : (

          <div className="text-center">

            <p className="text-lg font-medium text-gray-700">
              Upload Gambar
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Klik untuk memilih gambar
            </p>

          </div>
        )}

      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        className="hidden"
      />

    </div>
  );
}