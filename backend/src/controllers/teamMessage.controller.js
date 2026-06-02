import TeamMessage from "../models/teamMessage.model.js";
import { io } from "../server.js"
import Team from "../models/team.model.js";

// =========================
// Get Team Messages
// =========================

export const getTeamMessages =
  async (req, res) => {

    try {

      const { teamId } =
        req.params;

      const team =
        await Team.findById(
          teamId
        );

      if (!team) {

        return res.status(404).json({

          message:
            "Team not found",

        });

      }

      const messages =
        await TeamMessage.find({

          team:
            teamId,

          isDeleted:
            false,

        })

          .populate(
            "sender",
            "fullName username profilePicture"
          )

          .populate(
            "replyTo"
          )

          .sort({
            createdAt: 1,
          });

      res.status(200).json({

        messages,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          error.message,

      });

    }

  };

// =========================
// Send Team Message
// =========================

export const sendTeamMessage =
  async (req, res) => {

    try {

      const { teamId } =
        req.params;

      const {
        text,
        replyTo,
      } = req.body;

      const team =
        await Team.findById(
          teamId
        );

      if (!team) {

        return res.status(404).json({

          message:
            "Team not found",

        });

      }
      // =========================
      // Current User
      // =========================

      const currentUserId =
        (
          req.user._id ||
          req.user.id
        ).toString();

      // =========================
      // Captain Check
      // =========================

      const isCaptain =
        team.captain
          .toString() ===
        currentUserId;

      // =========================
      // Member Check
      // =========================

      const isMember =
        team.members.some(
          (memberId) =>
            memberId.toString() ===
            currentUserId
        );

      // =========================
      // Authorization
      // =========================

      if (
        !isCaptain &&
        !isMember
      ) {

        return res.status(403)
          .json({
            message:
              "Anda bukan anggota team ini",
          });

      }

      if (
        !text?.trim()
      ) {

        return res.status(400).json({

          message:
            "Message text is required",

        });

      }

      const message =
        await TeamMessage.create({

          team:
            teamId,

          sender:
            currentUserId,

          text,

          replyTo:
            replyTo || null,

        });

      const populatedMessage =
        await TeamMessage.findById(
          message._id
        )

          .populate(
            "sender",
            "fullName username profilePicture"
          )

          .populate(
            "replyTo"
          );

      // =========================
      // Emit Socket Realtime
      // =========================

      io.to(teamId).emit(
        "receive-message",
        {

          id:
            populatedMessage._id,

          senderId:
            populatedMessage.sender._id,

          sender:
            populatedMessage.sender.fullName,

          text:
            populatedMessage.text,

          time:
            new Date(
              populatedMessage.createdAt
            ).toLocaleTimeString(
              [],
              {
                hour: "2-digit",
                minute: "2-digit",
              }
            ),

        }
      );

      res.status(201).json({

        message:
          populatedMessage,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          error.message,

      });

    }

  };

// =========================
// Delete Message
// =========================

export const deleteTeamMessage =
  async (req, res) => {

    try {

      const { id } =
        req.params;

      const message =
        await TeamMessage.findById(
          id
        );

      if (!message) {

        return res.status(404).json({

          message:
            "Message not found",

        });

      }

      if (
        message.sender.toString() !==
        req.user.id
      ) {

        return res.status(403).json({

          message:
            "Unauthorized",

        });

      }

      message.isDeleted =
        true;

      await message.save();

      res.status(200).json({

        message:
          "Message deleted",

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          error.message,

      });

    }

  };