// console.log("Preview JavaScript is running!");
const params = new URLSearchParams(window.location.search);
const resumeId = params.get("id");

async function loadResume() {
    if (!resumeId) {
        alert("Resume ID is missing!");
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:5000/api/resumes/${resumeId}`
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        const resume = result.resume;

        // Personal Information
        document.getElementById("fullName").textContent =
            resume.fullName || "";

        const contactDetails = [
            resume.email,
            resume.phone,
            resume.location,
            resume.linkedin,
            resume.portfolio
        ].filter(Boolean);

        document.getElementById("contactInfo").textContent =
            contactDetails.join(" | ");

        // Professional Summary
        document.getElementById("summary").textContent =
            resume.summary || "";

        // Education
        document.getElementById("degree").textContent =
            resume.degree || "";

        document.getElementById("institution").textContent =
            resume.institution || "";

        document.getElementById("educationDetails").textContent =
            [resume.graduationYear, resume.grade]
                .filter(Boolean)
                .join(" | ");

        // Work Experience
        document.getElementById("jobTitle").textContent =
            resume.jobTitle || "";

        document.getElementById("company").textContent =
            resume.company || "";

        document.getElementById("duration").textContent =
            resume.duration || "";

        document.getElementById("responsibilities").textContent =
            resume.responsibilities || "";

        // Projects
        document.getElementById("projectName").textContent =
            resume.projectName || "";

        document.getElementById("technologies").textContent =
            resume.technologies || "";

        document.getElementById("projectDescription").textContent =
            resume.projectDescription || "";

        // Skills
        document.getElementById("technicalSkills").textContent =
            resume.technicalSkills || "";

        document.getElementById("softSkills").textContent =
            resume.softSkills || "";

        // Certifications
        document.getElementById("certification").textContent =
            resume.certification || "";

        document.getElementById("certificationDetails").textContent =
            [resume.issuer, resume.certificationYear]
                .filter(Boolean)
                .join(" | ");

    } catch (error) {
        console.error("Error loading resume:", error);
        alert("Unable to load your resume. Please try again.");
    }
}

loadResume();
