import Competition from '../models/competition.model.js'
import cloudinary from '../config/cloudinary.js'
import User from "../models/user.model.js";

export const createCompetition = async (req, res) => {

  try {

    let imageUrl = ''

    let organizerLogoUrl = ''

    // Competition Image
    const competitionImage =
      req.files?.image?.[0]

    if (competitionImage) {

      const base64Image =
        `data:${competitionImage.mimetype};base64,${competitionImage.buffer.toString('base64')}`

      const uploadedCompetitionImage =
        await cloudinary.uploader.upload(
          base64Image,
          {
            folder:
              'teemo/competitions',
          }
        )

      imageUrl =
        uploadedCompetitionImage.secure_url
    }

    // Organizer Logo
    const organizerLogo =
      req.files?.organizerLogo?.[0]

    if (organizerLogo) {

      const base64Logo =
        `data:${organizerLogo.mimetype};base64,${organizerLogo.buffer.toString('base64')}`

      const uploadedOrganizerLogo =
        await cloudinary.uploader.upload(
          base64Logo,
          {
            folder:
              'teemo/organizers',
          }
        )

      organizerLogoUrl =
        uploadedOrganizerLogo.secure_url
    }

    // Save Competition
    const competition =
      await Competition.create({

        ...req.body,

        // parse array/stringified JSON
        // tags:
        //   JSON.parse(req.body.tags),

        requirements:
          JSON.parse(
            req.body.requirements
          ),

        rules:
          JSON.parse(
            req.body.rules
          ),

        faqs:
          JSON.parse(
            req.body.faqs
          ),

        // cloudinary urls
        image: imageUrl,

        organizerLogo:
          organizerLogoUrl,

        // createdBy from auth middleware
        createdBy: req.user.id,
      })

    res.status(201).json({

      message:
        'Competition created',

      competition,
    })

  } catch (error) {

    console.log(
      "CREATE COMPETITION ERROR"
    );

    console.log(error);

    return res.status(500)
      .json({

        message:
          error.message,

        errors:
          error.errors,

      });
  }
}

export const getCompetitions = async (_req, res) => {
  try {

    const competitions = await Competition.find({
      status: 'accepted'
    })

    res.status(200).json({
      competitions,
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: error.message,
    })
  }
}

export const getAllCompetitionsAdmin =
  async (_req, res) => {

    try {

      const competitions =
        await Competition.find()

      res.status(200).json({
        competitions,
      })

    } catch (error) {

      console.log(error)

      res.status(500).json({
        message: error.message,
      })

    }

  }

export const getCompetitionById =
  async (req, res) => {

    try {

      const competition =
        await Competition.findById(
          req.params.id
        )

      if (!competition) {
        return res.status(404).json({
          message:
            "Competition not found",
        })
      }

      res.status(200).json({
        competition,
      })

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      })
    }
  }

export const deleteCompetition =
  async (req, res) => {

    try {

      const competition = await Competition.findById(
        req.params.id
      );

      if (!competition) {

        return res.status(404).json({
          message:
            "Competition not found",
        });

      }

      await Competition.findByIdAndDelete(
        req.params.id
      );

      return res.status(200)
        .json({
          message:
            "Competition deleted successfully",
        });

    } catch (error) {

      console.log(error);

      return res.status(500)
        .json({
          message:
            error.message,
        });

    }

  };

export const acceptCompetition =
  async (req, res) => {

    try {

      const competition =
        await Competition.findByIdAndUpdate(
          req.params.id,
          {
            status: 'accepted',
          },
          {
            new: true,
          }
        )

      if (!competition) {

        return res.status(404).json({
          message: 'Competition not found',
        })

      }

      res.status(200).json({
        message: 'Competition accepted',
        competition,
      })

    } catch (error) {

      console.log(error)

      res.status(500).json({
        message: error.message,
      })

    }

  }

