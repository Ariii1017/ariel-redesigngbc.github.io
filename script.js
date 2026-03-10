const filterToggle = document.getElementById("filterToggle");
const filterPanel = document.getElementById("filterPanel");

if (filterToggle && filterPanel) {
  filterToggle.addEventListener("click", () => {
    filterPanel.classList.toggle("show");
  });
}

const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(button => {
  button.addEventListener("click", () => {
    const target = button.getAttribute("data-tab");
    const targetContent = document.getElementById(target);

    tabButtons.forEach(btn => btn.classList.remove("active"));
    tabContents.forEach(content => content.classList.remove("active"));

    button.classList.add("active");

    if (targetContent) {
      targetContent.classList.add("active");
    }
  });
});
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});