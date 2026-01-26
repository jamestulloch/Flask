document.addEventListener('DOMContentLoaded', function() {
    const calendarEl = document.getElementById('booking-calendar');
    const hotelSelect = document.getElementById('hotel-select');

    let calendar = null;

    function loadCalendar(hotel_id) {
        if (calendar) {
            calendar.destroy();  // destroy previous calendar
        }

        calendar = new FullCalendar.Calendar(calendarEl, {
            initialView: 'dayGridMonth',
            height: 'auto',
            selectable: true,
            headerToolbar: {
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek,timeGridDay'
            },
            events: `/api/bookings/${hotel_id}`,
            eventDidMount: function(info) {
                if (info.event.extendedProps.price) {
                    info.el.setAttribute('title', `Price: £${info.event.extendedProps.price}`);
                }
            },
            select: function(selectionInfo) {
                const date = selectionInfo.startStr;
                const price = prompt(`Enter your booking amount for ${date}:`);

                if (price !== null) {
                    fetch(`/api/bookings/${hotel_id}`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ date: date, price: price })
                    })
                    .then(res => res.json())
                    .then(data => {
                        if (data.success) {
                            alert(`Booking confirmed for ${date} at £${price}`);
                            calendar.refetchEvents();  // refresh calendar
                        } else {
                            alert(`Error: ${data.error}`);
                        }
                    });
                }
            }
        });

        calendar.render();
    }

    // Load calendar for first hotel by default
    loadCalendar(hotelSelect.value);

    // Reload calendar when hotel changes
    hotelSelect.addEventListener('change', function() {
        loadCalendar(this.value);
    });
});
