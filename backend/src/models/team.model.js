import mongoose from "mongoose";

const teamSchema =
  new mongoose.Schema(
    {

      competition: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref:
          "Competition",

        required: true,
      },

      captain: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref:
          "User",

        required: true,
      },

      members: {
        type: [
          {
            type:
              mongoose.Schema.Types.ObjectId,

            ref:
              "User",
          },
        ],
        default: [],
      },

      teamName: {
        type: String,

        required: true,

        trim: true,

        maxlength: 50,
      },

      description: {
        type: String,

        required: true,

        maxlength: 300,
      },

      maxMembers: {
        type: Number,

        required: true,

        min: 2,

        max: 100,
      },

      requiredSkills: {
        type: [String],
        default: [],
      },

      teamImage: {
        type: String,
      },

    },
    {
      timestamps: true,
    }
  );

const Team =
  mongoose.model(
    "Team",
    teamSchema
  );

export default Team;