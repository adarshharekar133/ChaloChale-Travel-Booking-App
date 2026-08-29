document.addEventListener("DOMContentLoaded", function () {
    const viewMoreBtn = document.getElementById("viewMoreDestinations");
    const moreDestinations = document.querySelectorAll(".more-destination");

    if (!viewMoreBtn || moreDestinations.length === 0) {
        return;
    }

    viewMoreBtn.addEventListener("click", function () {
        const expanded = viewMoreBtn.getAttribute("aria-expanded") === "true";

        moreDestinations.forEach(function (card) {
            card.classList.toggle("d-none", expanded);
        });

        viewMoreBtn.setAttribute("aria-expanded", String(!expanded));
        viewMoreBtn.textContent = expanded ? "View More" : "View Less";
    });
});
