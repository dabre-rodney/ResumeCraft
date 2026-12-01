const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

// Import Resume Model
const Resume = require("./models/resume");

const app = express();

const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error.message);
  });

// Test route
app.get("/", (req, res) => {
  res.send("AI Resume Builder Backend is Running!");
});

// Save resume information in MongoDB
app.post("/api/resumes", async (req, res) => {
  try {
    // Get information sent from frontend
    const resumeData = req.body;

    // Create a new resume
    const newResume = new Resume(resumeData);

    // Save resume in MongoDB
    const savedResume = await newResume.save();

    // Send success response
    res.status(201).json({
      success: true,
      message: "Resume saved successfully!",
      resumeId: savedResume._id,
    });
  } catch (error) {
    console.error("Error saving resume:", error);

    res.status(500).json({
      success: false,
      message: "Unable to save resume.",
      error: error.message,
    });
  }
});

// Get a resume using its ID
app.get("/api/resumes/:id", async (req, res) => {
  try {
    // Get the resume ID from the URL
    const resumeId = req.params.id;

    // Find the resume in MongoDB
    const resume = await Resume.findById(resumeId);

    // Check if resume exists
    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Send the resume information
    res.status(200).json({
      success: true,
      resume: resume,
    });
  } catch (error) {
    console.error("Error retrieving resume:", error);

    res.status(400).json({
      success: false,
      message: "Unable to retrieve resume",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
