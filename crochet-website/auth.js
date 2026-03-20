/**
 * auth.js
 * Handles Firebase v10 Initialization and Phone Authentication flow.
 * No UI frameworks used. Vanilla JS binding.
 */

// --- 1. Import Firebase v10 Modular Web SDK ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
    getAuth, 
    RecaptchaVerifier, 
    signInWithPhoneNumber,
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";


// --- 2. Firebase App Initialization ---
// NOTE: Placeholder configuration as requested.
// You MUST replace these strings with actual Firebase Project settings to work.
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


// --- 3. Global Variables ---
let confirmationResult = null; // Stores the result from sendOTP to verify it later


// --- 4. DOM Elements Setup ---
const authBtn = document.getElementById('authBtn'); // Navbar generic button
const authModal = document.getElementById('authModal');
const closeAuth = document.getElementById('closeAuth');
const modalOverlay = document.getElementById('modalOverlay');

const phoneStep = document.getElementById('phoneStep');
const phoneNumberInput = document.getElementById('phoneNumber');
const sendCodeBtn = document.getElementById('sendCodeBtn');

const otpStep = document.getElementById('otpStep');
const otpCodeInput = document.getElementById('otpCode');
const verifyCodeBtn = document.getElementById('verifyCodeBtn');

const authMessage = document.getElementById('authMessage');


// --- 5. Auth State Listener ---
/**
 * Triggers continuously when the Authentication state changes (login/logout).
 * This dynamically updates the UI to show either "Login" or "My Account".
 */
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User successfully signed in
        authBtn.textContent = "My Account";
        // Convert button to logout action when logged in
        authBtn.onclick = () => {
            if (confirm("Do you want to sign out?")) {
                signOut(auth).then(() => {
                    alert("Signed out successfully.");
                }).catch(err => console.error(err));
            }
        };
        closeAuthModal(); // ensure modal hides upon successful load/login
    } else {
        // User is signed out or not logged in yet
        authBtn.textContent = "Login";
        // Button acts as modal trigger
        authBtn.onclick = openAuthModal;
    }
});


// --- 6. UI / Modal Functions ---
function openAuthModal() {
    authModal.classList.add('open');
    modalOverlay.classList.add('show');
    resetAuthUI(); // Start fresh at Step 1 every time
}

function closeAuthModal() {
    authModal.classList.remove('open');
    // Ensure overlay hides if cart isn't open
    if (!document.getElementById('cartSidebar').classList.contains('open')) {
        modalOverlay.classList.remove('show');
    }
}

/**
 * Resets the DOM display back to the "Phone Number" step
 * Clears input values and message warnings.
 */
function resetAuthUI() {
    phoneStep.classList.remove('hidden');
    otpStep.classList.add('hidden');
    phoneNumberInput.value = '';
    otpCodeInput.value = '';
    showMessage('', '');
}

/**
 * Utility to print feedback lines to the user
 * @param {string} msg 
 * @param {string} type - Either 'error' or 'success'
 */
function showMessage(msg, type = 'error') {
    authMessage.textContent = msg;
    authMessage.className = `auth-message ${type}`;
}

// Modal bindings
closeAuth.addEventListener('click', closeAuthModal);
modalOverlay.addEventListener('click', closeAuthModal);


// --- 7. Firebase RecaptchaVerifier Setup ---
/**
 * Instantiates the reCAPTCHA layer required by Firebase for SMS sending.
 * Using 'invisible' mode attached directly to the 'sendCodeBtn'.
 */
function setupRecaptcha() {
    if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(auth, 'sendCodeBtn', {
            'size': 'invisible',
            'callback': (response) => {
                // reCAPTCHA solved, phone auth allowed.
                // We do not specifically trigger anything here because signInWithPhoneNumber will consume this Verifier implicitly.
            }
        });
    }
}


// --- 8. Step 1: Send OTP Phase ---
sendCodeBtn.addEventListener('click', () => {
    const phoneNumber = phoneNumberInput.value.trim();
    
    // Quick frontend validation: Must have length + Start with + (for country code)
    if (!phoneNumber || phoneNumber.length < 10 || !phoneNumber.startsWith('+')) {
        showMessage("Please enter a valid phone number with country code (e.g. +91...)");
        return;
    }

    setupRecaptcha(); // Initialize recaptcha before the firebase API fires
    const appVerifier = window.recaptchaVerifier;

    showMessage("Sending code...", "success");

    // Firebase API call to dispatch the SMS
    signInWithPhoneNumber(auth, phoneNumber, appVerifier)
        .then((result) => {
            // SMS sent natively
            confirmationResult = result; // Save token for Step 2
            
            // UI Toggle: Hide phone step, show OTP input step
            phoneStep.classList.add('hidden');
            otpStep.classList.remove('hidden');
            
            showMessage("OTP sent successfully!", "success");
        })
        .catch((error) => {
            // Fails dynamically (Invalid Number, Quota Exceeded, Recaptcha issues)
            console.error("Error during signInWithPhoneNumber", error);
            showMessage("Failed to send OTP. Confirm country code or try again later.");
            
            // Recaptcha reset prevents block on subsequent attempts
            if (window.recaptchaVerifier) {
                window.recaptchaVerifier.render().then(function(widgetId) {
                  grecaptcha.reset(widgetId);
                });
            }
        });
});


// --- 9. Step 2: Verify OTP Phase ---
verifyCodeBtn.addEventListener('click', () => {
    const code = otpCodeInput.value.trim();
    
    if (code.length !== 6) {
        showMessage("Please enter a valid 6-digit code.");
        return;
    }

    showMessage("Verifying...", "success");

    // We take the result saved in Step 1, and pass it the user's string
    confirmationResult.confirm(code)
        .then((result) => {
            // Firebase Auth successfully validates token!
            const user = result.user;
            console.log("User successfully signed in:", user);
            showMessage("Successfully signed in!", "success");
            
            // Note: The onAuthStateChanged listener above will automatically detect this success,
            // change the button to "My Account", and hide the modal!
        })
        .catch((error) => {
            console.error("Error verifying code", error);
            showMessage("Invalid verification code. Please try again.");
        });
});
