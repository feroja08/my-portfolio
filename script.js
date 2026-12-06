
console.log("Welcome to my portfolio!");

const projects = document.querySelectorAll(".project");

projects.forEach(project => {
    project.addEventListener("mouseenter", () => {
        project.style.transform = "translateY(-5px)";
    });

    project.addEventListener("mouseleave", () => {
        project.style.transform = "translateY(0)";
    });
});
