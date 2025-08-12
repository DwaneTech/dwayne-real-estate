// Dashboard page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
    // Check if user is logged in
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem("isLoggedIn");
        if (isLoggedIn !== "true") {
            // Redirect to login page if not logged in
            window.location.href = "login-register.html";
            return false;
        }
        return true;
    }

    // If not logged in, redirect
    if (!checkLoginStatus()) {
        return;
    }

    // Get user data
    const userEmail = localStorage.getItem("userEmail");
    const username = localStorage.getItem("username");

    // Populate user profile summary
    document.getElementById("dashboard-username").textContent = username || userEmail.split("@")[0];
    document.getElementById("dashboard-email").textContent = userEmail;

    // Populate profile tab
    document.getElementById("profile-username-dashboard").textContent = username || userEmail.split("@")[0];
    document.getElementById("profile-email-dashboard").textContent = userEmail;
    
    // Generate a fake member since date (for demo purposes)
    const memberSinceDate = new Date();
    memberSinceDate.setFullYear(memberSinceDate.getFullYear() - Math.floor(Math.random() * 3) - 1); // 1-3 years ago
    document.getElementById("profile-member-since-dashboard").textContent = memberSinceDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    // Update saved properties count
    function updateSavedPropertiesCount() {
        const savedProperties = localStorage.getItem("savedProperties");
        const count = savedProperties ? JSON.parse(savedProperties).length : 0;
        document.getElementById("saved-properties-count").textContent = count;
    }

    updateSavedPropertiesCount();

    // Tab switching functionality
    const tabLinks = document.querySelectorAll(".dashboard-nav a[data-tab]");
    const tabContents = document.querySelectorAll(".dashboard-tab-content");

    tabLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            const targetTab = link.dataset.tab;

            // Remove active class from all tabs and contents
            tabLinks.forEach(l => l.classList.remove("active"));
            tabContents.forEach(content => content.classList.remove("active"));

            // Add active class to clicked tab and corresponding content
            link.classList.add("active");
            document.getElementById(targetTab).classList.add("active");
        });
    });

    // Logout functionality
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

    // Edit Profile functionality (placeholder)
    const editProfileBtn = document.querySelector(".edit-profile-btn");
    editProfileBtn.addEventListener("click", () => {
        showToast("Edit profile functionality coming soon!");
    });

    // Reset Password functionality (placeholder)
    const resetPasswordBtn = document.getElementById("reset-password-btn");
    resetPasswordBtn.addEventListener("click", () => {
        showToast("Password reset email sent!");
    });

    // Notification toggle functionality
    const notificationToggle = document.getElementById("notification-toggle");
    notificationToggle.addEventListener("change", () => {
        const isEnabled = notificationToggle.checked;
        localStorage.setItem("emailNotifications", isEnabled);
        showToast(isEnabled ? "Email notifications enabled!" : "Email notifications disabled!");
    });

    // Load notification preference
    const emailNotificationsPref = localStorage.getItem("emailNotifications");
    if (emailNotificationsPref !== null) {
        notificationToggle.checked = emailNotificationsPref === "true";
    }
});

