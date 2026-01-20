/**
 * Smart Campus - Client-Side Authentication (Mock)
 * Handles Modal Injection, Login/Signup/Logout Logic, and Validation
 */

$(document).ready(function () {
    // 1. Inject Modals into DOM
    injectAuthModals();

    // 2a. Inject Campus Selector Modals/UI
    injectCampusSelector();

    // 2. Check Auth State on Load
    checkAuthState();

    // 3. Global Event Listeners
    setupAuthEventListeners();
    setupContextEventListeners();
});

// --- Auth State Management ---
function checkAuthState() {
    const user = JSON.parse(localStorage.getItem('smartCampusUser'));
    const $loginBtn = $('#nav-login-btn');
    const $profileDropdown = $('#nav-profile-dropdown');
    const $campusSelector = $('#campus-selector-section');
    const $heroSection = $('.hero-section');

    if (user) {
        $loginBtn.addClass('d-none');
        $profileDropdown.removeClass('d-none');
        $('#profile-email').text(user.email);
        $('#profile-name').text(user.name || 'Student');

        // Show Campus Selector
        $campusSelector.removeClass('d-none');

        // Check if context is already set
        const context = getContext();
        if (context) {
            $('#campus-welcome-msg').text(`Welcome to ${context.collegeName} - ${context.fieldName} Department`).removeClass('d-none');
            $('#campus-selector-container').addClass('d-none'); // Hide selector if already selected? Or keep it to switch?
            // Let's keep selector visible but maybe minimized or just available to switch
            $('#campus-selector-container').removeClass('d-none');
        } else {
            $('#campus-welcome-msg').addClass('d-none');
            $('#campus-selector-container').removeClass('d-none');
        }

    } else {
        $loginBtn.removeClass('d-none');
        $profileDropdown.addClass('d-none');
        $campusSelector.addClass('d-none');
        $('#campus-welcome-msg').addClass('d-none');

        // As per requirement: "anyone visit website that time that display login or signup popup"
        // We can show it if not logged in, but maybe with a slight delay or check session flag to avoid annoying loop
        if (!sessionStorage.getItem('authPopupShown')) {
            setTimeout(() => {
                const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
                loginModal.show();
                sessionStorage.setItem('authPopupShown', 'true');
            }, 1000);
        }
    }
}

// --- DOM Injection ---
function injectAuthModals() {
    const modalsHtml = `
    <!-- Login Modal -->
    <div class="modal fade" id="loginModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header border-0">
                    <h5 class="modal-title fw-bold text-primary">Login</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4">
                    <form id="loginForm">
                        <div class="mb-3">
                            <label class="form-label">Email address</label>
                            <input type="email" class="form-control" id="loginEmail" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Password</label>
                            <input type="password" class="form-control" id="loginPassword" required>
                        </div>
                        <div class="d-grid mb-3">
                            <button type="submit" class="btn btn-primary">Login</button>
                        </div>
                        <p class="text-center small">Don't have an account? <a href="#" id="showSignup">Sign up</a></p>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <!-- Signup Modal -->
    <div class="modal fade" id="signupModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header border-0">
                    <h5 class="modal-title fw-bold text-primary">Sign Up</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4">
                    <form id="signupForm">
                        <div class="mb-3">
                            <label class="form-label">Full Name</label>
                            <input type="text" class="form-control" id="signupName" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Email address</label>
                            <input type="email" class="form-control" id="signupEmail" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Password</label>
                            <input type="password" class="form-control" id="signupPassword" required minlength="6">
                            <div class="form-text">Must be at least 6 characters long.</div>
                        </div>
                         <div class="mb-3">
                            <label class="form-label">Confirm Password</label>
                            <input type="password" class="form-control" id="signupConfirmPassword" required>
                        </div>
                        <div class="d-grid mb-3">
                            <button type="submit" class="btn btn-primary">Sign Up</button>
                        </div>
                        <p class="text-center small">Already have an account? <a href="#" id="showLogin">Login</a></p>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <!-- Change Password Modal -->
    <div class="modal fade" id="changePasswordModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header border-0">
                    <h5 class="modal-title fw-bold text-primary">Change Password</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4">
                    <form id="changePasswordForm">
                        <div class="mb-3">
                            <label class="form-label">Old Password</label>
                            <input type="password" class="form-control" id="oldPassword" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">New Password</label>
                            <input type="password" class="form-control" id="newPassword" required minlength="6">
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-warning text-white">Update Password</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
    `;

    $('body').append(modalsHtml);
}

function injectCampusSelector() {
    // Only inject if not already present (it's in index.html, but we can manage options here)
    // Actually, let's populate options provided CAMPUS_DATA is available
    if (typeof CAMPUS_DATA === 'undefined') return;

    const collegeSelect = $('#collegeSelect');
    if (collegeSelect.length === 0) return; // Not on page with selector

    collegeSelect.empty().append('<option value="" selected disabled>Select College</option>');

    $.each(CAMPUS_DATA, function (id, college) {
        collegeSelect.append(`<option value="${id}">${college.name}</option>`);
    });
}

