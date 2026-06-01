import Team from "../models/team.model.js";

// =========================
// Create Team
// =========================

export const createTeam =
  async (req, res) => {

    try {

      const {
        competition,
        teamName,
        description,
        maxMembers,
        requiredSkills,
      } = req.body;

      // =========================
      // Validate
      // =========================

      if (
        !competition ||
        !teamName ||
        !description ||
        !maxMembers
      ) {

        return res.status(400).json({

          message:
            "Semua field wajib diisi",

        });

      }

      // =========================
      // Create Team
      // =========================

      const team =
        await Team.create({

          competition,

          captain:
            req.user.id,

          members: [
            req.user.id,
          ],

          teamName,

          description,

          maxMembers,

          requiredSkills:
            requiredSkills
              ? requiredSkills
                .split(",")
                .map((skill) =>
                  skill.trim()
                )
              : [],

        });

      res.status(201).json({

        message:
          "Team berhasil dibuat",

        team,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        error:
          error.message,

      });

    }

  };


// =========================
// Get Teams By Competition
// =========================

export const getTeamsByCompetition =
  async (req, res) => {

    try {

      const teams =
        await Team.find({
          competition:
            req.params.id,
        })

          .populate(
            "captain",
            "fullName username profilePicture"
          )

          .populate(
            "members",
            "fullName username profilePicture"
          )

          .sort({
            createdAt: -1,
          });

      res.status(200).json({

        teams,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        error:
          error.message,

      });

    }

  };

// =========================
// Delete Team
// =========================

export const deleteTeam =
  async (req, res) => {


    try {

      await Team.findByIdAndDelete(
        req.params.id
      );

      res.status(200).json({

        message:
          "Team berhasil dihapus",

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        error:
          error.message,

      });

    }


  };

// =========================
// Get All Team
// =========================
export const getAllTeams =
  async (req, res) => {


    try {

      const teams =
        await Team.find()

          .populate(
            "captain",
            "fullName username profilePicture"
          )

          .populate(
            "members",
            "fullName username profilePicture"
          )

          .populate(
            "competition",
            "title"
          )

          .sort({
            createdAt: -1,
          });

      res.status(200).json({

        teams,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        error:
          error.message,

      });

    }


  };

// =========================
// Join Team
// =========================

export const joinTeam =
  async (req, res) => {

    try {

      const team =
        await Team.findById(
          req.params.id
        );

      if (!team) {

        return res.status(404).json({

          message:
            "Team tidak ditemukan",

        });

      }

      // =========================
      // Check Full
      // =========================

      if (
        team.members.length >=
        team.maxMembers
      ) {

        return res.status(400).json({

          message:
            "Team sudah penuh",

        });

      }

      // =========================
      // Already Joined
      // =========================

      const alreadyMember =
        team.members.includes(
          req.user.id
        );

      if (alreadyMember) {

        return res.status(400).json({

          message:
            "Kamu sudah berada di team ini",

        });

      }

      // =========================
      // Join Team
      // =========================

      team.members.push(
        req.user.id
      );

      await team.save();

      res.status(200).json({

        message:
          "Berhasil bergabung ke team",

        team,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        error:
          error.message,

      });

    }

  };

// ===============
// Get Team
// ===============
export const getMyTeams =
  async (req, res) => {

    try {

      const teams =
        await Team.find({

          $or: [

            {
              captain:
                req.user.id,
            },

            {
              members:
                req.user.id,
            },

          ],

        })

          .populate(
            'competition',
            'title image category'
          )

          .populate(
            'captain',
            'fullName profilePicture'
          )

          .populate(
            'members',
            'fullName profilePicture'
          )

      res.status(200).json({
        teams,
      })

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      })

    }

  }

