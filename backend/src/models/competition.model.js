import mongoose from 'mongoose'

const faqSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },

  answer: {
    type: String,
    required: true,
  },
})

const competitionSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  category: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  image: {
    type: String,
    required: true,
  },

  tags: [{
    type: String,
  }],

  deadline: {
    type: Date,
    required: true,
  },

  startDate: {
    type: Date,
    required: true,
  },

  endDate: {
    type: Date,
    required: true,
  },

  announcementDate: {
    type: Date,
    required: true,
  },

  registrationFee: {
    type: String,
    default: 'Free',
  },

  prizePool: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    enum: ['pending', 'accepted', 'rejected'],
    default: 'pending',
  },

  prizeDetails: {
    type: String,
  },

  teamType: {
    type: String,
    enum: ['solo', 'team'],
    required: true,
  },

  minMembers: {
    type: Number,
    default: 1,
  },

  maxMembers: {
    type: Number,
    default: 1,
  },

  requirements: [{
    type: String,
  }],

  rules: [{
    type: String,
  }],

  organizerName: {
    type: String,
    required: true,
  },

  organizerEmail: {
    type: String,
    required: true,
  },

  organizerWhatsapp: {
    type: String,
  },

  organizerWebsite: {
    type: String,
  },

  organizerInstagram: {
    type: String,
  },

  organizerDescription: {
    type: String,
  },

  organizerLogo: {
    type: String,
  },

  faqs: [faqSchema],

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
}, {
  timestamps: true,
})

const Competition = mongoose.model('Competition', competitionSchema)

export default Competition