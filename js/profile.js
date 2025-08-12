// Profile page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
    const profileSection = document.querySelector(".profile-section");

    // Check if user is logged in
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        return isLoggedIn === "true";
    }

    // Display profile or login prompt
    function displayProfile() {
        if (checkLoginStatus()) {
            // User is logged in, show profile
            const userEmail = localStorage.getItem("userEmail");
            const username = localStorage.getItem("username");

            // Populate profile information
            document.getElementById("profile-username").textContent = username || userEmail.split("@")[0];
            document.getElementById("profile-email").textContent = userEmail;

            // Generate a fake member since date (for demo purposes)
            const memberSinceDate = new Date();
            memberSinceDate.setFullYear(memberSinceDate.getFullYear() - Math.floor(Math.random() * 3) - 1); // 1-3 years ago
            document.getElementById("profile-member-since").textContent = memberSinceDate.toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric"
            });

            // Show logout functionality
            const logoutButton = document.getElementById("logout-button");
            logoutButton.addEventListener("click", () => {
                // Show confirmation dialog
                if (confirm("Are you sure you want to logout?")) {
                    // Clear user data from localStorage
                    localStorage.removeItem("isLoggedIn");
                    localStorage.removeItem("userEmail");
                    localStorage.removeItem("username");
                    localStorage.removeItem("savedProperties"); // Also clear saved properties

                    // Show success message
                    showToast("You have been logged out successfully!");

                    // Redirect to homepage
                    setTimeout(() => {
                        window.location.href = "index.html";
                    }, 1500);
                }
            });
        } else {
            // User is not logged in, show login prompt
            profileSection.innerHTML = `
                <div class="not-logged-in">
                    <h2>Please Log In</h2>
                    <p>You need to be logged in to view your profile.</p>
                    <a href="login-register.html" class="btn btn-primary">Login / Register</a>
                </div>
            `;
        }
    }

    // Initialize profile display
    displayProfile();
});

