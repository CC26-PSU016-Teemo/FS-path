import { useState } from "react";

export default function ExperienceModal({
  open,
  onClose,
  onSave,
}) {

  const [role, setRole] =
    useState("");

  const [company, setCompany] =
    useState("");

  const [
    description,
    setDescription
  ] = useState("");

  const [startDate, setStartDate]
    = useState("");

  const [endDate, setEndDate]
    = useState("");

  if (!open) return null;

  const handleSubmit = () => {

    if (!role || !company)
      return;

    onSave({
      role,
      company,
      startDate,
      endDate,
      description,
    });

    setRole("");
    setCompany("");
    setDescription("");
    setStartDate("");
    setEndDate("");

  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">

      <div className="bg-white rounded-2xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
        <h3 className="text-xl font-semibold mb-5">
          Add Experience
        </h3>

        <div className="space-y-4">

          <input
            type="text"
            placeholder="Role"
            value={role}
            onChange={(e) =>
              setRole(
                e.target.value
              )
            }
            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200"
          />

          <input
            type="text"
            placeholder="Company"
            value={company}
            onChange={(e) =>
              setCompany(
                e.target.value
              )
            }
            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200"
          />

          <div className="space-y-2">
            <label className="text-sm ml-2 font-medium text-gray-700">
              Start Date
            </label>

            <input
              type="date"
              value={startDate}
              onChange={(e) =>
                setStartDate(
                  e.target.value
                )
              }
              className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200"
            />

          </div>

          <div className="space-y-2">
            <div className="ml-2">
              <label className="text-sm font-medium text-gray-700">
                End Date
              </label>
              <p className="text-sm text-gray-500">
                Kosongkan jika masih bekerja
              </p>
            </div>
            <input
              type="date"
              value={endDate}
              onChange={(e) =>
                setEndDate(
                  e.target.value
                )
              }
              className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200"
            />

          </div>

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) =>
              setDescription(
                e.target.value
              )
            }
            rows={4}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-200 resize-none"
          />

        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 mt-6">

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-white bg-blue-500 rounded-xl hover:bg-blue-600"
          >
            Save
          </button>

        </div>

      </div>

    </div>

  );
}