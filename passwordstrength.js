// Wait for the HTML page to load completely
document.addEventListener('DOMContentLoaded', function() {
    // Get the password input element by its ID
    const pwdInput = document.getElementById('pwdInput');

    // If the input exists, attach an event listener for input changes
    if (pwdInput) {
        pwdInput.addEventListener('input', checkPasswordStrength); // Call checkPasswordStrength whenever user types
    }
});

// Function to switch between tabs (Strength / Generate)
function switchTab(tabName) {
    // Get elements related to password strength and generator
    const pwdStrength = document.getElementById("pwd-strength");
    const pwdGen = document.getElementById("pwd-gen");
    const tabStrength = document.getElementById("tab-strength");
    const tabGen = document.getElementById("tab-generate");

    // If 'strength' tab is selected
    if (tabName === 'strength') {
        pwdStrength.style.display = 'block'; // Show strength section
        pwdGen.style.display = 'none';       // Hide generator section
        tabStrength.classList.add('active'); // Highlight strength tab
        tabGen.classList.remove('active');   // Unhighlight generate tab
    } else { // If 'generate' tab is selected
        pwdGen.style.display = 'block';      // Show generator section
        pwdStrength.style.display = 'none';  // Hide strength section
        tabGen.classList.add('active');      // Highlight generate tab
        tabStrength.classList.remove('active'); // Unhighlight strength tab
    }
}

// Function to show/hide password text
function togglePassword() {
    const input = document.getElementById("pwdInput"); // Get password input
    const toggle = document.querySelector(".toggle-password"); // Get toggle button

    if (input.type === "password") { // If currently hidden
        input.type = "text";          // Show password
        toggle.textContent = "Hide Password"; // Change button text
    } else { // If currently visible
        input.type = "password";      // Hide password
        toggle.textContent = "Show Password"; // Change button text
    }
}

// Function to check the strength of the password
function checkPasswordStrength() {
    const passwordInput = document.getElementById('pwdInput'); // Get input element
    const strengthBar = document.getElementById('strengthBar'); // Get strength bar element
    const strengthText = document.getElementById('strengthText'); // Get strength text element

    if (!passwordInput || !strengthBar || !strengthText) return; // Exit if elements not found

    const password = passwordInput.value; // Get current password value
    let strength = 0; // Initialize strength score

    // Check different password requirements
    const requirements = {
        length: password.length >= 8,                  // At least 8 characters
        uppercase: /[A-Z]/.test(password),            // Contains uppercase
        lowercase: /[a-z]/.test(password),            // Contains lowercase
        number: /[0-9]/.test(password),               // Contains number
        special: /[^A-Za-z0-9]/.test(password)        // Contains special character
    };

    // Update UI to show which requirements are met
    document.getElementById('req-length').classList.toggle('met', requirements.length);
    document.getElementById('req-uppercase').classList.toggle('met', requirements.uppercase);
    document.getElementById('req-lowercase').classList.toggle('met', requirements.lowercase);
    document.getElementById('req-number').classList.toggle('met', requirements.number);
    document.getElementById('req-special').classList.toggle('met', requirements.special);

    // Calculate strength score
    strength = Object.values(requirements).filter(Boolean).length;

    let strengthClass = ''; // CSS class for strength bar
    let strengthLabel = ''; // Text label for strength
    let widthPercent = 0;   // Width of strength bar

    // Determine strength level
    if (password.length === 0) { // No password
        strengthLabel = '';
        widthPercent = 0;
    } else if (strength <= 2) { // Weak
        strengthClass = 'weak';
        strengthLabel = '❌ Weak Password';
        widthPercent = 25;
    } else if (strength === 3) { // Fair
        strengthClass = 'fair';
        strengthLabel = '⚠️ Fair Password';
        widthPercent = 50;
    } else if (strength === 4) { // Good
        strengthClass = 'good';
        strengthLabel = '✓ Good Password';
        widthPercent = 75;
    } else { // Strong
        strengthClass = 'strong';
        strengthLabel = '✓✓ Strong Password';
        widthPercent = 100;
    }

    // Update strength bar UI
    strengthBar.style.width = widthPercent + '%';
    strengthBar.className = 'strength-bar bar-' + strengthClass;
    strengthText.textContent = strengthLabel;
    strengthText.className = 'strength-text strength-' + strengthClass;
}

// Function to generate a random password
function generate(length = 12) {
    // Define character sets
    const upperCaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowerCaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const specialChars = '!@#$%^&*()-_+=<>?';

    // Combine all character sets
    const allChars = upperCaseChars + lowerCaseChars + numberChars + specialChars;

    // Ensure minimum password length
    const passwordLength = Math.max(8, length);

    // Start password with at least one character from each set
    let password = '';
    password += upperCaseChars.charAt(Math.floor(Math.random() * upperCaseChars.length));
    password += lowerCaseChars.charAt(Math.floor(Math.random() * lowerCaseChars.length));
    password += numberChars.charAt(Math.floor(Math.random() * numberChars.length));
    password += specialChars.charAt(Math.floor(Math.random() * specialChars.length));

    // Fill remaining password length randomly
    for (let i = password.length; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * allChars.length);
        password += allChars.charAt(randomIndex);
    }

    // Shuffle the password to randomize character positions
    password = password.split('').sort(() => 0.5 - Math.random()).join('');

    // Display the generated password
    document.getElementById("passOut").value = password;
}

// Function to reset password output field
function reset() {
    document.getElementById("passOut").value = "Your password will appear here";
}

// Function to copy generated password to clipboard
function copyPassword() {
    const pwdOutput = document.getElementById("passOut"); // Get password output element
    const copyMessage = document.getElementById("copyMessage"); // Get message element

    // Copy password to clipboard
    navigator.clipboard.writeText(pwdOutput.value)
        .then(() => {
            copyMessage.textContent = 'Copied!'; // Show confirmation message
            setTimeout(() => {
                copyMessage.textContent = ''; // Clear message after 2 seconds
            }, 2000); //The number 2000 tells the browser to wait 2 seconds before clearing the “Copied!” text from the screen.
        });
}
