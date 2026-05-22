const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".recipe-card");
const searchInput = document.querySelector("#recipeSearch");
const saveButtons = document.querySelectorAll(".save-button");

let activeFilter = "all";
const savedRecipes = new Set(JSON.parse(localStorage.getItem("savedRecipes") || "[]"));

function syncSavedButtons() {
  saveButtons.forEach((button) => {
    const recipeName = button.dataset.save;
    const isSaved = savedRecipes.has(recipeName);
    button.classList.toggle("saved", isSaved);
    button.setAttribute(
      "aria-label",
      `${isSaved ? "Remove" : "Save"} ${recipeName}`
    );
  });
}

function updateCards() {
  const query = searchInput.value.trim().toLowerCase();

  cards.forEach((card) => {
    const matchesFilter =
      activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.title.toLowerCase().includes(query);
    card.hidden = !(matchesFilter && matchesSearch);
  });
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    updateCards();
  });
});

searchInput.addEventListener("input", updateCards);

saveButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const recipeName = button.dataset.save;

    if (savedRecipes.has(recipeName)) {
      savedRecipes.delete(recipeName);
    } else {
      savedRecipes.add(recipeName);
    }

    localStorage.setItem("savedRecipes", JSON.stringify([...savedRecipes]));
    syncSavedButtons();
  });
});

syncSavedButtons();
