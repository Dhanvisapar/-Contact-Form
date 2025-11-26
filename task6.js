const form = document.getElementById("contactForm");

// Reusable input validator
function validateField(input: HTMLElement | null, errorElement: HTMLElement | null, minLength: number, message: string) {
    if (input.value.trim().length < minLength) {
        input.classList.add("invalid");
        errorElement.textContent = message;
        return false;
    } else {
        input.classList.remove("invalid");
        errorElement.textContent = "";
        return true;
    }
}

// Email validation using regex
function validateEmail(emailInput: HTMLElement | null, errorElement: HTMLElement | null) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!pattern.test(emailInput.value.trim())) {
        emailInput.classList.add("invalid");
        errorElement.textContent = "Enter a valid email address";
        return false;
    } else {
        emailInput.classList.remove("invalid");
        errorElement.textContent = "";
        return true;
    }
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    let isValid = true;

    if (!validateField(name, nameError, 3, "Name must be at least 3 characters")) isValid = false;
    if (!validateEmail(email, emailError)) isValid = false;
    if (!validateField(message, messageError, 10, "Message must be minimum 10 characters")) isValid = false;

    if (isValid) {
        document.getElementById("successPopup").style.display = "block";
        form.reset();

        setTimeout(() => {
            document.getElementById("successPopup").style.display = "none";
        }, 3000);
    }
});
