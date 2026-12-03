
document.addEventListener("DOMContentLoaded", () => {

    // Load all bookings when the page opens
    loadAllReports();

    // Search forms
    document.getElementById("formDates")
        .addEventListener("submit", searchDates);

    document.getElementById("formCapacity")
        .addEventListener("submit", searchCapacity);

    document.getElementById("formStatus")
        .addEventListener("submit", searchStatus);

    // Scroll immediately when the search buttons are clicked
    document.getElementById("btnSearchDates")
        .addEventListener("click", scrollToResults);

    document.getElementById("btnSearchCapacity")
        .addEventListener("click", scrollToResults);

    document.getElementById("btnSearchStatus")
        .addEventListener("click", scrollToResults);

    // Show all bookings
    document.getElementById("btnAll")
        .addEventListener("click", () => {
            loadAllReports();
            scrollToResults();
        });

});


/* SCROLL TO REPORT RESULTS */
function scrollToResults() {

    const results = document.getElementById("reportResults");

    if (results) {
        const position =
            results.getBoundingClientRect().top +
            window.scrollY - 20;

        window.scrollTo({
            top: position,
            behavior: "smooth"
        });
    }

}


/* DISPLAY BOOKINGS IN ASCENDING BOOKING ID ORDER */
function displayReport(bookings, title) {

    bookings.sort((a, b) =>
        Number(a.bookingId) - Number(b.bookingId)
    );

    document.getElementById("reportTitle").textContent = title;

    document.getElementById("resultCount").textContent =
        "Total bookings found: " + bookings.length;

    document.getElementById("reportBody").innerHTML =
        bookings.map(b => `
            <tr>
                <td>${escapeHtml(b.bookingId)}</td>
                <td>${escapeHtml(b.customerName)}</td>
                <td>${escapeHtml(b.hallName)}</td>
                <td>${escapeHtml(b.eventDate)}</td>
                <td>${escapeHtml(b.hallCapacity)}</td>
                <td>${money(b.rentAmount)}</td>
                <td>${statusBadge(b.bookingStatus)}</td>
            </tr>
        `).join("");

    document.getElementById("emptyReport")
        .classList.toggle("d-none", bookings.length > 0);

}


/* SHOW ALL BOOKINGS */
async function loadAllReports() {

    try {

        const bookings = await apiRequest(API_URL);

        displayReport(bookings, "All Bookings");

    } catch (error) {

        showMessage(error.message);

    }

}


/* SEARCH BY EVENT DATE */
async function searchDates(event) {

    event.preventDefault();

    const start = document.getElementById("repStart").value;
    const end = document.getElementById("repEnd").value;

    if (!start || !end || start > end) {

        showMessage("Select a valid date range.");

        return;

    }

    try {

        const bookings = await apiRequest(
            `${API_URL}/reports/dates?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`
        );

        displayReport(bookings, "Bookings by Date");

    } catch (error) {

        showMessage(error.message);

    }

}


/* SEARCH BY CAPACITY */
async function searchCapacity(event) {

    event.preventDefault();

    const capacity = document.getElementById("repCapacity").value;

    if (
        !capacity ||
        !Number.isInteger(Number(capacity)) ||
        Number(capacity) < 51
    ) {

        showMessage("Enter a valid capacity of at least 51.");

        return;

    }

    try {

        const bookings = await apiRequest(
            `${API_URL}/reports/capacity?minCapacity=${encodeURIComponent(capacity)}`
        );

        displayReport(bookings, "Bookings by Capacity");

    } catch (error) {

        showMessage(error.message);

    }

}


/* SEARCH BY BOOKING STATUS */
async function searchStatus(event) {

    event.preventDefault();

    const status = document.getElementById("repStatus").value;

    try {

        const bookings = await apiRequest(
            `${API_URL}/reports/status?status=${encodeURIComponent(status)}`
        );

        displayReport(
            bookings,
            "Bookings by Status: " + status
        );

    } catch (error) {

        showMessage(error.message);

    }

}
