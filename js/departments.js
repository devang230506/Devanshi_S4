$(document).ready(function () {
    const container = $('#departments-container');
    const searchInput = $('#dept-search');
    let departmentsData = [];

    // Fetch JSON data using jQuery
    $.getJSON('../data/departments.json')
        .done(function (data) {
            departmentsData = data;
            renderDepartments(departmentsData);
        })
        .fail(function (jqxhr, textStatus, error) {
            console.error("Request Failed: " + textStatus + ", " + error);
            container.html('<div class="col-12 text-center text-danger">Failed to load departments data.</div>');
        });

    // Render function
    function renderDepartments(departments) {
        container.empty();
        if (departments.length === 0) {
            container.html('<div class="col-12 text-center text-muted">No departments found matching your search.</div>');
            return;
        }

        $.each(departments, function (index, dept) {
            const coursesList = dept.courses.map(course => `<span class="badge bg-light text-dark border me-1">${course}</span>`).join('');

            const card = `
                <div class="col-md-6 col-lg-4">
                    <div class="card card-custom h-100">
                        <div class="card-body text-center p-4">
                            <i class="fas ${dept.icon || 'fa-building'} fa-3x text-primary mb-3"></i>
                            <h3 class="h5 card-title fw-bold">${dept.name}</h3>
                            <p class="text-muted small"><strong>Head:</strong> ${dept.head}</p>
                            <p class="card-text">${dept.description}</p>
                            <div class="mt-3 text-start">
                                <small class="text-muted fw-bold d-block mb-2">Courses Offered:</small>
                                <div>${coursesList}</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.append(card);
        });
    }

    // Search functionality
    searchInput.on('input', function () {
        const searchTerm = $(this).val().toLowerCase();
        const filtered = departmentsData.filter(dept =>
            dept.name.toLowerCase().includes(searchTerm) ||
            dept.description.toLowerCase().includes(searchTerm)
        );
        renderDepartments(filtered);
    });
});
