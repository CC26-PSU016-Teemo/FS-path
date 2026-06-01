import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import socket from "../socket";

import Navbar from "../components/Navbar";

import TeamRoomHero from "../components/team/TeamRoomHero";

import TeamMembersCard from "../components/team/TeamMembersCard";

import TeamChatSection from "../components/team/TeamChatSection";

function TeamRoomPage() {

  const { id: teamId } =
    useParams();

  const navigate =
    useNavigate();

  // =========================
  // State
  // =========================

  const [team, setTeam] =
    useState(null);

  const [messages, setMessages] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  // =========================
  // Current User
  // =========================

  const currentUser =
    JSON.parse(
      localStorage.getItem(
        "user"
      )
    );

  // =========================
  // Fetch Workspace
  // =========================

  useEffect(() => {

    const fetchWorkspace =
      async () => {

        try {

          const token =
            localStorage.getItem(
              "token"
            );

          // =========================
          // Fetch Team
          // =========================

          const teamResponse =
            await fetch(
              `http://localhost:5000/api/team/${teamId}`,
              {

                headers: {

                  Authorization:
                    `Bearer ${token}`,

                },

              }
            );

          const teamResult =
            await teamResponse.json();

          if (!teamResponse.ok) {

            throw new Error(
              teamResult.message ||
              "Failed fetch team"
            );

          }

          setTeam(
            teamResult.team
          );

          // =========================
          // Fetch Messages
          // =========================

          const messageResponse =
            await fetch(
              `http://localhost:5000/api/team-message/${teamId}`,
              {

                headers: {

                  Authorization:
                    `Bearer ${token}`,

                },

              }
            );

          const messageResult =
            await messageResponse.json();

          if (!messageResponse.ok) {

            throw new Error(
              messageResult.message ||
              "Failed fetch messages"
            );

          }

          const formattedMessages =
            messageResult.messages.map(
              (message) => ({

                id:
                  message._id,

                sender:
                  message.sender?.fullName,

                text:
                  message.text,

                time:
                  new Date(
                    message.createdAt
                  ).toLocaleTimeString(
                    [],
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  ),

                isMine:
                  message.sender?._id ===
                  currentUser?.id,

              })
            );

          setMessages(
            formattedMessages
          );

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    fetchWorkspace();

  }, [teamId]);

  // =========================
  // Socket Room
  // =========================

  useEffect(() => {

    if (!teamId) {

      return;

    }

    // =========================
    // Join Room
    // =========================

    socket.emit(
      "join-team",
      teamId
    );

    // =========================
    // Receive Realtime Message
    // =========================

    const handleReceiveMessage =
      (message) => {

        const formattedMessage = {

          ...message,

          isMine:
            message.senderId ===
            currentUser?.id,

        };

        setMessages(
          (prevMessages) => [
            ...prevMessages,
            formattedMessage,
          ]
        );

      };

    socket.on(
      "receive-message",
      handleReceiveMessage
    );

    return () => {

      socket.off(
        "receive-message",
        handleReceiveMessage
      );

    };

  }, [teamId]);

  // =========================
  // Send Message
  // =========================

  const handleSendMessage =
    async (text) => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `http://localhost:5000/api/team-message/${teamId}`,
            {

              method: "POST",

              headers: {

                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,

              },

              body: JSON.stringify({
                text,
              }),

            }
          );

        const result =
          await response.json();

        if (!response.ok) {

          throw new Error(
            result.message ||
            "Failed send message"
          );

        }

      } catch (error) {

        console.log(error);

      }

    };

  // =========================
  // Delete Team
  // =========================

  const handleDeleteTeam =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `http://localhost:5000/api/team/${teamId}`,
            {

              method: "DELETE",

              headers: {

                Authorization:
                  `Bearer ${token}`,

              },

            }
          );

        const result =
          await response.json();

        if (!response.ok) {

          throw new Error(
            result.message ||
            "Failed delete team"
          );

        }

        alert(
          "Team berhasil dihapus"
        );

        navigate("/dashboard");

      } catch (error) {

        console.log(error);

        alert(error.message);

      }

    };

  // =========================
  // Kick Member
  // =========================

  const handleKickMember =
    async (memberId) => {

      const confirmKick =
        window.confirm(
          "Yakin ingin mengeluarkan anggota ini?"
        );

      if (!confirmKick) {

        return;

      }

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `http://localhost:5000/api/team/kick/${teamId}/${memberId}`,
            {

              method: "PATCH",

              headers: {

                Authorization:
                  `Bearer ${token}`,

              },

            }
          );

        const result =
          await response.json();

        if (!response.ok) {

          throw new Error(
            result.message ||
            "Failed kick member"
          );

        }

        // =========================
        // Update Local State
        // =========================

        setTeam((prev) => ({

          ...prev,

          members:
            prev.members.filter(
              (member) =>
                member._id !==
                memberId
            ),

        }));

        alert(
          "Anggota berhasil dikeluarkan"
        );

      } catch (error) {

        console.log(error);

        alert(error.message);

      }

    };

  // =========================
  // Loading State
  // =========================

  if (loading) {

    return (

      <div className="min-h-screen bg-slate-50">

        <Navbar />

        <div className="max-w-5xl mx-auto px-6 py-24 text-center">

          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-6" />

          <h2 className="text-2xl font-bold text-slate-800">

            Memuat Team Workspace...

          </h2>

          <p className="text-slate-500 mt-3">

            Sedang mengambil data team dan chat

          </p>

        </div>

      </div>

    );

  }

  // =========================
  // Team Not Found
  // =========================

  if (!team) {

    return (

      <div className="min-h-screen bg-slate-50">

        <Navbar />

        <div className="max-w-4xl mx-auto px-6 py-24 text-center">

          <h2 className="text-3xl font-bold text-slate-800">

            Team Tidak Ditemukan

          </h2>

          <p className="text-slate-500 mt-3">

            Team mungkin telah dihapus atau tidak tersedia.

          </p>

        </div>

      </div>

    );

  }

  // =========================
  // Captain Check
  // =========================

  const isCaptain =
    currentUser?.id ===
    team.captain?._id;

  // =========================
  // Leave Team
  // =========================

  const handleLeaveTeam =
    async () => {

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            `http://localhost:5000/api/team/leave/${teamId}`,
            {

              method: "PATCH",

              headers: {

                Authorization:
                  `Bearer ${token}`,

              },

            }
          );

        const result =
          await response.json();

        if (!response.ok) {

          throw new Error(
            result.message ||
            "Failed leave team"
          );

        }

        alert(
          "Berhasil keluar dari team"
        );

        navigate("/dashboard");

      } catch (error) {

        console.log(error);

        alert(error.message);

      }

    };

  // =========================
  // Render
  // =========================

  return (

    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}

      <Navbar />

      {/* Hero */}

      <TeamRoomHero
        team={team}
        isCaptain={isCaptain}
        onDeleteTeam={handleDeleteTeam}
        onLeaveTeam={handleLeaveTeam}
      />

      {/* Main Layout */}

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Sidebar */}

        <div className="space-y-6">

          <TeamMembersCard
            team={team}
            currentUser={currentUser}
            onKickMember={handleKickMember}
          />

        </div>

        {/* Chat */}

        <div className="xl:col-span-2">

          <TeamChatSection
            messages={messages}
            onSendMessage={handleSendMessage}
          />

        </div>

      </div>

    </div>

  );

}

export default TeamRoomPage;