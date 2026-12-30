document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
}

const filters = document.querySelectorAll(".filter");
const projectRows = document.querySelectorAll(".project-row[data-category]");

filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const selected = button.dataset.filter;
  projectRows.forEach(row => {
    row.hidden = selected !== "all" && !row.dataset.category.split(" ").includes(selected);
  });
}));
