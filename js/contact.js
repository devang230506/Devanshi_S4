$(document).ready(function () {
    const form = $('#contactForm');

    form.on('submit', function (e) {
        e.preventDefault();

        // Reset validation state
        form.removeClass('was-validated');
        form.find('.is-invalid').removeClass('is-invalid');

        let isValid = true;

        // Name Validation
        const nameInput = $('#name');
        if (nameInput.val().trim() === '') {
            nameInput.addClass('is-invalid');
            isValid = false;
        }

        // Email Validation
        const emailInput = $('#email');
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.val())) {
            emailInput.addClass('is-invalid');
            isValid = false;
        }

        // Message Validation
        const msgInput = $('#message');
        if (msgInput.val().trim() === '') {
            msgInput.addClass('is-invalid');
            isValid = false;
        }

        if (isValid) {
            alert('Thank you for contacting us! We will get back to you soon.');
            form[0].reset();
            form.find('.is-invalid').removeClass('is-invalid');
        }
    });

    // Real-time validation removal
    $('.form-control').on('input', function () {
        $(this).removeClass('is-invalid');
    });
});