export const getTeamById =
  async (req, res) => {

    try {

      const team =
        await Team.findById(
          req.params.id
        )
          .populate(
            "captain",
            "fullName username profilePicture"
          )
          .populate(
            "members",
            "fullName username profilePicture"
          )
          .populate(
            "competition",
            "title"
          );

      if (!team) {

        return res.status(404)
          .json({
            message:
              "Team tidak ditemukan",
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
        team.captain?._id
          .toString() ===
        currentUserId;

      // =========================
      // Member Check
      // =========================

      const isMember =
        team.members.some(
          (member) =>
            member._id
              .toString() ===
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

      return res.status(200)
        .json({
          team,
        });

    } catch (error) {

      console.log(error);

      return res.status(500)
        .json({
          message:
            "Server error",
        });

    }

  };

export const deleteTeamByCaptain =
  async (req, res) => {

    try {

      // =========================
      // Find Team
      // =========================

      const team =
        await Team.findById(
          req.params.id
        );

      if (!team) {

        return res.status(404)
          .json({
            message:
              "Team tidak ditemukan",
          });

      }

      // =========================
      // Check Login User
      // =========================

      if (!req.user) {

        return res.status(401)
          .json({
            message:
              "Unauthorized",
          });

      }

      // =========================
      // Get User ID
      // =========================

      const userId =
        (
          req.user._id ||
          req.user.id
        ).toString();

      // =========================
      // Get Captain ID
      // =========================

      const captainId =
        team.captain.toString();

      // =========================
      // Validate Captain
      // =========================

      if (
        captainId !== userId
      ) {

        return res.status(403)
          .json({
            message:
              "Hanya captain yang dapat menghapus team",
          });

      }

      // =========================
      // Delete Team
      // =========================

      await Team.findByIdAndDelete(
        req.params.id
      );

      return res.status(200)
        .json({
          message:
            "Team berhasil dihapus",
        });

    } catch (error) {

      console.log(
        "DELETE TEAM ERROR:",
        error
      );

      return res.status(500)
        .json({
          message:
            "Server error",
          error:
            error.message,
        });

    }

  };

export const leaveTeam =
  async (req, res) => {

    try {

      const team =
        await Team.findById(
          req.params.id
        );

      if (!team) {

        return res.status(404)
          .json({
            message:
              "Team tidak ditemukan",
          });

      }

      // =========================
      // Captain Cannot Leave
      // =========================

      if (
        team.captain.toString() ===
        (
          req.user._id ||
          req.user.id
        ).toString()
      ) {

        return res.status(400)
          .json({
            message:
              "Captain tidak dapat keluar dari team",
          });

      }

      // =========================
      // Remove Member
      // =========================

      team.members =
        team.members.filter(
          (memberId) =>
            memberId.toString() !==
            (
              req.user._id ||
              req.user.id
            ).toString()
        );

      await team.save();

      return res.status(200)
        .json({
          message:
            "Berhasil keluar dari team",
        });

    } catch (error) {

      console.log(error);

      return res.status(500)
        .json({
          message:
            "Server error",
        });

    }

  };

export const kickMember =
  async (req, res) => {

    try {

      const {
        teamId,
        memberId,
      } = req.params;

      const team =
        await Team.findById(
          teamId
        );

      if (!team) {

        return res.status(404)
          .json({
            message:
              "Team tidak ditemukan",
          });

      }

      // =========================
      // Captain Validation
      // =========================

      const userId =
        (
          req.user._id ||
          req.user.id
        ).toString();

      if (
        team.captain.toString() !==
        userId
      ) {

        return res.status(403)
          .json({
            message:
              "Hanya captain yang dapat kick member",
          });

      }

      // =========================
      // Cannot Kick Captain
      // =========================

      if (
        memberId ===
        team.captain.toString()
      ) {

        return res.status(400)
          .json({
            message:
              "Captain tidak dapat dihapus",
          });

      }

      // =========================
      // Remove Member
      // =========================

      team.members =
        team.members.filter(
          (member) =>
            member.toString() !==
            memberId
        );

      await team.save();

      return res.status(200)
        .json({
          message:
            "Member berhasil dikeluarkan",
        });

    } catch (error) {

      console.log(error);

      return res.status(500)
        .json({
          message:
            "Server error",
        });

    }

  };

// =========================
// GET Competition Teams
// =========================

export const getCompetitionTeams =
  async (req, res) => {

    try {

      const { id } =
        req.params;

      const teams =
        await Team.find({
          competition: id,
        })

          .populate(
            "captain",
            "fullName username profilePicture"
          )

          .populate(
            "members",
            "fullName username profilePicture"
          );

      return res.status(200)
        .json({

          teams,

        });

    } catch (error) {

      console.log(error);

      return res.status(500)
        .json({
          message:
            "Server error",
        });

    }

  };

// =========================
// REMOVE TEAM
// =========================

export const removeCompetitionTeam =
  async (req, res) => {

    try {

      const {
        id,
        teamId,
      } = req.params;

      const deletedTeam =
        await Team.findOneAndDelete({

          _id: teamId,

          competition: id,

        });

      if (!deletedTeam) {

        return res.status(404)
          .json({
            message:
              "Team not found",
          });

      }

      return res.status(200)
        .json({
          message:
            "Team removed successfully",
        });

    } catch (error) {

      console.log(error);

      return res.status(500)
        .json({
          message:
            "Server error",
        });

    }

  };