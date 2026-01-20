$(document).ready(function () {
    const eventsContainer = $('#events-container');
    const noticesContainer = $('#notices-container');

    // Check Context
    const context = typeof getContext === 'function' ? getContext() : null;

    if (!context) {
        eventsContainer.html(`
             <div class="p-4 text-center">
                <h5 class="text-muted">Please select a College on the Home page.</h5>
            </div>
        `);
        noticesContainer.html('<div class="p-3 text-center text-muted">No notices available.</div>');
        return;
    }

    if (typeof CAMPUS_DATA !== 'undefined' && CAMPUS_DATA[context.collegeId] && CAMPUS_DATA[context.collegeId].fields[context.fieldId]) {
        $('.section-title').text(`Events & Notices - ${context.collegeName}`);
        const eventsData = CAMPUS_DATA[context.collegeId].fields[context.fieldId].events || [];
        renderEvents(eventsData);

        // For now, notices are not in our mock data structure. We can either add them or just show a placeholder.
        // Let's show a placeholder or generic notices.
        noticesContainer.html('<div class="p-3 text-center text-muted">No new notices for this department.</div>');

    } else {
        eventsContainer.html('<p class="text-danger">Error loading events.</p>');
    }

    function renderEvents(events) {
        if (events.length === 0) {
            eventsContainer.html('<p class="text-muted">No upcoming events.</p>');
            return;
        }

        // events.sort((a, b) => new Date(a.date) - new Date(b.date)); // Sort if needed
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
});
