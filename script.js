document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggleSkills");
  const skillsList = document.getElementById("skills");

  toggleBtn.addEventListener("click", () => {
    if (skillsList.style.display === "none") {
      skillsList.style.display = "block";
      toggleBtn.textContent = "Hide Skills";
    } else {
      skillsList.style.display = "none";
      toggleBtn.textContent = "Show Skills";
    }
  });
});
