import {
  useState,
} from "react";

import {
  Send,
  Paperclip,
  Smile,
} from "lucide-react";

function TeamChatInput({
  onSendMessage,
}) {

  const [message, setMessage] =
    useState("");

  // =========================
  // Handle Send
  // =========================

  const handleSend =
    async () => {

      if (
        !message.trim()
      ) return;

      await onSendMessage(
        message
      );

      setMessage("");
    };

  // =========================
  // Enter Submit
  // =========================

  const handleKeyDown =
    (e) => {

      if (
        e.key === "Enter" &&
        !e.shiftKey
      ) {

        e.preventDefault();

        handleSend();

      }

    };

  return (

    <div className="flex items-end gap-3">

      {/* Attachment */}

      <button className="w-12 h-12 rounded-2xl border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition">

        <Paperclip
          size={18}
          className="text-slate-600"
        />

      </button>

      {/* Input */}

      <div className="flex-1 relative">

        <textarea
          rows={1}
          value={message}
          onChange={(e) =>
            setMessage(
              e.target.value
            )
          }
          onKeyDown={
            handleKeyDown
          }
          placeholder="Tulis pesan untuk team..."
          className="w-full resize-none rounded-2xl border border-gray-200 px-5 py-4 pr-14 outline-none focus:ring-2 focus:ring-indigo-400 text-sm text-slate-700 placeholder:text-slate-400"
        />

        {/* Emoji */}

        <button className="absolute right-4 bottom-4 text-slate-400 hover:text-indigo-600 transition">

          <Smile size={18} />

        </button>

      </div>

      {/* Send */}

      <button
        onClick={
          handleSend
        }
        disabled={
          !message.trim()
        }
        className="w-14 h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition text-white flex items-center justify-center shadow-lg shadow-indigo-500/20"
      >

        <Send size={20} />

      </button>

    </div>

  );

}

export default TeamChatInput;