// --- Context Logic ---
function setupContextEventListeners() {
    // On College Change -> Populate Fields
    $('#collegeSelect').on('change', function () {
        const collegeId = $(this).val();
        const fieldSelect = $('#fieldSelect');

        if (collegeId && CAMPUS_DATA[collegeId]) {
            fieldSelect.empty().append('<option value="" selected disabled>Select Field</option>');
            $.each(CAMPUS_DATA[collegeId].fields, function (fieldKey, fieldData) {
                fieldSelect.append(`<option value="${fieldKey}">${fieldData.name}</option>`);
            });
            fieldSelect.prop('disabled', false);
        } else {
            $('#fieldSelect').empty().append('<option value="" selected disabled>Select Field</option>').prop('disabled', true);
        }
    });

    // On Enter Campus
    $('#btn-enter-campus').on('click', function () {
        const collegeId = $('#collegeSelect').val();
        const fieldId = $('#fieldSelect').val();

        if (collegeId && fieldId) {
            setContext(collegeId, fieldId);
            alert(`Entered ${CAMPUS_DATA[collegeId].name} (${fieldId})`);
            location.reload(); // Reload to apply context globally (simplest way for now)
        } else {
            alert("Please select both a College and a Field.");
        }
    });
}

function setContext(collegeId, fieldId) {
    const context = {
        collegeId: collegeId,
        collegeName: CAMPUS_DATA[collegeId].name,
        fieldId: fieldId,
        fieldName: CAMPUS_DATA[collegeId].fields[fieldId].name
    };
    localStorage.setItem('smartCampusContext', JSON.stringify(context));
}

function getContext() {
    return JSON.parse(localStorage.getItem('smartCampusContext'));
}

function clearContext() {
    localStorage.removeItem('smartCampusContext');
}

// --- Event Logic ---
function setupAuthEventListeners() {
    // Switch Modals
    $(document).on('click', '#showSignup', function (e) {
        e.preventDefault();
        $('#loginModal').modal('hide');
        new bootstrap.Modal(document.getElementById('signupModal')).show();
    });

    $(document).on('click', '#showLogin', function (e) {
        e.preventDefault();
        $('#signupModal').modal('hide');
        new bootstrap.Modal(document.getElementById('loginModal')).show();
    });

    // Login Form Submit
    $(document).on('submit', '#loginForm', function (e) {
        e.preventDefault();
        const email = $('#loginEmail').val();
        const password = $('#loginPassword').val();

        // Validation & Check (Simple Mock)
        const storedUser = JSON.parse(localStorage.getItem('smartCampusUser_' + email));

        if (storedUser && storedUser.password === password) {
            localStorage.setItem('smartCampusUser', JSON.stringify(storedUser));
            $('#loginModal').modal('hide');
            checkAuthState();
            alert('Login Successful!');
        } else {
            alert('Invalid Email or Password.');
        }
    });

    // Signup Form Submit
    $(document).on('submit', '#signupForm', function (e) {
        e.preventDefault();
        const name = $('#signupName').val();
        const email = $('#signupEmail').val();
        const password = $('#signupPassword').val();
        const confirmPassword = $('#signupConfirmPassword').val();

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        // Check if user exists
        if (localStorage.getItem('smartCampusUser_' + email)) {
            alert("User already exists with this email!");
            return;
        }

        const newUser = { name, email, password };
        localStorage.setItem('smartCampusUser_' + email, JSON.stringify(newUser)); // 'DB' store
        localStorage.setItem('smartCampusUser', JSON.stringify(newUser)); // Session store

        $('#signupModal').modal('hide');
        checkAuthState();
        alert('Signup Successful! You are logged in.');
    });

    // Logout
    $(document).on('click', '#btn-logout', function (e) {
        e.preventDefault();
        localStorage.removeItem('smartCampusUser');
        clearContext(); // Clear context on logout
        checkAuthState();
    });

    // Change Password Trigger
    $(document).on('click', '#btn-change-password', function (e) {
        e.preventDefault();
        new bootstrap.Modal(document.getElementById('changePasswordModal')).show();
    });

    // Change Password Submit
    $(document).on('submit', '#changePasswordForm', function (e) {
        e.preventDefault();
        const user = JSON.parse(localStorage.getItem('smartCampusUser'));
        if (!user) return; // Should Not Happen

        const oldPass = $('#oldPassword').val();
        const newPass = $('#newPassword').val();

        if (user.password !== oldPass) {
            alert("Incorrect Old Password!");
            return;
        }

        user.password = newPass;
        // Update both Session and 'DB'
        localStorage.setItem('smartCampusUser', JSON.stringify(user));
        localStorage.setItem('smartCampusUser_' + user.email, JSON.stringify(user));

        $('#changePasswordModal').modal('hide');
        alert("Password Updated Successfully!");
        // Clear Form
        $('#changePasswordForm')[0].reset();
    });
}
