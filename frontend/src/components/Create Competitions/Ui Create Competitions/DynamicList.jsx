export default function DynamicList({
  label,
  items = [],
  setItems,
  placeholder = "Masukkan item",
  addButtonText = "Tambah Item",
}) {
  const handleChange = (index, value) => {
    const updatedItems = [...items];

    updatedItems[index] = value;

    setItems(updatedItems);
  };

  const addItem = () => {
    setItems([...items, ""]);
  };

  const removeItem = (index) => {
    const updatedItems = items.filter(
      (_, i) => i !== index
    );

    setItems(updatedItems);
  };

  return (
    <div className="space-y-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {items.map((item, index) => (
        <div
          key={index}
          className="flex items-start gap-3"
        >
          <textarea
            value={item}
            onChange={(e) =>
              handleChange(
                index,
                e.target.value
              )
            }
            placeholder={`${placeholder} ${
              index + 1
            }`}
            rows={2}
            className="
              w-full rounded-xl border border-gray-300
              p-3
              outline-none
              transition
              resize-none
              focus:border-green-500
              focus:ring-2 focus:ring-green-500/20
            "
          />

          <button
            type="button"
            onClick={() =>
              removeItem(index)
            }
            className="
              rounded-xl bg-red-500
              px-4 py-2
              text-white
              transition
              hover:bg-red-600
            "
          >
            Hapus
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={addItem}
        className="
          rounded-xl bg-green-600
          px-5 py-3
          text-white
          transition
          hover:bg-green-700
        "
      >
        + {addButtonText}
      </button>
    </div>
  );
}