export default function NotificationItem({

  title,

  time,

  linkText = "View",

  unread = false,

}) {

  return (

    <div className={`px-4 py-3 border-b border-gray-100 hover:bg-gray-50 transition cursor-pointer ${unread ? "bg-blue-50/40" : ""}`}>

      <div className="flex items-start justify-between gap-3">

        {/* Content */}
        <div className="flex-1">

          <p className="text-sm text-gray-800 leading-relaxed">

            {title}

          </p>

          <div className="flex items-center justify-between mt-2">

            <span className="text-xs text-gray-400">

              {time}

            </span>

            <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">

              {linkText}

            </button>

          </div>

        </div>

        {/* Unread Dot */}
        {unread && (

          <div className="w-2 h-2 rounded-full bg-blue-500 mt-1" />

        )}

      </div>

    </div>

  );

}