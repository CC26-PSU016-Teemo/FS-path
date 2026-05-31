import User from "../models/user.model.js"
import Competition from "../models/competition.model.js"
import Team from "../models/team.model.js"
import Feed from "../models/feed.model.js"

export const getDashboardStats =
  async (_req, res) => {

    try {

      // =========================
      // Total Counts
      // =========================

      const totalUsers =
        await User.countDocuments()

      const totalCompetitions =
        await Competition.countDocuments()

      const totalTeams =
        await Team.countDocuments()

      const totalFeeds =
        await Feed.countDocuments()

      // =========================
      // Category Distribution
      // =========================

      const categoryStats =
        await Competition.aggregate([

          {
            $group: {
              _id: "$category",
              count: {
                $sum: 1,
              },
            },
          },

          {
            $sort: {
              count: -1,
            },
          },

        ])

      // =========================
      // Recent Activities
      // =========================

      const recentUsers =
        await User.find()
          .sort({
            createdAt: -1,
          })
          .limit(3)

      const recentCompetitions =
        await Competition.find()
          .sort({
            createdAt: -1,
          })
          .limit(3)

      const recentTeams =
        await Team.find()
          .sort({
            createdAt: -1,
          })
          .limit(3)

      // =========================
      // Format Logs
      // =========================

      const logs = [

        ...recentUsers.map(
          (user) => ({

            title:
              "User Baru",

            desc:
              `${user.fullName} baru bergabung ke Teemo`,

            type:
              "user",

            createdAt:
              user.createdAt,

          })
        ),

        ...recentCompetitions.map(
          (comp) => ({

            title:
              "Kompetisi Baru",

            desc:
              `${comp.title} diajukan ke platform`,

            type:
              "competition",

            createdAt:
              comp.createdAt,

          })
        ),

        ...recentTeams.map(
          (team) => ({

            title:
              "Room Kolaborasi",

            desc:
              `${team.teamName} berhasil dibuat`,

            type:
              "team",

            createdAt:
              team.createdAt,

          })
        ),

      ]

      logs.sort(
        (a, b) =>
          new Date(b.createdAt)
          -
          new Date(a.createdAt)
      )

      // =========================

      res.status(200).json({

        stats: {

          totalUsers,
          totalCompetitions,
          totalTeams,
          totalFeeds,

        },

        categories:
          categoryStats,

        recentLogs:
          logs.slice(0, 8),

      })

    } catch (error) {

      console.log(error)

      res.status(500).json({

        message:
          error.message,

      })

    }

  }