import mongoose from "mongoose";

const teamMessageSchema =
  new mongoose.Schema(
    {

      // =========================
      // Team Reference
      // =========================

      team: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref:
          "Team",

        required: true,

        index: true,
      },

      // =========================
      // Sender
      // =========================

      sender: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref:
          "User",

        required: true,
      },

      // =========================
      // Message Content
      // =========================

      text: {
        type: String,

        required: true,

        trim: true,

        maxlength: 2000,
      },

      // =========================
      // Attachments
      // =========================

      image: {
        type: String,

        default: null,
      },

      file: {
        type: String,

        default: null,
      },

      // =========================
      // Message State
      // =========================

      isEdited: {
        type: Boolean,

        default: false,
      },

      isDeleted: {
        type: Boolean,

        default: false,
      },

      // =========================
      // Reply System
      // =========================

      replyTo: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref:
          "TeamMessage",

        default: null,
      },

      // =========================
      // Read Status
      // =========================

      readBy: [
        {
          type:
            mongoose.Schema.Types.ObjectId,

          ref:
            "User",
        },
      ],

    },
    {
      timestamps: true,
    }
  );

// =========================
// Indexing
// =========================

teamMessageSchema.index({
  createdAt: -1,
});

const TeamMessage =
  mongoose.model(
    "TeamMessage",
    teamMessageSchema
  );

export default TeamMessage;