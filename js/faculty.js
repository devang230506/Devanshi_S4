$(document).ready(function () {
    const container = $('#faculty-container');
    const searchInput = $('#faculty-search');
    const deptFilter = $('#dept-filter');
    let facultyData = [];

    // Fetch JSON data
    $.getJSON('../data/faculty.json')
        .done(function (data) {
            facultyData = data;
            renderFaculty(facultyData);
        })
        .fail(function () {
            container.html('<div class="col-12 text-center text-danger">Failed to load faculty data.</div>');
        });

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
