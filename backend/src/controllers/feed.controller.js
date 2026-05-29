import Feed from "../models/feed.model.js";

import cloudinary
  from "../config/cloudinary.js";

// =========================
// Create Feed
// =========================

export const createFeed =
  async (req, res) => {

    try {

      const {
        content,
      } = req.body;

      let imageUrl = "";

      // =========================
      // Upload Image
      // =========================

      const image =
        req.file;

      if (image) {

        const base64Image =
          `data:${image.mimetype};base64,${image.buffer.toString("base64")}`;

        const uploadedImage =
          await cloudinary.uploader.upload(
            base64Image,
            {
              folder:
                "teemo/feeds",
            }
          );

        imageUrl =
          uploadedImage.secure_url;

      }

      // =========================
      // Create Feed
      // =========================

      const feed =
        await Feed.create({

          user:
            req.user.id,

          content,

          image:
            imageUrl,

        });

      res.status(201).json({

        message:
          "Feed created",

        feed,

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
// Get All Feeds
// =========================

export const getFeeds =
  async (req, res) => {

    try {

      const feeds =
        await Feed.find()

          .populate(
            "user",
            "fullName username profilePicture"
          )

          .sort({
            createdAt:
              -1,
          });

      res.status(200).json({
        feeds,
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
// Get Feeds by User ID
// =========================

export const getMyFeeds =
  async (req, res) => {

    try {

      const feeds =
        await Feed.find({
          user: req.user.id,
        })
          .populate(
            "user",
            "fullName username profilePicture"
          )
          .sort({
            createdAt: -1,
          });

      res.status(200).json({
        feeds,
      });

    } catch (error) {

      res.status(500).json({
        error: error.message,
      });

    }

  };

// =========================
// Update Feed
// =========================

export const updateFeed =
  async (req, res) => {

    try {

      const {
        content,
      } = req.body;

      const feed =
        await Feed.findById(
          req.params.id
        );

      if (!feed) {

        return res.status(404).json({

          message:
            "Feed not found",

        });

      }

      // Check Owner
      if (
        feed.user.toString() !==
        req.user.id
      ) {

        return res.status(403).json({

          message:
            "Unauthorized",

        });

      }

      // =========================
      // Upload New Image
      // =========================

      if (req.file) {

        const base64Image =
          `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

        const uploadedImage =
          await cloudinary.uploader.upload(
            base64Image,
            {
              folder:
                "teemo/feeds",
            }
          );

        feed.image =
          uploadedImage.secure_url;

      }

      // =========================
      // Update Content
      // =========================

      if (content !== undefined) {

        feed.content =
          content;

      }

      await feed.save();

      res.status(200).json({

        message:
          "Feed updated",

        feed,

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
// Delete Feed
// =========================

export const deleteFeed =
  async (req, res) => {

    try {

      const feed =
        await Feed.findById(
          req.params.id
        );

      if (!feed) {

        return res.status(404).json({

          message:
            "Feed not found",

        });

      }

      // Check Owner
      if (
        feed.user.toString() !==
        req.user.id
      ) {

        return res.status(403).json({

          message:
            "Unauthorized",

        });

      }

      await feed.deleteOne();

      res.status(200).json({

        message:
          "Feed deleted",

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
// Admin Delete Feed
// =========================

export const adminDeleteFeed =
  async (req, res) => {

    try {

      const feed =
        await Feed.findById(
          req.params.id
        );

      // =========================
      // Check Feed Exists
      // =========================

      if (!feed) {

        return res.status(404).json({

          message:
            "Feed not found",

        });

      }

      // =========================
      // Delete Feed
      // =========================

      await feed.deleteOne();

      res.status(200).json({

        message:
          "Feed deleted by admin",

      });

    } catch (error) {

      console.log(error);

      res.status(500).json({

        error:
          error.message,

      });

    }

  };