export const rejectCompetition =
  async (req, res) => {

    try {

      const competition =
        await Competition.findByIdAndUpdate(
          req.params.id,
          {
            status: 'rejected',
          },
          {
            new: true,
          }
        )

      if (!competition) {

        return res.status(404).json({
          message: 'Competition not found',
        })

      }

      res.status(200).json({
        message: 'Competition rejected',
        competition,
      })

    } catch (error) {

      console.log(error)

      res.status(500).json({
        message: error.message,
      })

    }

  }


// =======================
// Ai Recomendations
// =======================
export const getRecommendations =
  async (req, res) => {

    try {

      // =========================
      // User
      // =========================
      console.log(req.user);

      const user =
        await User.findById(
          req.user.id
        );

      const preferences =
        user?.preferences || [];

      // =========================
      // Preferences Mapping
      // =========================

      const preferencesMapping = {

        // Technology

        IT:
          "Domain_Teknologi",

        Robot:
          "Domain_Teknologi",

        "UI/UX":
          "Domain_Teknologi",

        Teknik:
          "Domain_Teknologi",

        "Statistika/Data":
          "Domain_Teknologi",

        Infografis:
          "Domain_Teknologi",

        // Creative

        Desain:
          "Domain_Seni_Kreatif",

        Fotografi:
          "Domain_Seni_Kreatif",

        Musik:
          "Domain_Seni_Kreatif",

        Poster:
          "Domain_Seni_Kreatif",

        "Videografi/Film":
          "Domain_Seni_Kreatif",

        Seni:
          "Domain_Seni_Kreatif",

        // Business

        Bisnis:
          "Domain_Bisnis_Karir",

        Trading:
          "Domain_Bisnis_Karir",

        Pajak:
          "Domain_Bisnis_Karir",

        Keuangan:
          "Domain_Bisnis_Karir",

        // Sport

        "E-sport":
          "Domain_Olahraga_E-Sport",

        Olahraga:
          "Domain_Olahraga_E-Sport",

        // Academic

        Olimpiade:
          "Domain_Akademik",

        Paper:
          "Domain_Akademik",

        "Karya Tulis Ilmiah":
          "Domain_Akademik",

        Esai:
          "Domain_Akademik",

      };

      // =========================
      // Default AI Profile
      // =========================

      const userProfile = {

        Biaya_Rata_Rata: 0,

        Domain_Akademik: 0,

        Domain_Bisnis_Karir: 0,

        "Domain_Olahraga_E-Sport": 0,

        Domain_Seni_Kreatif: 0,

        Domain_Teknologi: 0,

        Domain_Umum_Lainnya: 0,

        Jenjang_Encoded: 4,

        Is_Online: 1,

        Is_Offline: 0,

      };

      // =========================
      // Convert Interests
      // =========================

      preferences.forEach(
        (interest) => {

          const mappedField =
            preferencesMapping[
            interest
            ];

          if (mappedField) {

            userProfile[
              mappedField
            ] = 1;

          } else {

            userProfile[
              "Domain_Umum_Lainnya"
            ] = 1;

          }

        }
      );

      // =========================
      // Competitions
      // =========================

      const competitions =
        await Competition.find({
          status: "accepted",
        });

      // =========================
      // Debug
      // =========================

      console.log(
        preferences
      );

      console.log(
        userProfile
      );

      // =========================
      // Request AI Service
      // =========================

      const response =
        await fetch(
          `${process.env.AI_SERVICE_URL}/recommend`,
          {

            method: "POST",

            headers: {

              "Content-Type":
                "application/json",

            },

            body: JSON.stringify({

              user_profile:
                userProfile,

              competitions,

              n: 5,

            }),

          }
        );

      const data =
        await response.json();

      console.log(data);

      res.status(200).json({

        recommendations:
          data.recommendations,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          error.message,

      });

    }

  };

