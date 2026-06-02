import TeamMessageItem from "./TeamMessageItem";

import TeamChatInput from "./TeamChatInput";

function TeamChatSection({ messages, onSendMessage }) {

  return (

    <div className="bg-white rounded-3xl border border-gray-200 shadow-sm h-[750px] flex flex-col overflow-hidden">

      {/* Header */}

      <div className="border-b border-gray-200 px-6 py-5 bg-white">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-xl font-bold text-slate-900">

              Team Workspace Chat

            </h2>

            <p className="text-sm text-slate-500 mt-1">

              Diskusi realtime team akan menggunakan Socket.IO nanti

            </p>

          </div>

          <div className="flex items-center gap-2">

            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>

            <span className="text-sm text-slate-500">

              Online

            </span>

          </div>

        </div>

      </div>

      {/* Messages */}

      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5 bg-slate-50">

        {
          messages.length > 0 ? (

            messages.map((message) => (

              <TeamMessageItem
                key={message.id}
                message={message}
              />

            ))

          ) : (

            <div className="h-full flex flex-col items-center justify-center text-center">

              <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center mb-5">

                💬

              </div>

              <h3 className="text-xl font-semibold text-slate-800">

                Belum Ada Pesan

              </h3>

              <p className="text-sm text-slate-500 mt-2 max-w-sm">

                Mulai diskusi bersama team untuk koordinasi kompetisi dan progress project.

              </p>

            </div>

          )
        }

      </div>

      {/* Input */}

      <div className="border-t border-gray-200 bg-white p-4">

        <TeamChatInput onSendMessage={onSendMessage} />

      </div>

    </div>

  );

}

export default TeamChatSection;