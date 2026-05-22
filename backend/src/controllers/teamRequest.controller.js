import Team from "../models/team.model.js";
import TeamRequest from "../models/teamRequest.model.js";

// =========================
// Create Team Request
// =========================

export const createTeamRequest =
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
      // Already Member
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
      // Already Requested
      // =========================

      const existingRequest =
        await TeamRequest.findOne({

          team: team._id,

          sender:
            req.user.id,

          status:
            "pending",

        });

      if (existingRequest) {

        return res.status(400).json({

          message:
            "Permintaan sudah dikirim",

        });

      }

      // =========================
      // Create Request
      // =========================

      const request =
        await TeamRequest.create({

          team:
            team._id,

          sender:
            req.user.id,

        });

      res.status(201).json({

        message:
          "Permintaan bergabung berhasil dikirim",

        request,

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
// Get My Team Requests
// =========================

export const getMyTeamRequests =
  async (req, res) => {

    try {

      // cari semua team
      // yang captainnya user login

      const teams =
        await Team.find({

          captain:
            req.user.id,

        });

      const teamIds =
        teams.map(
          (team) =>
            team._id
        );

      // cari request pending
      // untuk team tersebut

      const requests =
        await TeamRequest.find({

          team: {
            $in: teamIds,
          },

          status:
            "pending",

        })

          .populate(
            "sender",
            "fullName username profilePicture"
          )

          .populate(
            "team",
            "teamName"
          )

          .sort({
            createdAt: -1,
          });

      res.status(200).json({

        requests,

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
// Accept Request
// =========================

export const acceptTeamRequest =
  async (req, res) => {

    try {

      const request =
        await TeamRequest.findById(
          req.params.id
        );

      if (!request) {

        return res.status(404).json({

          message:
            "Request tidak ditemukan",

        });

      }

      const team =
        await Team.findById(
          request.team
        );

      if (!team) {

        return res.status(404).json({

          message:
            "Team tidak ditemukan",

        });

      }

      // =========================
      // Only Captain
      // =========================

      if (
        team.captain.toString() !==
        req.user.id
      ) {

        return res.status(403).json({

          message:
            "Unauthorized",

        });

      }

      // =========================
      // Team Full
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
      // Add Member
      // =========================

      const alreadyMember =
        team.members.includes(
          request.sender
        );

      if (!alreadyMember) {

        team.members.push(
          request.sender
        );

        await team.save();

      }

      // =========================
      // Update Request
      // =========================

      request.status =
        "accepted";

      await request.save();

      res.status(200).json({

        message:
          "Request diterima",

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        error:
          error.message,

      });

    }

  };


  // ================
  // REJECT REQUEST
  // ================
export const rejectTeamRequest =
  async (req, res) => {

    try {

      const request =
        await TeamRequest.findById(
          req.params.id
        );

      if (!request) {

        return res.status(404).json({

          message:
            "Request tidak ditemukan",

        });

      }

      request.status =
        "rejected";

      await request.save();

      res.status(200).json({

        message:
          "Request ditolak",

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        error:
          error.message,

      });

    }

  };