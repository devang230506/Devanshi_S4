$(document).ready(function () {
    const tableBody = $('#resources-table-body');
    const filterBtns = $('.filter-btn');
    let resourcesData = [];

    // Check Context
    const context = typeof getContext === 'function' ? getContext() : null;

    if (!context) {
        tableBody.html('<tr><td colspan="5" class="text-center text-muted py-4">Please select a College from the Home page.</td></tr>');
        return;
    }

    if (typeof CAMPUS_DATA !== 'undefined' && CAMPUS_DATA[context.collegeId] && CAMPUS_DATA[context.collegeId].fields[context.fieldId]) {
        $('.section-title').text(`Digital Resources - ${context.collegeName}`);
        resourcesData = CAMPUS_DATA[context.collegeId].fields[context.fieldId].resources || [];
        renderResources(resourcesData);
    } else {
        tableBody.html('<tr><td colspan="5" class="text-center text-danger py-4">Failed to load resources.</td></tr>');
    }

    function renderResources(items) {
        tableBody.empty();
        if (items.length === 0) {
            tableBody.html('<tr><td colspan="5" class="text-center text-muted py-4">No resources found.</td></tr>');
            return;
        }

        $.each(items, function (i, item) {
            const row = `
                <tr>
                    <td class="fw-bold">${item.title}</td>
                    <td>${item.subject}</td>
                    <td><span class="badge bg-secondary">${item.category}</span></td>
                    <td class="text-muted small">${item.size}</td>
                    <td class="text-end">
                        <a href="${item.link}" class="btn btn-sm btn-outline-primary">
                            <i class="fas fa-download me-1"></i> Download
                        </a>
                    </td>
                </tr>
            `;
            tableBody.append(row);
        });
    }

    // Filter Click Handlers
    filterBtns.on('click', function () {
        filterBtns.removeClass('active');
        $(this).addClass('active');

        const category = $(this).data('category');

        if (!resourcesData) return;

        if (category === 'all') {
            renderResources(resourcesData);
        } else {
            const filtered = resourcesData.filter(item => item.category === category);
            renderResources(filtered);
        }
    });
});
