
// NEXORA - Main JavaScript

function searchJobs() {
    const keyword = document.getElementById("homeSearch").value.trim();
    const location = document.getElementById("homeLocation").value;

    localStorage.setItem("nexoraSearchKeyword", keyword);
    localStorage.setItem("nexoraSearchLocation", location);

    window.location.href = "jobs.html";
}

// Smooth scroll for internal sections
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});
