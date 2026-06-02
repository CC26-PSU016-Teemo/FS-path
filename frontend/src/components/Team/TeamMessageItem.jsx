function TeamMessageItem({ message }) {

  const isMine =
    message.isMine;

  return (

    <div
      className={`flex ${
        isMine
          ? "justify-end"
          : "justify-start"
      }`}
    >

      <div
        className={`max-w-[75%] rounded-3xl px-5 py-4 shadow-sm ${
          isMine
            ? "bg-indigo-600 text-white rounded-br-md"
            : "bg-white border border-gray-200 text-slate-800 rounded-bl-md"
        }`}
      >

        {/* Sender */}

        <div className="flex items-center justify-between gap-4 mb-2">

          <h3
            className={`text-sm font-semibold ${
              isMine
                ? "text-white/90"
                : "text-slate-800"
            }`}
          >

            {
              message.sender
            }

          </h3>

          <span
            className={`text-xs ${
              isMine
                ? "text-white/70"
                : "text-slate-400"
            }`}
          >

            {
              message.time
            }

          </span>

        </div>

        {/* Message */}

        <p
          className={`text-sm leading-relaxed break-words whitespace-pre-wrap ${
            isMine
              ? "text-white/90"
              : "text-slate-600"
          }`}
        >

          {
            message.text
          }

        </p>

      </div>

    </div>

  );

}

export default TeamMessageItem;