document.addEventListener("DOMContentLoaded", function () {

    // All Apply Now buttons
    const applyButtons = document.querySelectorAll(".apply-btn");

    // The application form modal
    const formModal = document.getElementById("applyFormModal");

    // Close button of modal
    const closeBtn = document.getElementById("closeForm");

    // Form element
    const jobForm = document.getElementById("jobApplicationForm");

    // When Apply Now is clicked
    applyButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            formModal.style.display = "block"; // open form
        });
    });

    // Close the form
    closeBtn.addEventListener("click", function () {
        formModal.style.display = "none";
    });

    // Close when clicking outside modal
    window.addEventListener("click", function (event) {
        if (event.target === formModal) {
            formModal.style.display = "none";
        }
    });

    // Form Submit Function
    jobForm.addEventListener("submit", function (e) {
        e.preventDefault(); // stop normal form submit

        // Get fields
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let resume = document.getElementById("resume").value.trim();

        // Validation
        if (name === "" || email === "" || resume === "") {
            alert("Please fill out all fields!");
            return;
        }

        // Success message
        alert("Your application has been submitted successfully!");

        // Clear form
        jobForm.reset();

        // Close modal
        formModal.style.display = "none";
    });

});
