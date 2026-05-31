import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
  },

  username: {
    type: String,
    required: true,
    unique: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  password: {
    type: String,
    required: true,
  },

  profilePicture: {
    type: String,
  },

  bio: {
    type: String,
  },

  role: {
    type: String,
  },

  location: {
    type: String,
  },

  systemRole: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },

  isDeleted: {
    type: Boolean,
    default: false,
  },

  skills: [{
    type: String,
  }],

  preferences: [{
    type: String,
  }],
  
  experiences: [
    {
      role: {
        type: String,
      },

      company: {
        type: String,
      },

      startDate: {
        type: String,
      },

      endDate: {
        type: Date,
      },

      description: {
        type: String,
      },

      current: {
        type: Boolean,
        default: false,
      },
    },
  ],
})

const User = mongoose.model('User', userSchema)

export default User