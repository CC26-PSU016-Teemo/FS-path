import mongoose from "mongoose";

// =========================
// FAQ Schema
// =========================

const faqSchema = new mongoose.Schema({

  question: {
    type: String,
    required: true,
    trim: true,
  },

  answer: {
    type: String,
    required: true,
    trim: true,
  },

});

// =========================
// Competition Schema
// =========================

const competitionSchema =
  new mongoose.Schema({

    // =========================
    // Basic Information
    // =========================

    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
    },

    // =========================
    // Competition Timeline
    // =========================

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

    // =========================
    // Competition Info
    // =========================

    academicLevel: {
      type: String,

      enum: [
        "TK",
        "SD",
        "SMP",
        "SMA",
        "Mahasiswa",
        "Umum",
      ],

      required: true,
    },

    competitionMode: {
      type: String,

      enum: [
        "online",
        "offline",
        "online & offline",
      ],

      required: true,
    },

    teamType: {
      type: String,

      enum: [
        "individual",
        "team",
      ],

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

    // =========================
    // Fee & Prize
    // =========================

    currency: {
      type: String,
      enum: ["IDR", "USD"],
      default: "IDR",
    },

    registrationFee: {
      type: Number,
      default: 0,
    },

    prizePool: {
      type: Number,
      required: true,
    },
    prizeDetails: {
      type: String,
      trim: true,
    },

    // =========================
    // Requirements & Rules
    // =========================

    requirements: [{
      type: String,
      trim: true,
    }],

    rules: [{
      type: String,
      trim: true,
    }],

    // =========================
    // Organizer Information
    // =========================

    organizerName: {
      type: String,
      required: true,
      trim: true,
    },

    organizerEmail: {
      type: String,
      required: true,
      trim: true,
    },

    organizerWhatsapp: {
      type: String,
      trim: true,
    },

    organizerWebsite: {
      type: String,
      trim: true,
    },

    organizerInstagram: {
      type: String,
      trim: true,
    },

    organizerDescription: {
      type: String,
      trim: true,
    },

    organizerLogo: {
      type: String,
      trim: true,
    },

    // =========================
    // FAQ
    // =========================

    faqs: [faqSchema],

    // =========================
    // Status
    // =========================

    status: {
      type: String,

      enum: [
        "pending",
        "accepted",
        "rejected",
      ],

      default: "pending",
    },

    // =========================
    // Edit Request
    // =========================

    hasPendingEdit: {
      type: Boolean,
      default: false,
    },

    pendingEditData: {

      type: mongoose.Schema.Types.Mixed,

      default: null,

    },

    editRequestedAt: {
      type: Date,
    },

    // =========================
    // Relation
    // =========================

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

  }, {

    timestamps: true,

  });

// =========================
// Model
// =========================

const Competition =
  mongoose.model(
    "Competition",
    competitionSchema
  );

export default Competition;