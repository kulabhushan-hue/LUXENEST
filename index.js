// Minimal logic to clear the field when focus leaves the search area.
document.addEventListener("DOMContentLoaded", () => {
    const searchBox = document.getElementById("searchBox");
    const searchInput = document.getElementById("searchInput");
    const radialGroup = document.querySelector(".menu-radial-group");

    if (!searchBox || !searchInput) return;

    document.addEventListener("click", (event) => {
        if (!searchBox.contains(event.target)) {
            searchInput.value = "";
            searchInput.blur();
        }
    });

    if (!radialGroup) return;

    let hideTimer;

    const showGallery = () => {
        clearTimeout(hideTimer);
        radialGroup.classList.add("is-active");
    };

    const hideGallery = () => {
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            radialGroup.classList.remove("is-active");
        }, 1600);
    };

    radialGroup.addEventListener("mouseenter", showGallery);
    radialGroup.addEventListener("mouseleave", hideGallery);
});
