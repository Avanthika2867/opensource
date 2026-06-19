const bar = document.getElementById("bar");
const menu = document.getElementById("menu");

if(bar) {
    bar .addEventListener("click", () => {
        menu.classList.toggle("active");
    });
    }
const filterButtons = document.querySelectorAll(".job-id li");
const jobs = document.querySelectorAll(".jlist");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const target = button.dataset.target;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        jobs.forEach(job => {
            if (target === "all" || job.dataset.item === target) {
                job.style.display = "flex";
            } else {
                job.style.display = "none";
            }
        });

    });
});