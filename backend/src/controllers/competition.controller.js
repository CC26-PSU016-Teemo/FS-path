import Competition from '../models/competition.model.js'
import cloudinary from '../config/cloudinary.js'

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
        tags:
          JSON.parse(req.body.tags),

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

    console.log(error)

    res.status(500).json({
      error: error.message,
    })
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

export const deleteCompetition = async (req, res) => {
  try {

    const { id } = req.params

    const competition =
      await Competition.findByIdAndDelete(id)

    if (!competition) {
      return res.status(404).json({
        message: 'Competition not found',
      })
    }

    res.status(200).json({
      message: 'Competition deleted successfully',
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: error.message,
    })
  }
}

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

      const user =
        req.user;

      const preferences  =
        user.preferences  || [];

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

          }

        }
      );

      // =========================
      // Request AI Service
      // =========================

      const response =
        await fetch(
          "http://localhost:8000/recommend",
          {

            method: "POST",

            headers: {

              "Content-Type":
                "application/json",

            },

            body: JSON.stringify({

              user_profile:
                userProfile,

              n: 5,

            }),

          }
        );

      const data =
        await response.json();

      res.status(200).json({

        recommendations:
          data,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        message:
          error.message,

      });

    }

  };