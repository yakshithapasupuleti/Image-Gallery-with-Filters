const filterButtons = document.querySelectorAll(".filter-btn");
const images = document.querySelectorAll(".image-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        images.forEach(image => {
            if (filter === "all" || image.classList.contains(filter)) {
                image.classList.remove("hide");
            } else {
                image.classList.add("hide");
            }
        });
    });
});
