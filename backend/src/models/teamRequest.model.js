import mongoose from "mongoose";

const teamRequestSchema =
  new mongoose.Schema(
    {

      team: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref:
          "Team",

        required: true,
      },

      sender: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref:
          "User",

        required: true,
      },

      status: {
        type: String,

        enum: [
          "pending",
          "accepted",
          "rejected",
        ],

        default:
          "pending",
      },

    },
    {
      timestamps: true,
    }
  );

const TeamRequest =
  mongoose.model(
    "TeamRequest",
    teamRequestSchema
  );

export default TeamRequest;