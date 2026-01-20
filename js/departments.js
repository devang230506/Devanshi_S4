$(document).ready(function () {
    const container = $('#departments-container');
    const searchInput = $('#dept-search');
    let departmentsData = [];

    // Check Context
    const context = typeof getContext === 'function' ? getContext() : null;

    if (!context) {
        container.html(`
            <div class="col-12 text-center py-5">
                <i class="fas fa-university fa-4x text-muted mb-3"></i>
                <h4 class="text-muted">Please select a College and Field from the Home page.</h4>
                <a href="../index.html" class="btn btn-primary mt-2">Go Home</a>
            </div>
        `);
        return;
    }

    // Load Data from Global Store
    if (typeof CAMPUS_DATA !== 'undefined' && CAMPUS_DATA[context.collegeId] && CAMPUS_DATA[context.collegeId].fields[context.fieldId]) {
        // Update Title/Header to show context (Optional but good UX)
        $('.section-title').text(`Our Departments - ${context.collegeName} (${context.fieldName})`);

        departmentsData = CAMPUS_DATA[context.collegeId].fields[context.fieldId].departments || [];
        renderDepartments(departmentsData);
    } else {
        container.html('<div class="col-12 text-center text-danger">Error loading data for the selected campus.</div>');
    }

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
        if (!departmentsData) return;

        const filtered = departmentsData.filter(dept =>
            dept.name.toLowerCase().includes(searchTerm) ||
            dept.description.toLowerCase().includes(searchTerm)
        );
        renderDepartments(filtered);
    });
});
