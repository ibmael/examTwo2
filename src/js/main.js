/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */


const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");


initializeSections();
function initializeSections() {
  sections.forEach((section) => {
    if (section.id !== 'all-recipes-section' && section.id !== 'search-filters-section' && section.id !== 'meal-categories-section') {
      section.style.display = 'none';
    }
  });
}

// Handle navigation clicks
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    
    // Remove active class from all links
    navLinks.forEach((navLink) => {
      navLink.classList.remove("bg-emerald-50", "text-emerald-700");
      navLink.classList.add("text-gray-600", "hover:bg-gray-50");
    });
    
    // Add active class to clicked link
    link.classList.remove("text-gray-600", "hover:bg-gray-50");
    link.classList.add("bg-emerald-50", "text-emerald-700");
    
    // Hide all sections
    sections.forEach((section) => {
      section.style.display = 'none';
    });
    
   const linkText = link.querySelector("span").textContent.trim();
    
    if (linkText === "Meals & Recipes") {
      document.getElementById("search-filters-section").style.display = 'block';
      document.getElementById("meal-categories-section").style.display = 'block';
      document.getElementById("all-recipes-section").style.display = 'block';
      document.getElementById("header").style.display = 'block';
      document.querySelector("#header h1").textContent = "Meals & Recipes";
      document.querySelector("#header p").textContent = "Discover delicious and nutritious recipes tailored for you";
    } else if (linkText === "Product Scanner") {
      document.getElementById("products-section").style.display = 'block';
      document.getElementById("header").style.display = 'block';
      document.querySelector("#header h1").textContent = "Product Scanner";
      document.querySelector("#header p").textContent = "Search packaged foods by name or barcode";
    } else if (linkText === "Food Log") {
      document.getElementById("foodlog-section").style.display = 'block';
      document.getElementById("header").style.display = 'block';
      document.querySelector("#header h1").textContent = "Food Log";
      document.querySelector("#header p").textContent = "Track your daily nutrition and food intake";
    }
  });
});

// =======================

const filterButtons = document.querySelectorAll(".filter-btn");

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {

    // Remove active styles from all buttons
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("bg-emerald-600", "text-white");
      filterButtons[j].classList.add("bg-gray-100", "text-gray-700");
    }

    // Add active styles to the clicked button
    this.classList.remove("bg-gray-100", "text-gray-700");
    this.classList.add("bg-emerald-600", "text-white");
  });
}
// ========================================


const API_URL =
  "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25";

document.addEventListener("DOMContentLoaded", function () {

  const recipesGrid = document.getElementById("recipes-grid");
  const categoryCards = document.querySelectorAll(".category-card");

  const BASE_URL = "https://nutriplan-api.vercel.app/api/meals/search";

  getMeals("chicken");

  for (let i = 0; i < categoryCards.length; i++) {
    categoryCards[i].addEventListener("click", function () {

      // Get category name
      const category = this.getAttribute("data-category");

      // Fetch meals by category
      getMeals(category);
    });
  }

  // Function to fetch and display meals
function getMeals(category) {
  const apiUrl = `${BASE_URL}?q=${category}&page=1&limit=25`;

  fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
      const meals = data.results;
      recipesGrid.innerHTML = "";

      if (!meals || meals.length === 0) {
        recipesGrid.innerHTML = "<p>No meals found</p>";
        return;
      }

      for (let i = 0; i < meals.length; i++) {
        const meal = meals[i];

        const div = document.createElement("div");
        div.className = "recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group";
        div.setAttribute("data-meal-id", meal.id);

        div.innerHTML = `
          <div class="relative h-48 overflow-hidden">
            <img
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              src="${meal.thumbnail}"
              alt="${meal.name}"
              loading="lazy"
            />
            <div class="absolute bottom-3 left-3 flex gap-2">
              <span class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700">
                ${meal.category}
              </span>
              <span class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white">
                ${meal.area}
              </span>
            </div>
          </div>
          <div class="p-4">
            <h3 class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1">
              ${meal.name}
            </h3>
            <p class="text-xs text-gray-600 mb-3 line-clamp-2">
              Delicious recipe to try!
            </p>
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-gray-900">
                <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                ${meal.category}
              </span>
              <span class="font-semibold text-gray-500">
                <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                ${meal.area}
              </span>
            </div>
          </div>
        `;

        recipesGrid.appendChild(div);
      }
    })
    .catch(error => console.log("Error fetching meals:", error));
}


for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function() {
    for (let j = 0; j < filterButtons.length; j++) {
      filterButtons[j].classList.remove("bg-emerald-600","text-white");
      filterButtons[j].classList.add("bg-gray-100","text-gray-700");
    }
    this.classList.add("bg-emerald-600","text-white");
    this.classList.remove("bg-gray-100","text-gray-700");
    var area = this.dataset.area;  
    getMeals(area);                
  });
}
getMeals("All");

});












