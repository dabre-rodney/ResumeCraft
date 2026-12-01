
const resumeForm = document.getElementById("resumeForm");

resumeForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const formData = new FormData(resumeForm);
    const resumeData = Object.fromEntries(formData.entries());

    console.log("Sending resume information:", resumeData);

    try {

        const response = await fetch(
            "http://localhost:5000/api/resumes",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(resumeData)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Something went wrong");
        }

        console.log("Resume saved:", result);

        // Redirect to the preview page
        window.location.href =
            `preview.html?id=${result.resumeId}`;

    } catch (error) {

        console.error("Error:", error);

        alert("Unable to save your resume. Please try again.");

    }

});
