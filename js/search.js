const searchInput = document.getElementById("productSearch");
const categoryFilter = document.getElementById("categoryFilter");
const productCards = document.querySelectorAll(".product-card");

function filterProducts() {
  const searchValue = searchInput.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;

  productCards.forEach(function(card) {
    const name = card.textContent.toLowerCase();
    const category = card.dataset.category || "";

    const matchesSearch = name.includes(searchValue);
    const matchesCategory =
      selectedCategory === "all" ||
      category === selectedCategory;

    card.style.display =
      matchesSearch && matchesCategory ? "" : "none";
  });
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);