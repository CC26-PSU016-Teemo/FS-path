import bcrypt from 'bcrypt'
import User from '../models/user.model.js'
import jwt from 'jsonwebtoken'
import cloudinary from '../config/cloudinary.js'

export const registerUser = async (req, res) => {
  try {

    console.log(req.body)

    const { fullName, username, email, password } = req.body

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
      fullName,
      username,
      email,
      password: hashedPassword,
    })

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    )

    res.status(201).json({
      message: 'Register success',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        systemRole: user.systemRole || 'user',
      },
    })

  } catch (error) {

    if (error.code === 11000) {
      return res.status(400).json({
        message: "email already exists",
      })
    }

    console.log(error)

    res.status(500).json({
      error: error.message,
    })
  }
}

export const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    console.log("User found:", user);

    // cek user dulu
    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // compare password
    const isPasswordValid =
      await bcrypt.compare(
        password,
        user.password
      );

    console.log(
      "Password valid:",
      isPasswordValid
    );

    // cek password
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    if (user.isDeleted) {

      return res.status(403).json({
        message: 'Account suspended',
      })

    }

    // =========================
    // JWT
    // =========================

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        systemRole: user.systemRole,
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "7d",
      }
    );

    // =========================

    res.status(200).json({
      message: "Login success",

      token,

      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        systemRole: user.systemRole,
      },
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};

export const getCurrentUser =
  async (req, res) => {

    try {

      const user =
        await User.findById(
          req.user.id
        ).select("-password");

      res.status(200).json({
        user,
      });

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });

    }
  }

export const addSkill = async (req, res) => {

  try {

    const { skill } = req.body;

    if (!skill) {
      return res.status(400).json({
        message:
          "Skill is required",
      });
    }

    const user =
      await User.findById(
        req.user.id
      );

    // hindari duplicate
    if (user.skills.includes(skill)) {
      return res.status(400).json({
        message:
          "Skill already exists",
      });
    }

    user.skills.push(skill);

    await user.save();

    res.status(200).json({
      message:
        "Skill added",
      skills: user.skills,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });
  }
}

export const removeSkill = async (req, res) => {
  try {

    const { skill } = req.body;

    const user =
      await User.findById(
        req.user.id
      );

    user.skills =
      user.skills.filter(
        (item) =>
          item !== skill
      );

    await user.save();

    res.status(200).json({
      message:
        "Skill removed",

      skills: user.skills,
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });
  }
}

export const addExperience =
  async (req, res) => {

    try {

      console.log(req.body);

      console.log(req.user);

      const {
        role,
        company,
        startDate,
        endDate,
        description,
      } = req.body;

      const user =
        await User.findById(
          req.user.id
        );

      console.log(user);

      const newExperience = {
        role,
        company,
        startDate,
        endDate,
        description,
      };

      user.experiences.unshift(
        newExperience
      );

      await user.save();

      res.status(201).json({
        message:
          "Experience added",

        experiences:
          user.experiences,
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        error:
          error.message,
      });

    }

  };

export const updateBio =
  async (req, res) => {

    try {

      const { bio } = req.body;

      const user =
        await User.findById(
          req.user.id
        );

      user.bio = bio;

      await user.save();

      res.status(200).json({
        message:
          "Bio updated",

        bio: user.bio,
      });

    } catch (error) {

      res.status(500).json({
        error:
          error.message,
      });

    }

  };

export const updateProfile =
  async (req, res) => {

    try {

      const {
        role,
        location,
      } = req.body;

      const user =
        await User.findById(
          req.user.id
        );

      user.role = role;

      user.location =
        location;

      await user.save();

      res.status(200).json({
        message:
          "Profile updated",

        user,
      });

    } catch (error) {

      res.status(500).json({
        error:
          error.message,
      });

    }

  };

export const updateProfilePicture =
  async (req, res) => {

    try {

      let profilePicture = "";

      const avatar =
        req.file;

      if (avatar) {

        const base64Image =
          `data:${avatar.mimetype};base64,${avatar.buffer.toString("base64")}`;

        const uploadedImage =
          await cloudinary.uploader.upload(
            base64Image,
            {
              folder:
                "teemo/avatars",
            }
          );

        profilePicture =
          uploadedImage.secure_url;

      }

      const user =
        await User.findById(
          req.user.id
        );

      user.profilePicture =
        profilePicture;

      await user.save();

      res.status(200).json({

        message:
          "Profile picture updated",

        profilePicture:
          user.profilePicture,

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        error:
          error.message,
      });

    }

  };

// =============
// Get All User by Admin
// =============

export const getAllUsersAdmin =
  async (_req, res) => {

    try {

      const users =
        await User.find()
          .select('-password')

      res.status(200).json({
        users,
      })

    } catch (error) {

      res.status(500).json({
        message: error.message,
      })

    }

  }

// =====================
// Toggle Delete / suspend User
// =====================

export const suspendUser =
  async (req, res) => {

    try {

      const user =
        await User.findByIdAndUpdate(
          req.params.id,
          {
            isDeleted: true,
          },
          {
            new: true,
          }
        )

      if (!user) {

        return res.status(404).json({
          message: 'User not found',
        })

      }

      res.status(200).json({
        message: 'User suspended',
      })

    } catch (error) {

      res.status(500).json({
        message: error.message,
      })

    }

  }

// =====================
// Restore User
// =====================
export const restoreUser =
async (req, res) => {
  
  try {
    
    const user =
    await User.findByIdAndUpdate(
      req.params.id,
      {
        isDeleted: false,
      },
      {
        new: true,
      }
    )
    
    if (!user) {
      
      return res.status(404).json({
        message: 'User not found',
      })
      
    }
    
    res.status(200).json({
      message: 'User restored',
    })
    
    } catch (error) {
      
      res.status(500).json({
        message: error.message,
      })
      
    }
  }
  
  // =====================
  // Save Prefrences
  // =====================
  
  export const savePreferences =
  async (req, res) => {

    try {

      const user =
        await User.findByIdAndUpdate(
          req.user.id,
          {
            preferences:
              req.body.preferences,
          },
          {
            new: true,
          }
        )

      res.status(200).json({
        user,
      })

    } catch (error) {

      res.status(500).json({
        message: error.message,
      })

    }

  }