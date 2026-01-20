$(document).ready(function () {
    const eventsContainer = $('#events-container');
    const noticesContainer = $('#notices-container');

    // Fetch Events (JSON)
    $.getJSON('../data/events.json')
        .done(function (data) {
            renderEvents(data);
        })
        .fail(function () {
            eventsContainer.html('<p class="text-danger">Error loading events.</p>');
        });

    // Fetch Notices (XML)
    $.ajax({
        type: "GET",
        url: "../data/notices.xml",
        dataType: "xml",
        success: function (xml) {
            renderNotices(xml);
        },
        error: function () {
            noticesContainer.html('<div class="p-3 text-center text-danger">Error loading notices.</div>');
        }
    });

    function renderEvents(events) {
        if (events.length === 0) {
            eventsContainer.html('<p class="text-muted">No upcoming events.</p>');
            return;
        }

        events.sort((a, b) => new Date(a.date) - new Date(b.date));
        eventsContainer.empty();

        $.each(events, function (i, event) {
            const card = `
                <div class="card card-custom mb-3">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-2">
                            <h5 class="card-title fw-bold mb-0">${event.title}</h5>
                            <span class="badge rounded-pill text-bg-warning text-dark">${event.type}</span>
                        </div>
                        <div class="d-flex flex-wrap gap-3 text-muted small mb-3">
                            <span><i class="far fa-calendar-alt me-1"></i> ${event.date}</span>
                            <span><i class="far fa-clock me-1"></i> ${event.time}</span>
                            <span><i class="fas fa-map-marker-alt me-1"></i> ${event.location}</span>
                        </div>
                        <p class="card-text">${event.description}</p>
                    </div>
                </div>
            `;
            eventsContainer.append(card);
        });
    }

    function renderNotices(xmlDoc) {
        const notices = $(xmlDoc).find('notice');
        noticesContainer.empty();

        if (notices.length === 0) {
            noticesContainer.html('<div class="p-3 text-center text-muted">No new notices.</div>');
            return;
        }

        notices.each(function () {
            const title = $(this).find('title').text();
            const date = $(this).find('date').text();
            const content = $(this).find('content').text();
            const priority = $(this).attr('priority');

            let badgeClass = 'bg-info';
            if (priority === 'high') badgeClass = 'bg-danger';
            if (priority === 'medium') badgeClass = 'bg-warning text-dark';
            if (priority === 'low') badgeClass = 'bg-secondary';

            const item = `
                <div class="list-group-item">
                    <div class="d-flex w-100 justify-content-between align-items-center mb-1">
                        <h6 class="mb-0 fw-bold text-primary">${title}</h6>
                        <span class="badge ${badgeClass} rounded-pill" style="font-size: 0.65rem;">${priority.toUpperCase()}</span>
                    </div>
                    <small class="text-muted d-block mb-2"><i class="far fa-calendar me-1"></i> ${date}</small>
                    <p class="mb-1 small">${content}</p>
                </div>
            `;
            noticesContainer.append(item);
        });
    }
});
