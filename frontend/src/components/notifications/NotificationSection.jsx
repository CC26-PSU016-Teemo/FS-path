import NotificationItem
  from "./NotificationItem";

import NotificationFooter
  from "./NotificationFooter";

export default function NotificationSection({

  notifications = [],

  onClose,

}) {

  return (

    <div className="absolute right-0 mt-2 w-[380px] bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden z-50">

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
      <div className="max-h-[400px] overflow-y-auto">

        {notifications.length > 0 ? (

          notifications.map(
            (notification) => (

              <NotificationItem
                key={
                  notification.id
                }
                {...notification}
              />

            )
          )

        ) : (

          <div className="p-6 text-center text-sm text-gray-500">

            No notifications

          </div>

        )}

      </div>

      {/* Footer */}
      <NotificationFooter />

    </div>

  );

}