export const getMyCompetitions =
  async (req, res) => {

    try {

      const competitions =
        await Competition.find({

          createdBy:
            req.user.id,

        })
          .sort({
            createdAt: -1,
          });

      res.status(200).json({

        competitions,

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
// Request Edit Competition
// =========================
export const requestEditCompetition =
  async (req, res) => {

    try {

      // =========================
      // Find Competition
      // =========================

      const competition =
        await Competition.findById(
          req.params.id
        );

      if (!competition) {

        return res.status(404)
          .json({
            message:
              "Competition not found",
          });

      }

      // =========================
      // Ownership Check
      // =========================

      const currentUserId =
        (
          req.user._id ||
          req.user.id
        ).toString();

      if (
        competition.createdBy.toString() !==
        currentUserId
      ) {

        return res.status(403)
          .json({
            message:
              "Unauthorized",
          });

      }

      // =========================
      // Already Pending
      // =========================

      if (
        competition.hasPendingEdit
      ) {

        return res.status(400)
          .json({
            message:
              "Masih ada edit request yang pending",
          });

      }

      // =========================
      // Allowed Fields
      // =========================

      const allowedFields = [

        "title",

        "category",

        "description",

        "image",

        "deadline",

        "startDate",

        "endDate",

        "announcementDate",

        "registrationFee",

        "prizePool",

        "prizeDetails",

        "academicLevel",

        "competitionMode",

        "teamType",

        "minMembers",

        "maxMembers",

        "requirements",

        "rules",

        "organizerName",

        "organizerEmail",

        "organizerWhatsapp",

        "organizerWebsite",

        "organizerInstagram",

        "organizerDescription",

        "organizerLogo",

        "faqs",

      ];

      // =========================
      // Build Edit Data
      // =========================

      const pendingEditData =
        {};

      allowedFields.forEach(
        (field) => {

          if (req.body[field] !== undefined && req.body[field] !== "") {
            pendingEditData[field] = req.body[field];
          }
        }
      );

      // =========================
      // Empty Check
      // =========================

      if (
        Object.keys(
          pendingEditData
        ).length === 0
      ) {

        return res.status(400)
          .json({
            message:
              "Tidak ada data yang diubah",
          });

      }

      // =========================
      // Save Pending Edit
      // =========================

      console.log(req.body);

      console.log(
        pendingEditData
      );

      await Competition.updateOne(

        {
          _id:
            competition._id,
        },

        {

          pendingEditData:
            pendingEditData,

          hasPendingEdit:
            true,

          editRequestedAt:
            new Date(),

        }

      );

      // =========================
      // Response
      // =========================

      return res.status(200)
        .json({

          message:
            "Request edit berhasil dikirim",

          pendingEditData,

        });

    } catch (error) {

      console.log(error);

      return res.status(500)
        .json({
          message:
            error.message,
        });

    }

  };

// =========================
// Accept Pending Edit
// =========================
export const acceptPendingEdit =
  async (req, res) => {

    try {

      const competition =
        await Competition.findById(
          req.params.id
        );

      if (!competition) {

        return res.status(404)
          .json({
            message:
              "Competition not found",
          });

      }

      if (
        !competition.hasPendingEdit
      ) {

        return res.status(400)
          .json({
            message:
              "No pending edit",
          });

      }

      await Competition.updateOne(

        {
          _id:
            competition._id,
        },

        {

          $set: {

            ...competition.pendingEditData,

            pendingEditData:
              null,

            hasPendingEdit:
              false,

            editRequestedAt:
              null,

          },

        }

      );

      return res.status(200)
        .json({
          message:
            "Edit accepted",
        });

    } catch (error) {

      console.log(error);

      return res.status(500)
        .json({
          message:
            error.message,
        });

    }

  };

export const deleteCompetitionByCreator =
  async (req, res) => {

    try {

      const competition =
        await Competition.findById(
          req.params.id
        );

      if (!competition) {

        return res.status(404)
          .json({
            message:
              "Competition not found",
          });

      }

      // =========================
      // Ownership Check
      // =========================

      if (

        competition.createdBy
          .toString() !==

        (
          req.user._id ||
          req.user.id
        ).toString()

      ) {

        return res.status(403)
          .json({
            message:
              "Unauthorized",
          });

      }

      // =========================
      // Delete
      // =========================

      await competition.deleteOne();

      return res.status(200)
        .json({
          message:
            "Competition deleted",
        });

    } catch (error) {

      console.log(error);

      return res.status(500)
        .json({
          message:
            error.message,
        });

    }

  };