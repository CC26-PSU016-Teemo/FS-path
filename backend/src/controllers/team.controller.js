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
            "competition",
            "title"
          )

          .populate(
            "captain",
            "fullName username profilePicture"
          )

          .populate(
            "members",
            "fullName username profilePicture"
          );

      if (!team) {

        return res.status(404).json({

          message:
            "Team not found",

        });

      }

      res.status(200).json({

        team,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          error.message,

      });

    }

  };