$(document).ready(function () {
    const tableBody = $('#resources-table-body');
    const filterBtns = $('.filter-btn');
    let resourcesData = [];

    // Fetch JSON
    $.getJSON('../data/resources.json')
        .done(function (data) {
            resourcesData = data;
            renderResources(resourcesData);
        })
        .fail(function () {
            tableBody.html('<tr><td colspan="5" class="text-center text-danger py-4">Failed to load resources.</td></tr>');
        });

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

        if (category === 'all') {
            renderResources(resourcesData);
        } else {
            const filtered = resourcesData.filter(item => item.category === category);
            renderResources(filtered);
        }
    });
});
