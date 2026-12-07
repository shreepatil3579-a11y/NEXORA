
// =====================================
// NEXORA - JOB SEARCH & FILTER SYSTEM
// =====================================

document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("jobSearch");
    const locationFilter = document.getElementById("locationFilter");
    const typeFilter = document.getElementById("typeFilter");

    if (!searchInput || !locationFilter || !typeFilter) return;

    // Get search values from Homepage
    const savedKeyword = localStorage.getItem("nexoraSearchKeyword") || "";
    const savedLocation = localStorage.getItem("nexoraSearchLocation") || "";

    searchInput.value = savedKeyword;
    locationFilter.value = savedLocation;

    // Automatically apply homepage search
    filterJobs();

    // Live filtering
    searchInput.addEventListener("input", filterJobs);
    locationFilter.addEventListener("change", filterJobs);
    typeFilter.addEventListener("change", filterJobs);
});

function filterJobs() {
    const keyword = document.getElementById("jobSearch").value
        .trim().toLowerCase();

    const location = document.getElementById("locationFilter").value;
    const type = document.getElementById("typeFilter").value;

    const jobCards = document.querySelectorAll("#jobList .job-card");
    const jobCount = document.getElementById("jobCount");
    const noJobs = document.getElementById("noJobs");

    let visibleJobs = 0;

    jobCards.forEach(card => {
        const title = card.dataset.title.toLowerCase();
        const jobLocation = card.dataset.location;
        const jobType = card.dataset.type;

        const matchesKeyword =
            keyword === "" || title.includes(keyword);

        const matchesLocation =
            location === "" || jobLocation === location;

        const matchesType =
            type === "" || jobType === type;

        if (matchesKeyword && matchesLocation && matchesType) {
            card.style.display = "";
            visibleJobs++;
        } else {
            card.style.display = "none";
        }
    });

    jobCount.textContent = `${visibleJobs} Jobs Available`;

    if (noJobs) {
        noJobs.hidden = visibleJobs !== 0;
    }
}
