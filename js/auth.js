// Auth page specific JavaScript

document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".tab-button");
    const authForms = document.querySelectorAll(".auth-form");
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");

    // Tab switching functionality
    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            const targetTab = button.dataset.tab;

            // Remove active class from all tabs and forms
            tabButtons.forEach(btn => btn.classList.remove("active"));
            authForms.forEach(form => form.classList.remove("active"));

            // Add active class to clicked tab and corresponding form
            button.classList.add("active");
            document.getElementById(`${targetTab}-form`).classList.add("active");
        });
    });

    // Form validation functions
    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function validatePassword(password) {
        return password.length >= 6;
    }

    function showError(input, message) {
        input.classList.add("error");
        let errorElement = input.parentNode.querySelector(".error-message");
        if (!errorElement) {
            errorElement = document.createElement("div");
            errorElement.className = "error-message";
            input.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
        errorElement.classList.add("show");
    }

    function clearError(input) {
        input.classList.remove("error");
        const errorElement = input.parentNode.querySelector(".error-message");
        if (errorElement) {
            errorElement.classList.remove("show");
        }
    }

    function showSuccess(message) {
        let successElement = document.querySelector(".success-message");
        if (!successElement) {
            successElement = document.createElement("div");
            successElement.className = "success-message";
            document.querySelector(".auth-form.active").insertBefore(successElement, document.querySelector(".auth-form.active").firstChild);
        }
        successElement.textContent = message;
        successElement.classList.add("show");
        setTimeout(() => {
            successElement.classList.remove("show");
        }, 5000);
    }

    // Login form validation and submission
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();
        
        const email = document.getElementById("login-email");
        const password = document.getElementById("login-password");
        let isValid = true;

        // Clear previous errors
        clearError(email);
        clearError(password);

        // Validate email
        if (!email.value.trim()) {
            showError(email, "Email is required");
            isValid = false;
        } else if (!validateEmail(email.value.trim())) {
            showError(email, "Please enter a valid email address");
            isValid = false;
        }

        // Validate password
        if (!password.value.trim()) {
            showError(password, "Password is required");
            isValid = false;
        }

        if (isValid) {
            // Simulate login (in a real app, this would make an API call)
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("userEmail", email.value.trim());
            showSuccess("Login successful! Redirecting to dashboard...");
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 2000);
        }
    });

    // Register form validation and submission
    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();
        
        const username = document.getElementById("register-username");
        const email = document.getElementById("register-email");
        const password = document.getElementById("register-password");
        const confirmPassword = document.getElementById("register-confirm-password");
        let isValid = true;

        // Clear previous errors
        clearError(username);
        clearError(email);
        clearError(password);
        clearError(confirmPassword);

        // Validate username
        if (!username.value.trim()) {
            showError(username, "Username is required");
            isValid = false;
        } else if (username.value.trim().length < 3) {
            showError(username, "Username must be at least 3 characters long");
            isValid = false;
        }

        // Validate email
        if (!email.value.trim()) {
            showError(email, "Email is required");
            isValid = false;
        } else if (!validateEmail(email.value.trim())) {
            showError(email, "Please enter a valid email address");
            isValid = false;
        }

        // Validate password
        if (!password.value.trim()) {
            showError(password, "Password is required");
            isValid = false;
        } else if (!validatePassword(password.value.trim())) {
            showError(password, "Password must be at least 6 characters long");
            isValid = false;
        }

        // Validate confirm password
        if (!confirmPassword.value.trim()) {
            showError(confirmPassword, "Please confirm your password");
            isValid = false;
        } else if (password.value.trim() !== confirmPassword.value.trim()) {
            showError(confirmPassword, "Passwords do not match");
            isValid = false;
        }

        if (isValid) {
            // Simulate registration (in a real app, this would make an API call)
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("userEmail", email.value.trim());
            localStorage.setItem("username", username.value.trim());
            showSuccess("Registration successful! Redirecting to dashboard...");
            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 2000);
        }
    });

    // Real-time validation
    document.querySelectorAll("input").forEach(input => {
        input.addEventListener("blur", () => {
            if (input.classList.contains("error")) {
                // Re-validate on blur if there was an error
                const event = new Event("submit");
                if (input.closest("#login-form")) {
                    loginForm.dispatchEvent(event);
                } else if (input.closest("#register-form")) {
                    registerForm.dispatchEvent(event);
                }
            }
        });

        input.addEventListener("input", () => {
            // Clear error on input
            clearError(input);
        });
    });
});

