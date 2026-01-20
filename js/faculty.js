$(document).ready(function () {
    const container = $('#faculty-container');
    const searchInput = $('#faculty-search');
    const deptFilter = $('#dept-filter');
    let facultyData = [];

    // Check Context
    const context = typeof getContext === 'function' ? getContext() : null;

    if (!context) {
        container.html(`
             <div class="col-12 text-center py-5">
                <i class="fas fa-users-slash fa-4x text-muted mb-3"></i>
                <h4 class="text-muted">Please select a College and Field from the Home page.</h4>
                <a href="../index.html" class="btn btn-primary mt-2">Go Home</a>
            </div>
        `);
        return;
    }

    if (typeof CAMPUS_DATA !== 'undefined' && CAMPUS_DATA[context.collegeId] && CAMPUS_DATA[context.collegeId].fields[context.fieldId]) {
        $('.section-title').text(`Faculty Members - ${context.collegeName}`);
        facultyData = CAMPUS_DATA[context.collegeId].fields[context.fieldId].faculty || [];

        // Populate Department Filter dynamically based on available faculty departments
        // Or can use the department list from the college data
        const uniqueDepts = [...new Set(facultyData.map(f => f.department))];
        deptFilter.find('option:not(:first)').remove(); // Remove old options except "All"
        uniqueDepts.forEach(dept => {
            deptFilter.append(`<option value="${dept}">${dept}</option>`);
        });

        renderFaculty(facultyData);
    } else {
        container.html('<div class="col-12 text-center text-danger">Error loading data.</div>');
    }

    // Render function
    function renderFaculty(faculty) {
        container.empty();
        if (faculty.length === 0) {
            container.html('<div class="col-12 text-center text-muted">No faculty members found.</div>');
            return;
        }

        $.each(faculty, function (index, f) {
            const card = `
                <div class="col-md-6 col-lg-4">
                    <div class="card card-custom h-100">
                         <div class="bg-light d-flex align-items-center justify-content-center" style="height: 200px;">
                             <img src="${f.image}" alt="${f.name}" class="img-fluid" style="max-height: 100%; width: 100%; object-fit: cover;">
                        </div>
                        <div class="card-body">
                            <h3 class="h5 card-title fw-bold">${f.name}</h3>
                            <p class="text-primary fw-bold mb-1 small">${f.designation}</p>
                            <p class="text-muted small mb-3">${f.department}</p>
                            <a href="mailto:${f.email}" class="btn btn-outline-primary btn-sm w-100">
                                <i class="fas fa-envelope me-2"></i>Email
                            </a>
                        </div>
                    </div>
                </div>
            `;
            container.append(card);
        });
    }

    // Filter Logic
    function filterFaculty() {
        const searchTerm = searchInput.val().toLowerCase();
        const deptValue = deptFilter.val();

        if (!facultyData) return;

        const filtered = facultyData.filter(f => {
            const matchesName = f.name.toLowerCase().includes(searchTerm);
            const matchesDept = deptValue === 'all' || f.department === deptValue;
            return matchesName && matchesDept;
        });

        renderFaculty(filtered);
    }

    searchInput.on('input', filterFaculty);
    deptFilter.on('change', filterFaculty);
});
