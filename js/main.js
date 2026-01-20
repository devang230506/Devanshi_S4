// Smart Campus - Main JavaScript (jQuery Version)

$(document).ready(function () {
    // Dynamic Copyright Year
    $('#current-year').text(new Date().getFullYear());

    // Highlight Active Link based on URL
    var path = window.location.href;

    // Iterate through nav links
    $('.nav-link').each(function () {
        if (this.href === path) {
            $(this).addClass('active');
        } else {
            $(this).removeClass('active');
        }
    });

    // Handle "Back out of subfolder" case for active link logic if needed
    // e.g., if we are in /html/departments.html, we want the Departments link active
});
