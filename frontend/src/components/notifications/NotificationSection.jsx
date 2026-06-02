import NotificationItem
  from "./NotificationItem";

import NotificationFooter
  from "./NotificationFooter";

export default function NotificationSection({

  requests = [],

  onClose,

  onAccept,

  onReject,

}) {

  return (

<div className=" fixed md:absolute top-16 md:top-auto right-1/2 md:right-0 translate-x-1/2 md:translate-x-0 md:mt-2 w-[95vw] sm:w-[380px] max-h-[75vh] bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden z-50
  "
>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">

        <h2 className="text-sm font-semibold text-gray-800">

          Notifications

        </h2>

        {/* Close */}
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-red-500 transition text-lg"
        >

          ✕

        </button>

      </div>

      {/* Notifications */}
      <div className="max-h-[70vh] overflow-y-auto">

        {requests.length > 0 ? (

          requests.map(
            (request) => (

              <NotificationItem
                key={
                  request._id
                }

                request={request}

                onAccept={
                  onAccept
                }

                onReject={
                  onReject
                }
              />

            )
          )

        ) : (

          <div className="p-6 text-center text-sm text-gray-500">

            Belum ada Notifikasi

          </div>

        )}

      </div>

      {/* Footer */}
      <NotificationFooter />

    </div>

  );

}