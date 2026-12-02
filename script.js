document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("bookingForm");

    const fields = {
        firstName: document.getElementById("firstName"),
        lastName: document.getElementById("lastName"),
        email: document.getElementById("email"),
        phone: document.getElementById("phone"),
        question: document.getElementById("question"),
    };

    const errors = {
        firstName: document.getElementById("firstNameError"),
        lastName: document.getElementById("lastNameError"),
        email: document.getElementById("emailError"),
        phone: document.getElementById("phoneError"),
        question: document.getElementById("questionError"),
    };

    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s'-]{2,}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setError(fieldKey, message) {
        errors[fieldKey].textContent = message;
        fields[fieldKey].classList.toggle("invalid", Boolean(message));
    }

    function validateField(fieldKey) {
        const value = fields[fieldKey].value.trim();

        switch (fieldKey) {
            case "firstName":
                if (!value) {
                    setError("firstName", "First name is required.");
                    return false;
                }
                if (!nameRegex.test(value)) {
                    setError("firstName", "Enter at least 2 letters (no numbers or symbols).");
                    return false;
                }
                setError("firstName", "");
                return true;

            case "lastName":
                if (!value) {
                    setError("lastName", "Last name is required.");
                    return false;
                }
                if (!nameRegex.test(value)) {
                    setError("lastName", "Enter at least 2 letters (no numbers or symbols).");
                    return false;
                }
                setError("lastName", "");
                return true;

            case "email":
                if (!value) {
                    setError("email", "Email address is required.");
                    return false;
                }
                if (!emailRegex.test(value)) {
                    setError("email", "Enter a valid email address (e.g., name@example.com).");
                    return false;
                }
                setError("email", "");
                return true;

            case "phone": {
                const digitsOnly = value.replace(/\D/g, "");
                if (!value) {
                    setError("phone", "Phone number is required.");
                    return false;
                }
                if (!/^[0-9\s()+-]+$/.test(value) || digitsOnly.length < 7 || digitsOnly.length > 15) {
                    setError("phone", "Enter a valid phone number (7–15 digits).");
                    return false;
                }
                setError("phone", "");
                return true;
            }

            case "question":
                if (value.length > 500) {
                    setError("question", "Message must be 500 characters or fewer.");
                    return false;
                }
                setError("question", "");
                return true;

            default:
                return true;
        }
    }

    // Clear or re-validate as the user types
    Object.keys(fields).forEach((key) => {
        fields[key].addEventListener("input", () => validateField(key));
        fields[key].addEventListener("blur", () => validateField(key));
    });

    form.addEventListener("submit", (event) => {
        let firstInvalidField = null;
        let isFormValid = true;

        Object.keys(fields).forEach((key) => {
            const valid = validateField(key);
            if (!valid) {
                isFormValid = false;
                if (!firstInvalidField) {
                    firstInvalidField = fields[key];
                }
            }
        });

        if (!isFormValid) {
            event.preventDefault();
            firstInvalidField.focus();
        }
    });
});