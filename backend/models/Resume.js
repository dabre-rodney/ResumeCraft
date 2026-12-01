
const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({

    // Personal Information
    fullName: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    location: String,
    linkedin: String,
    portfolio: String,

    // Professional Summary
    summary: String,

    // Education
    degree: {
        type: String,
        required: true
    },

    institution: {
        type: String,
        required: true
    },

    graduationYear: String,
    grade: String,

    // Work Experience
    jobTitle: String,
    company: String,
    duration: String,
    responsibilities: String,

    // Projects
    projectName: String,
    technologies: String,
    projectDescription: String,

    // Skills
    technicalSkills: String,
    softSkills: String,

    // Certifications
    certification: String,
    issuer: String,
    certificationYear: String

}, {
    timestamps: true
});

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;
