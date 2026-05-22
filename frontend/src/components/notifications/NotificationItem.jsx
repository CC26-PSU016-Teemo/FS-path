export default function NotificationItem({ title, description, time, unread = false, actionText = "View", onClick, }) {

  return (

    <div
      onClick={onClick}
      className={`px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer ${unread ? "bg-blue-50/40" : ""}`}
    >

      <div className="flex items-start gap-3">

        {/* Icon */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${unread ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-500"}`}>

          🔔

        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">

          {/* Title */}
          <p className="text-sm font-medium text-gray-800 leading-relaxed">

            {title}

          </p>

          {/* Description */}
          {description && (

            <p className="text-sm text-gray-500 mt-1 line-clamp-2">

              {description}

            </p>

          )}

          {/* Bottom */}
          <div className="flex items-center justify-between mt-3">

            <span className="text-xs text-gray-400">

              {time}

            </span>

            <button className="text-xs font-medium text-blue-600 hover:text-blue-700 transition">

              {actionText}

            </button>

          </div>

        </div>

        {/* Unread Dot */}
        {unread && (

          <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />

        )}

      </div>

    </div>

  );

}