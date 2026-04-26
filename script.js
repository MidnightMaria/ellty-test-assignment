const allPagesCheckbox = document.getElementById("allPages");
const pageCheckboxes = Array.from(document.querySelectorAll(".page-checkbox"));

function updateAllPagesState() {
  const everyPageSelected = pageCheckboxes.every((checkbox) => checkbox.checked);
  allPagesCheckbox.checked = everyPageSelected;
}

allPagesCheckbox.addEventListener("change", () => {
  pageCheckboxes.forEach((checkbox) => {
    checkbox.checked = allPagesCheckbox.checked;
  });
});

pageCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", updateAllPagesState);
});