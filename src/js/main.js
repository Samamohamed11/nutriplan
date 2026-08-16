// ==========================================
// NAVIGATION
// ==========================================

const navLinks = document.querySelectorAll(".nav-link");

const pages = {
    meals: {
        element: document.getElementById("meals-page"),
        title: "Meals & Recipes",
        description:
            "Discover delicious and nutritious recipes tailored for you"
    },

    scanner: {
        element: document.getElementById("products-section"),
        title: "Product Scanner",
        description:
            "Search products and check their nutrition information"
    },

    foodlog: {
        element: document.getElementById("foodlog-section"),
        title: "Food Log",
        description:
            "Track and monitor your daily nutrition intake"
    }
};

const pageTitle = document.getElementById("page-title");
const pageDescription = document.getElementById("page-description");


// ==========================================
// SHOW PAGE
// ==========================================

function showPage(pageName) {

    Object.values(pages).forEach((page) => {

        if (page.element) {
            page.element.classList.add("hidden");
        }

    });

    const currentPage = pages[pageName] || pages.meals;

    if (currentPage.element) {
        currentPage.element.classList.remove("hidden");
    }

    // Header
    if (pageTitle) {
        pageTitle.textContent = currentPage.title;
    }

    if (pageDescription) {
        pageDescription.textContent = currentPage.description;
    }

    // Active sidebar link
    navLinks.forEach((link) => {

        link.classList.remove(
            "bg-emerald-50",
            "text-emerald-700"
        );

        link.classList.add("text-gray-600");

        const span = link.querySelector("span");

        if (span) {

            span.classList.remove("font-semibold");

            span.classList.add("font-medium");

        }

    });

    const activeLink = document.querySelector(
        `.nav-link[data-page="${pageName}"]`
    );

    if (activeLink) {

        activeLink.classList.remove("text-gray-600");

        activeLink.classList.add(
            "bg-emerald-50",
            "text-emerald-700"
        );

        const span = activeLink.querySelector("span");

        if (span) {

            span.classList.remove("font-medium");

            span.classList.add("font-semibold");

        }

    }

    // Food Log
    if (pageName === "foodlog") {

        renderFoodLog();
        updateFoodLogCount();

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ==========================================
// SIDEBAR LINKS
// ==========================================

navLinks.forEach((link) => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const pageName = this.dataset.page;

        window.location.hash = pageName;

        showPage(pageName);

    });

});


// ==========================================
// HASH CHANGE
// ==========================================

window.addEventListener("hashchange", () => {

    const pageName =
        window.location.hash.replace("#", "") || "meals";

    showPage(pageName);

});


// ==========================================
// MEALS API
// ==========================================

const API_BASE_URL =
    "https://nutriplan-api.vercel.app/api/meals";


// ==========================================
// DOM ELEMENTS
// ==========================================

const searchInput =
    document.getElementById("search-input");

const recipesGrid =
    document.getElementById("recipes-grid");

const recipesCount =
    document.getElementById("recipes-count");

const categoriesGrid =
    document.getElementById("categories-grid");

const cuisineFilters =
    document.getElementById("cuisine-filters");

const allRecipesSection =
    document.getElementById("all-recipes-section");

const mealDetails =
    document.getElementById("meal-details");

const backToMealsBtn =
    document.getElementById("back-to-meals-btn");


// ==========================================
// LOG MEAL BUTTON
// ==========================================

const logMealBtn =
    document.getElementById("log-meal-btn");


// ==========================================
// VIEW BUTTONS
// ==========================================

const gridViewBtn =
    document.getElementById("grid-view-btn");

const listViewBtn =
    document.getElementById("list-view-btn");


// ==========================================
// DETAIL ELEMENTS
// ==========================================

const detailMealImage =
    document.getElementById("detail-meal-image");

const detailMealTitle =
    document.getElementById("detail-meal-title");

const detailTags =
    document.getElementById("detail-tags");

const detailCategory =
    document.getElementById("detail-category");

const detailArea =
    document.getElementById("detail-area");

const detailTagsCount =
    document.getElementById("detail-tags-count");

const ingredientsContainer =
    document.getElementById("ingredients-container");

const ingredientsCount =
    document.getElementById("ingredients-count");

const instructionsContainer =
    document.getElementById("instructions-container");

const detailYoutubeBtn =
    document.getElementById("detail-youtube-btn");

const videoSection =
    document.getElementById("video-section");

const mealVideo =
    document.getElementById("meal-video");


// ==========================================
// NUTRITION ELEMENTS
// ==========================================

const detailCalories =
    document.getElementById("detail-calories");

const detailProtein =
    document.getElementById("detail-protein");

const detailCarbs =
    document.getElementById("detail-carbs");

const detailFat =
    document.getElementById("detail-fat");

const proteinBar =
    document.getElementById("protein-bar");

const carbsBar =
    document.getElementById("carbs-bar");

const fatBar =
    document.getElementById("fat-bar");


// ==========================================
// VARIABLES
// ==========================================

let currentCategory = null;
let currentCuisine = null;
let currentSearch = "";
let selectedMeal = null;
let currentServingCount = 1;


// ==========================================
// RESET GRID COLUMNS
// ==========================================

function resetGridColumns() {

    if (!recipesGrid) return;

    const classesToRemove = [];

    recipesGrid.classList.forEach((className) => {

        if (
            className.startsWith("grid-cols-") ||
            className.startsWith("sm:grid-cols-") ||
            className.startsWith("md:grid-cols-") ||
            className.startsWith("lg:grid-cols-") ||
            className.startsWith("xl:grid-cols-")
        ) {

            classesToRemove.push(className);

        }

    });

    classesToRemove.forEach((className) => {

        recipesGrid.classList.remove(className);

    });

}


// ==========================================
// RESET RECIPE CARDS
// ==========================================

function resetRecipeCards() {

    if (!recipesGrid) return;

    const cards =
        recipesGrid.querySelectorAll(".recipe-card");

    cards.forEach((card) => {

        card.classList.remove(
            "flex",
            "flex-row",
            "block",
            "h-40",
            "w-full",
            "grid"
        );

        card.classList.add("block");

        const imageContainer =
            card.querySelector(".recipe-image-container");

        if (imageContainer) {

            imageContainer.classList.remove(
                "w-[120px]",
                "w-32",
                "w-40",
                "h-full",
                "shrink-0"
            );

            imageContainer.classList.add(
                "h-48"
            );

        }

        const content =
            card.querySelector(".recipe-content");

        if (content) {

            content.classList.remove(
                "flex",
                "flex-col",
                "justify-between",
                "flex-1",
                "min-w-0"
            );

        }

    });

}


// ==========================================
// GRID VIEW
// ==========================================

function setGridView(saveView = true) {

    if (!recipesGrid) return;

    resetGridColumns();
    resetRecipeCards();

    recipesGrid.classList.add(
        "grid",
        "grid-cols-1",
        "sm:grid-cols-2",
        "lg:grid-cols-4",
        "gap-4"
    );

    const cards =
        recipesGrid.querySelectorAll(".recipe-card");

    cards.forEach((card) => {

        card.classList.remove(
            "flex",
            "flex-row",
            "h-40",
            "w-full"
        );

        card.classList.add("block");

        const imageContainer =
            card.querySelector(".recipe-image-container");

        if (imageContainer) {

            imageContainer.classList.remove(
                "w-[120px]",
                "w-32",
                "w-40",
                "h-full",
                "shrink-0"
            );

            imageContainer.classList.add(
                "h-48"
            );

        }

        const content =
            card.querySelector(".recipe-content");

        if (content) {

            content.classList.remove(
                "flex",
                "flex-col",
                "justify-between",
                "flex-1",
                "min-w-0"
            );

        }

    });

    // Grid button active
    if (gridViewBtn) {

        gridViewBtn.classList.add(
            "bg-white",
            "rounded-md",
            "shadow-sm"
        );

        gridViewBtn.classList.remove(
            "text-gray-500"
        );

        const icon =
            gridViewBtn.querySelector("i");

        if (icon) {

            icon.className =
                "fa-solid fa-table-cells text-gray-700";

        }

    }

    // List button inactive
    if (listViewBtn) {

        listViewBtn.classList.remove(
            "bg-white",
            "rounded-md",
            "shadow-sm"
        );

        const icon =
            listViewBtn.querySelector("i");

        if (icon) {

            icon.className =
                "fa-solid fa-list text-gray-500";

        }

    }

    if (saveView) {

        localStorage.setItem(
            "recipeView",
            "grid"
        );

    }

}


// ==========================================
// LIST VIEW
// ==========================================

function setListView(saveView = true) {

    if (!recipesGrid) return;

    resetGridColumns();
    resetRecipeCards();

    recipesGrid.classList.add(
        "grid",
        "grid-cols-1",
        "md:grid-cols-2",
        "gap-4"
    );

    const cards =
        recipesGrid.querySelectorAll(".recipe-card");

    cards.forEach((card) => {

        card.classList.remove(
            "block",
            "grid"
        );

        card.classList.add(
            "flex",
            "flex-row",
            "h-40",
            "w-full"
        );

        const imageContainer =
            card.querySelector(".recipe-image-container");

        if (imageContainer) {

            imageContainer.classList.remove(
                "h-48",
                "w-full"
            );

            imageContainer.classList.add(
                "w-[120px]",
                "h-full",
                "shrink-0"
            );

        }

        const image =
            imageContainer?.querySelector("img");

        if (image) {

            image.classList.remove(
                "w-full",
                "h-48"
            );

            image.classList.add(
                "w-full",
                "h-full",
                "object-cover"
            );

        }

        const content =
            card.querySelector(".recipe-content");

        if (content) {

            content.classList.add(
                "flex",
                "flex-col",
                "justify-between",
                "flex-1",
                "min-w-0"
            );

        }

        const title =
            card.querySelector("h3");

        if (title) {

            title.classList.add(
                "line-clamp-1"
            );

        }

        const description =
            card.querySelector("p");

        if (description) {

            description.classList.add(
                "line-clamp-2"
            );

        }

    });

    // List button active
    if (listViewBtn) {

        listViewBtn.classList.add(
            "bg-white",
            "rounded-md",
            "shadow-sm"
        );

        listViewBtn.classList.remove(
            "text-gray-500"
        );

        const icon =
            listViewBtn.querySelector("i");

        if (icon) {

            icon.className =
                "fa-solid fa-list text-gray-700";

        }

    }

    // Grid button inactive
    if (gridViewBtn) {

        gridViewBtn.classList.remove(
            "bg-white",
            "rounded-md",
            "shadow-sm"
        );

        const icon =
            gridViewBtn.querySelector("i");

        if (icon) {

            icon.className =
                "fa-solid fa-table-cells text-gray-500";

        }

    }

    if (saveView) {

        localStorage.setItem(
            "recipeView",
            "list"
        );

    }

}


// ==========================================
// VIEW BUTTON EVENTS
// ==========================================

if (gridViewBtn) {

    gridViewBtn.addEventListener(
        "click",
        () => {

            setGridView(true);

        }
    );

}


if (listViewBtn) {

    listViewBtn.addEventListener(
        "click",
        () => {

            setListView(true);

        }
    );

}


// ==========================================
// CUISINE BUTTONS RESET
// ==========================================

function resetCuisineButtons() {

    document
        .querySelectorAll(".cuisine-btn")
        .forEach((btn) => {

            btn.classList.remove(
                "bg-emerald-600",
                "text-white"
            );

            btn.classList.add(
                "bg-gray-100",
                "text-gray-700"
            );

        });

}


// ==========================================
// GET MEALS
// ==========================================

async function getMeals(url) {

    if (!recipesGrid) return;

    recipesGrid.innerHTML = `

        <div
            class="
                col-span-full
                flex
                flex-col
                items-center
                justify-center
                py-16
            "
        >

            <div
                class="
                    w-10
                    h-10
                    border-4
                    border-emerald-200
                    border-t-emerald-600
                    rounded-full
                    animate-spin
                "
            ></div>

            <p class="text-gray-500 mt-4 text-sm">
                Loading recipes...
            </p>

        </div>

    `;

    try {

        const response =
            await fetch(url);

        if (!response.ok) {

            throw new Error(
                "Failed to fetch meals"
            );

        }

        const data =
            await response.json();

        console.log(
            "Meals API:",
            data
        );

        const meals =
            data.results ||
            data.meals ||
            [];

        renderRecipes(meals);

    } catch (error) {

        console.error(
            "Meals Error:",
            error
        );

        recipesGrid.innerHTML = `

            <div
                class="
                    col-span-full
                    text-center
                    py-16
                "
            >

                <i
                    class="
                        fa-solid
                        fa-circle-exclamation
                        text-4xl
                        text-red-400
                        mb-3
                    "
                ></i>

                <p
                    class="
                        font-semibold
                        text-gray-700
                    "
                >
                    Something went wrong
                </p>

                <p
                    class="
                        text-sm
                        text-gray-500
                        mt-1
                    "
                >
                    Could not load recipes.
                </p>

            </div>

        `;

        if (recipesCount) {

            recipesCount.textContent =
                "Unable to load recipes";

        }

    }

}


// ==========================================
// LOAD ALL MEALS
// ==========================================

function loadAllMeals() {

    currentCategory = null;
    currentCuisine = null;
    currentSearch = "";

    if (searchInput) {

        searchInput.value = "";

    }

    resetCuisineButtons();

    getMeals(
        `${API_BASE_URL}/search?q=a&page=1&limit=25`
    );

}


// ==========================================
// SEARCH MEALS
// ==========================================

function searchMeals(value) {

    const searchValue =
        value.trim();

    currentSearch =
        searchValue;

    if (!searchValue) {

        loadAllMeals();

        return;

    }

    currentCategory = null;
    currentCuisine = null;

    resetCuisineButtons();

    getMeals(
        `${API_BASE_URL}/search?q=${encodeURIComponent(
            searchValue
        )}&page=1&limit=25`
    );

}


// ==========================================
// FILTER CATEGORY
// ==========================================

function filterByCategory(category) {

    currentCategory =
        category;

    currentCuisine = null;
    currentSearch = "";

    if (searchInput) {

        searchInput.value = "";

    }

    resetCuisineButtons();

    getMeals(
        `${API_BASE_URL}/filter?category=${encodeURIComponent(
            category
        )}&page=1&limit=25`
    );

}


// ==========================================
// RENDER RECIPES
// ==========================================

function renderRecipes(meals) {

    if (!recipesGrid) return;

    if (
        !Array.isArray(meals) ||
        meals.length === 0
    ) {

        recipesGrid.innerHTML = `

            <div
                class="
                    col-span-full
                    text-center
                    py-16
                "
            >

                <i
                    class="
                        fa-solid
                        fa-bowl-food
                        text-5xl
                        text-gray-300
                        mb-4
                    "
                ></i>

                <h3
                    class="
                        text-lg
                        font-bold
                        text-gray-700
                    "
                >
                    No recipes found
                </h3>

                <p
                    class="
                        text-sm
                        text-gray-500
                        mt-1
                    "
                >
                    Try another search or filter.
                </p>

            </div>

        `;

        if (recipesCount) {

            recipesCount.textContent =
                "Showing 0 recipes";

        }

        return;

    }


    recipesGrid.innerHTML =
        meals.map((meal) => {

            const mealId =
                meal.id ||
                meal.idMeal ||
                "";

            const mealName =
                meal.name ||
                meal.strMeal ||
                "Unknown Meal";

            const category =
                meal.category ||
                meal.strCategory ||
                "Unknown";

            const area =
                meal.area ||
                meal.strArea ||
                "Unknown";

            const image =
                meal.thumbnail ||
                meal.image ||
                meal.strMealThumb ||
                "";

            const description =
                meal.description ||
                meal.instructions ||
                "Delicious recipe to try!";


            return `

                <div
                    class="
                        recipe-card
                        bg-white
                        rounded-xl
                        overflow-hidden
                        shadow-sm
                        hover:shadow-lg
                        transition-all
                        cursor-pointer
                        group
                    "
                    data-meal-id="${mealId}"
                >

                    <!-- IMAGE -->

                    <div
                        class="
                            recipe-image-container
                            relative
                            h-48
                            overflow-hidden
                        "
                    >

                        <img
                            src="${image}"
                            alt="${mealName}"
                            class="
                                w-full
                                h-full
                                object-cover
                                group-hover:scale-110
                                transition-transform
                                duration-500
                            "
                            loading="lazy"
                        >

                        <div
                            class="
                                absolute
                                bottom-3
                                left-3
                                flex
                                gap-2
                                flex-wrap
                            "
                        >

                            <span
                                class="
                                    px-2
                                    py-1
                                    bg-white/90
                                    backdrop-blur-sm
                                    text-xs
                                    font-semibold
                                    rounded-full
                                    text-gray-700
                                "
                            >

                                <i
                                    class="
                                        fa-solid
                                        fa-tag
                                        text-emerald-600
                                        mr-1
                                    "
                                ></i>

                                ${category}

                            </span>

                            <span
                                class="
                                    px-2
                                    py-1
                                    bg-white/90
                                    backdrop-blur-sm
                                    text-xs
                                    font-semibold
                                    rounded-full
                                    text-gray-700
                                "
                            >

                                <i
                                    class="
                                        fa-solid
                                        fa-globe
                                        text-blue-500
                                        mr-1
                                    "
                                ></i>

                                ${area}

                            </span>

                        </div>

                    </div>


                    <!-- CONTENT -->

                    <div
                        class="
                            recipe-content
                            p-4
                        "
                    >

                        <div>

                            <h3
                                class="
                                    text-base
                                    font-bold
                                    text-gray-900
                                    mb-1
                                    group-hover:text-emerald-600
                                    transition-colors
                                    line-clamp-1
                                "
                            >
                                ${mealName}
                            </h3>

                            <p
                                class="
                                    text-xs
                                    text-gray-600
                                    mb-3
                                    line-clamp-2
                                "
                            >
                                ${description}
                            </p>

                        </div>


                        <div
                            class="
                                flex
                                items-center
                                justify-between
                                text-xs
                            "
                        >

                            <span
                                class="
                                    font-semibold
                                    text-gray-900
                                "
                            >

                                <i
                                    class="
                                        fa-solid
                                        fa-utensils
                                        text-emerald-600
                                        mr-1
                                    "
                                ></i>

                                ${category}

                            </span>


                            <span
                                class="
                                    font-semibold
                                    text-gray-500
                                "
                            >

                                <i
                                    class="
                                        fa-solid
                                        fa-globe
                                        text-blue-500
                                        mr-1
                                    "
                                ></i>

                                ${area}

                            </span>

                        </div>

                    </div>

                </div>

            `;

        }).join("");


    if (recipesCount) {

        let filterText = "";

        if (currentSearch) {

            filterText =
                ` for "${currentSearch}"`;

        } else if (currentCategory) {

            filterText =
                ` for "${currentCategory}"`;

        } else if (currentCuisine) {

            filterText =
                ` for "${currentCuisine}"`;

        }

        recipesCount.textContent =
            `Showing ${meals.length}${filterText} recipes`;

    }


    const savedView =
        localStorage.getItem("recipeView");

    if (savedView === "list") {

        setListView(false);

    } else {

        setGridView(false);

    }

}


// ==========================================
// CATEGORY STYLES
// ==========================================

const categoryStyles = {

    Beef: {
        icon: "fa-drumstick-bite",
        bg: "from-rose-400 to-red-500",
        card: "from-rose-50 to-red-50",
        border: "border-rose-200",
        hover: "hover:border-rose-400"
    },

    Chicken: {
        icon: "fa-drumstick-bite",
        bg: "from-orange-400 to-amber-500",
        card: "from-orange-50 to-amber-50",
        border: "border-orange-200",
        hover: "hover:border-orange-400"
    },

    Dessert: {
        icon: "fa-cake-candles",
        bg: "from-pink-400 to-rose-500",
        card: "from-pink-50 to-rose-50",
        border: "border-pink-200",
        hover: "hover:border-pink-400"
    },

    Lamb: {
        icon: "fa-drumstick-bite",
        bg: "from-orange-400 to-orange-500",
        card: "from-orange-50 to-amber-50",
        border: "border-orange-200",
        hover: "hover:border-orange-400"
    },

    Miscellaneous: {
        icon: "fa-bowl-food",
        bg: "from-slate-400 to-slate-500",
        card: "from-slate-50 to-gray-50",
        border: "border-slate-200",
        hover: "hover:border-slate-400"
    },

    Pasta: {
        icon: "fa-bowl-food",
        bg: "from-yellow-400 to-amber-500",
        card: "from-yellow-50 to-amber-50",
        border: "border-yellow-200",
        hover: "hover:border-yellow-400"
    },

    Pork: {
        icon: "fa-bacon",
        bg: "from-rose-400 to-red-500",
        card: "from-rose-50 to-red-50",
        border: "border-rose-200",
        hover: "hover:border-rose-400"
    },

    Seafood: {
        icon: "fa-fish",
        bg: "from-sky-400 to-blue-500",
        card: "from-sky-50 to-blue-50",
        border: "border-cyan-200",
        hover: "hover:border-sky-400"
    },

    Side: {
        icon: "fa-bowl-food",
        bg: "from-emerald-400 to-green-500",
        card: "from-emerald-50 to-green-50",
        border: "border-emerald-200",
        hover: "hover:border-emerald-400"
    },

    Starter: {
        icon: "fa-utensils",
        bg: "from-cyan-400 to-teal-500",
        card: "from-cyan-50 to-teal-50",
        border: "border-cyan-200",
        hover: "hover:border-cyan-400"
    },

    Vegan: {
        icon: "fa-leaf",
        bg: "from-emerald-400 to-green-500",
        card: "from-emerald-50 to-green-50",
        border: "border-emerald-200",
        hover: "hover:border-emerald-400"
    },

    Vegetarian: {
        icon: "fa-seedling",
        bg: "from-lime-400 to-green-500",
        card: "from-lime-50 to-green-50",
        border: "border-lime-200",
        hover: "hover:border-lime-400"
    }

};


// ==========================================
// LOAD CATEGORIES
// ==========================================

async function loadCategories() {

    if (!categoriesGrid) return;

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/categories`
            );

        if (!response.ok) {

            throw new Error(
                "Failed to load categories"
            );

        }

        const data =
            await response.json();

        const categories =
            (
                data.results ||
                data.categories ||
                []
            ).filter(
                category =>
                    category.name !== "Breakfast" &&
                    category.name !== "Goat"
            );


        categoriesGrid.innerHTML =
            categories.map((category) => {

                const style =
                    categoryStyles[
                        category.name
                    ] || {

                        icon: "fa-utensils",

                        bg:
                            "from-emerald-400 to-green-500",

                        card:
                            "from-emerald-50 to-green-50",

                        border:
                            "border-emerald-200",

                        hover:
                            "hover:border-emerald-400"

                    };


                return `

                    <div
                        class="
                            category-card
                            bg-gradient-to-br
                            ${style.card}
                            rounded-xl
                            p-3
                            border
                            ${style.border}
                            ${style.hover}
                            hover:shadow-md
                            cursor-pointer
                            transition-all
                            group
                        "
                        data-category="${category.name}"
                    >

                        <div
                            class="
                                flex
                                items-center
                                gap-2.5
                            "
                        >

                            <div
                                class="
                                    text-white
                                    w-9
                                    h-9
                                    bg-gradient-to-br
                                    ${style.bg}
                                    rounded-lg
                                    flex
                                    items-center
                                    justify-center
                                    group-hover:scale-110
                                    transition-transform
                                    shadow-sm
                                "
                            >

                                <i
                                    class="
                                        fa-solid
                                        ${style.icon}
                                    "
                                ></i>

                            </div>


                            <div>

                                <h3
                                    class="
                                        text-sm
                                        font-bold
                                        text-gray-900
                                    "
                                >
                                    ${category.name}
                                </h3>

                            </div>

                        </div>

                    </div>

                `;

            }).join("");


        document
            .querySelectorAll(".category-card")
            .forEach((card) => {

                card.addEventListener(
                    "click",
                    () => {

                        const category =
                            card.dataset.category;

                        filterByCategory(
                            category
                        );

                        allRecipesSection?.scrollIntoView({
                            behavior: "smooth"
                        });

                    }
                );

            });


    } catch (error) {

        console.error(
            "Categories Error:",
            error
        );

    }

}


// ==========================================
// SEARCH INPUT
// ==========================================

if (searchInput) {

    let searchTimeout;

    searchInput.addEventListener(
        "input",
        (e) => {

            clearTimeout(
                searchTimeout
            );

            const value =
                e.target.value;

            searchTimeout =
                setTimeout(() => {

                    searchMeals(value);

                }, 400);

        }
    );

}


// ==========================================
// CUISINE FILTER
// ==========================================

if (cuisineFilters) {

    cuisineFilters.addEventListener(
        "click",
        (e) => {

            const button =
                e.target.closest(
                    ".cuisine-btn"
                );

            if (!button) return;

            const cuisine =
                button.dataset.cuisine;


            document
                .querySelectorAll(
                    ".cuisine-btn"
                )
                .forEach((btn) => {

                    btn.classList.remove(
                        "bg-emerald-600",
                        "text-white"
                    );

                    btn.classList.add(
                        "bg-gray-100",
                        "text-gray-700"
                    );

                });


            button.classList.remove(
                "bg-gray-100",
                "text-gray-700"
            );

            button.classList.add(
                "bg-emerald-600",
                "text-white"
            );


            if (cuisine === "all") {

                loadAllMeals();

                return;

            }


            currentCuisine =
                cuisine;

            currentCategory = null;
            currentSearch = "";

            if (searchInput) {

                searchInput.value = "";

            }


            getMeals(
                `${API_BASE_URL}/search?q=${encodeURIComponent(
                    cuisine
                )}&page=1&limit=25`
            );

        }
    );

}


// ==========================================
// CREATE MEAL SLUG
// ==========================================

function createMealSlug(name) {

    return name
        .toLowerCase()
        .trim()
        .replace(
            /[^a-z0-9\s-]/g,
            ""
        )
        .replace(
            /\s+/g,
            "-"
        )
        .replace(
            /-+/g,
            "-"
        );

}


// ==========================================
// GET MEAL ID FROM URL
// ==========================================

function getMealIdFromUrl() {

    const path =
        window.location.pathname;

    const parts =
        path
            .split("/")
            .filter(Boolean);


    if (
        parts.length >= 2 &&
        parts[0] === "meal"
    ) {

        return parts[1];

    }

    return null;

}


// ==========================================
// FIND MEAL BY SLUG
// ==========================================

async function findMealBySlug(slug) {

    try {

        const response =
            await fetch(
                `${API_BASE_URL}/search?q=${encodeURIComponent(
                    slug.replace(/-/g, " ")
                )}&page=1&limit=25`
            );

        if (!response.ok) {

            throw new Error(
                "Could not search meal"
            );

        }

        const data =
            await response.json();

        const meals =
            data.results ||
            data.meals ||
            [];


        return (
            meals.find((meal) => {

                const name =
                    meal.name ||
                    meal.strMeal ||
                    "";

                return (
                    createMealSlug(name) ===
                    slug
                );

            }) || null
        );


    } catch (error) {

        console.error(
            "Find Meal Error:",
            error
        );

        return null;

    }

}


// ==========================================
// LOAD MEAL DETAILS
// ==========================================

async function loadMealDetails(identifier) {

    if (!mealDetails) return;


    if (allRecipesSection) {

        allRecipesSection.classList.add(
            "hidden"
        );

    }

    mealDetails.classList.remove(
        "hidden"
    );


    if (detailMealTitle) {

        detailMealTitle.textContent =
            "Loading recipe...";

    }


    if (ingredientsContainer) {

        ingredientsContainer.innerHTML = `

            <div
                class="
                    col-span-full
                    flex
                    flex-col
                    items-center
                    justify-center
                    py-10
                "
            >

                <div
                    class="
                        w-10
                        h-10
                        border-4
                        border-emerald-200
                        border-t-emerald-600
                        rounded-full
                        animate-spin
                    "
                ></div>

                <p class="text-gray-500 mt-4">
                    Loading ingredients...
                </p>

            </div>

        `;

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    try {

        let mealId =
            identifier;


        if (
            typeof identifier === "string" &&
            isNaN(identifier)
        ) {

            const meal =
                await findMealBySlug(
                    identifier
                );


            if (!meal) {

                throw new Error(
                    "Meal not found"
                );

            }


            mealId =
                meal.id ||
                meal.idMeal;

        }


        const response =
            await fetch(
                `${API_BASE_URL}/${mealId}`
            );


        if (!response.ok) {

            throw new Error(
                "Failed to load meal details"
            );

        }


        const data =
            await response.json();

        console.log(
            "Meal Details:",
            data
        );


        const meal =
            data.result ||
            data.meal ||
            data;


        selectedMeal =
            meal;


        renderMealDetails(
            meal
        );


    } catch (error) {

        console.error(
            "Meal Details Error:",
            error
        );


        if (detailMealTitle) {

            detailMealTitle.textContent =
                "Recipe not found";

        }


        if (ingredientsContainer) {

            ingredientsContainer.innerHTML = `

                <div
                    class="
                        col-span-full
                        text-center
                        py-16
                    "
                >

                    <i
                        class="
                            fa-solid
                            fa-circle-exclamation
                            text-5xl
                            text-red-400
                            mb-4
                        "
                    ></i>

                    <h3
                        class="
                            text-lg
                            font-bold
                            text-gray-700
                        "
                    >
                        Could not load this recipe
                    </h3>

                    <p
                        class="
                            text-sm
                            text-gray-500
                            mt-2
                        "
                    >
                        Please try again later.
                    </p>

                </div>

            `;

        }

    }

}


// ==========================================
// GET NUTRITION VALUE
// ==========================================


function getNutritionValue(meal, type) {

    if (!meal) return 0;


    // ==========================================
    // DIRECT NUTRITION
    // ==========================================

    const nutrition =
        meal.nutrition ||
        meal.nutrients ||
        meal.nutritionFacts ||
        {};


    // ==========================================
    // CALCULATED RECIPE NUTRITION
    // ==========================================

    let calculatedNutrition = null;

    if (
        Array.isArray(meal.ingredients) &&
        meal.ingredients.length > 0 &&
        typeof calculateMealNutrition === "function"
    ) {

        calculatedNutrition =
            calculateMealNutrition(meal);
    }


    // ==========================================
    // POSSIBLE VALUES
    // ==========================================

    const possibleValues = {

        calories: [

            // Recipe direct values
            meal.calories,
            meal.calorie,

            // API nutrition
            nutrition.calories,
            nutrition.calorie,
            nutrition.Calories,

            // Already calculated
            calculatedNutrition?.calories,

            // Saved value
            meal.caloriesPerServing
        ],


        protein: [

            meal.protein,

            nutrition.protein,
            nutrition.Protein,
            nutrition.protein_g,

            calculatedNutrition?.protein,

            meal.proteinGrams,
            meal.proteinPerServing
        ],


        carbs: [

            meal.carbs,
            meal.carbohydrates,

            nutrition.carbs,
            nutrition.carbohydrates,
            nutrition.Carbs,
            nutrition.carbs_g,

            calculatedNutrition?.carbs,

            meal.carbsGrams,
            meal.carbsPerServing
        ],


        fat: [

            meal.fat,

            nutrition.fat,
            nutrition.Fat,
            nutrition.fat_g,

            calculatedNutrition?.fat,

            meal.fatGrams,
            meal.fatPerServing
        ]

    };


    // ==========================================
    // FIND FIRST VALID VALUE
    // ==========================================

    const values =
        possibleValues[type] || [];


    for (const value of values) {

        if (
            value !== undefined &&
            value !== null &&
            value !== "" &&
            !isNaN(Number(value))
        ) {

            return Number(value);
        }
    }


    return 0;
}


// ==========================================
// RENDER MEAL DETAILS
// ==========================================

function renderMealDetails(meal) {

    if (!meal) return;


    const mealId =
        meal.id ||
        meal.idMeal ||
        "";


    const mealName =
        meal.name ||
        meal.strMeal ||
        "Unknown Meal";


    const category =
        meal.category ||
        meal.strCategory ||
        "Unknown";


    const area =
        meal.area ||
        meal.strArea ||
        "Unknown";


    const image =
        meal.thumbnail ||
        meal.image ||
        meal.strMealThumb ||
        "";


    const tags =
        Array.isArray(meal.tags)
            ? meal.tags
            : meal.strTags
                ? meal.strTags
                    .split(",")
                    .map(
                        tag =>
                            tag.trim()
                    )
                    .filter(Boolean)
                : [];


    selectedMeal = {
        ...meal,
        id: mealId,
        name: mealName,
        category,
        area,
        image,
        tags
    };


    // Reset serving count whenever opening another meal
    currentServingCount = 1;


    if (detailMealImage) {

        detailMealImage.src =
            image;

        detailMealImage.alt =
            mealName;

    }


    if (detailMealTitle) {

        detailMealTitle.textContent =
            mealName;

    }


    if (detailCategory) {

        detailCategory.textContent =
            category;

    }


    if (detailArea) {

        detailArea.textContent =
            area;

    }


    if (detailTags) {

        let tagsHTML = `

            <span
                class="
                    px-3
                    py-1
                    bg-emerald-500
                    text-white
                    text-sm
                    font-semibold
                    rounded-full
                "
            >
                ${category}
            </span>

            <span
                class="
                    px-3
                    py-1
                    bg-blue-500
                    text-white
                    text-sm
                    font-semibold
                    rounded-full
                "
            >
                ${area}
            </span>

        `;


        tags.forEach((tag) => {

            tagsHTML += `

                <span
                    class="
                        px-3
                        py-1
                        bg-purple-500
                        text-white
                        text-sm
                        font-semibold
                        rounded-full
                    "
                >
                    ${tag}
                </span>

            `;

        });


        detailTags.innerHTML =
            tagsHTML;

    }


    if (detailTagsCount) {

        detailTagsCount.textContent =
            `${tags.length} ${
                tags.length === 1
                    ? "tag"
                    : "tags"
            }`;

    }


    renderIngredients(
        meal.ingredients || []
    );


    renderInstructions(
        meal.instructions
    );


    // ======================================
    // WATCH VIDEO REMOVED
    // ======================================

    renderMealVideo(
        null
    );


    renderNutrition(
        meal
    );


    if (logMealBtn) {

        logMealBtn.dataset.mealId =
            mealId;

        logMealBtn.classList.remove(
            "hidden"
        );

    }

}


// ==========================================
// INGREDIENTS
// ==========================================

function renderIngredients(ingredients) {

    if (!ingredientsContainer) return;


    if (
        !Array.isArray(ingredients) ||
        ingredients.length === 0
    ) {

        ingredientsContainer.innerHTML = `

            <div
                class="
                    col-span-full
                    text-center
                    py-8
                    text-gray-500
                "
            >
                No ingredients available.
            </div>

        `;


        if (ingredientsCount) {

            ingredientsCount.textContent =
                "0 items";

        }

        return;

    }


    if (ingredientsCount) {

        ingredientsCount.textContent =
            `${ingredients.length} ${
                ingredients.length === 1
                    ? "item"
                    : "items"
            }`;

    }


    ingredientsContainer.innerHTML =
        ingredients
            .map((item, index) => {

                const ingredient =
                    item.ingredient ||
                    item.name ||
                    "";

                const measure =
                    item.measure ||
                    item.amount ||
                    "";


                return `

                    <div
                        class="
                            flex
                            items-center
                            gap-3
                            p-3
                            bg-gray-50
                            rounded-xl
                            hover:bg-emerald-50
                            transition-colors
                        "
                    >

                        <input
                            type="checkbox"
                            class="
                                ingredient-checkbox
                                w-5
                                h-5
                                text-emerald-600
                                rounded
                                border-gray-300
                            "
                            id="ingredient-${index}"
                        >

                        <label
                            for="ingredient-${index}"
                            class="
                                text-gray-700
                                cursor-pointer
                            "
                        >

                            <span
                                class="
                                    font-medium
                                    text-gray-900
                                "
                            >
                                ${measure}
                            </span>

                            ${ingredient}

                        </label>

                    </div>

                `;

            })
            .join("");

}


// ==========================================
// INSTRUCTIONS
// ==========================================

function renderInstructions(
    instructions
) {

    if (!instructionsContainer) return;


    let steps = [];


    if (Array.isArray(instructions)) {

        steps =
            instructions
                .filter(
                    step =>
                        step &&
                        step.trim()
                );

    } else if (
        typeof instructions === "string"
    ) {

        steps =
            instructions
                .split(/\r?\n/)
                .map(
                    step =>
                        step.trim()
                )
                .filter(Boolean);

    }


    if (steps.length === 0) {

        instructionsContainer.innerHTML = `

            <div
                class="
                    text-gray-500
                    text-center
                    py-8
                "
            >
                No instructions available.
            </div>

        `;

        return;

    }


    instructionsContainer.innerHTML =
        steps
            .map((step, index) => {

                return `

                    <div
                        class="
                            flex
                            gap-4
                            p-4
                            rounded-xl
                            hover:bg-gray-50
                            transition-colors
                        "
                    >

                        <div
                            class="
                                w-10
                                h-10
                                rounded-full
                                bg-emerald-600
                                text-white
                                flex
                                items-center
                                justify-center
                                font-bold
                                shrink-0
                            "
                        >
                            ${index + 1}
                        </div>


                        <p
                            class="
                                text-gray-700
                                leading-relaxed
                                pt-2
                            "
                        >
                            ${step}
                        </p>

                    </div>

                `;

            })
            .join("");

}


// ==========================================
// WATCH VIDEO - COMPLETELY DISABLED
// ==========================================

function renderMealVideo() {

    // Hide video button completely
    if (detailYoutubeBtn) {

        detailYoutubeBtn.classList.add(
            "hidden"
        );

        detailYoutubeBtn.style.display =
            "none";

        detailYoutubeBtn.removeAttribute(
            "href"
        );

    }


    // Hide video section completely
    if (videoSection) {

        videoSection.classList.add(
            "hidden"
        );

        videoSection.style.display =
            "none";

    }


    // Stop video
    if (mealVideo) {

        mealVideo.src = "";

    }

}


// ==========================================
// EXTRACT YOUTUBE ID
// ==========================================

function extractYoutubeId(url) {

    if (!url) return null;

    const match =
        url.match(
            /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/
        );

    return match
        ? match[1]
        : null;

}


// ==========================================
// RENDER NUTRITION
// ==========================================

// ==========================================
// RENDER NUTRITION
// ==========================================

function renderNutrition(meal) {

    if (!meal) return;


    const nutrition =
        calculateMealNutrition(
            meal
        );


    // ======================================
    // CALORIES
    // ======================================

    if (detailCalories) {

        detailCalories.textContent =
            nutrition.calories > 0
                ? nutrition.calories
                : "--";

    }


    // ======================================
    // PROTEIN
    // ======================================

    if (detailProtein) {

        detailProtein.textContent =
            nutrition.protein > 0
                ? `${nutrition.protein}g`
                : "--";

    }


    // ======================================
    // CARBS
    // ======================================

    if (detailCarbs) {

        detailCarbs.textContent =
            nutrition.carbs > 0
                ? `${nutrition.carbs}g`
                : "--";

    }


    // ======================================
    // FAT
    // ======================================

    if (detailFat) {

        detailFat.textContent =
            nutrition.fat > 0
                ? `${nutrition.fat}g`
                : "--";

    }


    // ======================================
    // PROGRESS BARS
    // ======================================

    const proteinPercentage =
        Math.min(
            (nutrition.protein / 50) * 100,
            100
        );


    const carbsPercentage =
        Math.min(
            (nutrition.carbs / 250) * 100,
            100
        );


    const fatPercentage =
        Math.min(
            (nutrition.fat / 65) * 100,
            100
        );


    if (proteinBar) {

        proteinBar.style.width =
            `${proteinPercentage}%`;

    }


    if (carbsBar) {

        carbsBar.style.width =
            `${carbsPercentage}%`;

    }


    if (fatBar) {

        fatBar.style.width =
            `${fatPercentage}%`;

    }


    // ======================================
    // STATUS
    // ======================================

    const nutritionStatus =
        document.getElementById(
            "nutrition-status"
        );


    if (nutritionStatus) {

        if (
            nutrition.matchedIngredients ===
            nutrition.totalIngredients
        ) {

            nutritionStatus.textContent =
                "Nutrition calculated from recipe ingredients.";

            nutritionStatus.className =
                "text-sm text-emerald-600";

        } else if (
            nutrition.matchedIngredients > 0
        ) {

            nutritionStatus.textContent =
                `Nutrition estimated from ${nutrition.matchedIngredients} of ${nutrition.totalIngredients} ingredients.`;

            nutritionStatus.className =
                "text-sm text-amber-600";

        } else {

            nutritionStatus.textContent =
                "Nutrition information is not available for these ingredients.";

            nutritionStatus.className =
                "text-sm text-gray-500";

        }

    }

}

// ==========================================
// CREATE LOG MEAL MODAL
// ==========================================

function createLogMealModal() {

    if (document.getElementById("meal-log-modal")) {
        return;
    }


    const modal =
        document.createElement("div");

    modal.id =
        "meal-log-modal";

    modal.className =
        "fixed inset-0 z-[9999] hidden items-center justify-center p-4";


    modal.innerHTML = `

        <!-- BACKDROP -->

        <div
            id="meal-log-backdrop"
            class="
                absolute
                inset-0
                bg-black/50
                backdrop-blur-sm
            "
        ></div>


        <!-- MODAL -->

        <div
            class="
                relative
                w-full
                max-w-md
                bg-white
                rounded-2xl
                shadow-2xl
                overflow-hidden
                z-10
            "
        >

            <!-- HEADER -->

            <div
                class="
                    p-5
                    pb-4
                    flex
                    items-center
                    gap-4
                "
            >

                <img
                    id="log-modal-image"
                    src=""
                    alt=""
                    class="
                        w-16
                        h-16
                        rounded-xl
                        object-cover
                        border
                        border-gray-200
                        shrink-0
                    "
                >

                <div class="min-w-0 flex-1">

                    <h2
                        class="
                            text-xl
                            font-bold
                            text-gray-900
                            truncate
                        "
                    >
                        Log This Meal
                    </h2>

                    <p
                        id="log-modal-name"
                        class="
                            text-sm
                            text-gray-500
                            truncate
                            mt-1
                        "
                    >
                        Meal
                    </p>

                </div>

            </div>


            <!-- BODY -->

            <div class="px-5 pb-5">

                <!-- SERVINGS -->

                <div class="mb-5">

                    <p
                        class="
                            text-sm
                            font-semibold
                            text-gray-700
                            mb-3
                        "
                    >
                        Number of Servings
                    </p>


                    <div
                        class="
                            flex
                            items-center
                            gap-3
                        "
                    >

                        <button
                            type="button"
                            id="log-minus-btn"
                            class="
                                w-10
                                h-10
                                rounded-lg
                                bg-gray-100
                                text-gray-700
                                flex
                                items-center
                                justify-center
                                text-xl
                                font-semibold
                                hover:bg-gray-200
                                transition
                            "
                        >
                            −
                        </button>


                        <div
                            id="log-serving-value"
                            class="
                                w-20
                                h-12
                                border
                                border-gray-300
                                rounded-lg
                                flex
                                items-center
                                justify-center
                                text-lg
                                font-bold
                                text-gray-900
                                bg-white
                            "
                        >
                            1
                        </div>


                        <button
                            type="button"
                            id="log-plus-btn"
                            class="
                                w-10
                                h-10
                                rounded-lg
                                bg-gray-100
                                text-gray-700
                                flex
                                items-center
                                justify-center
                                text-xl
                                font-semibold
                                hover:bg-gray-200
                                transition
                            "
                        >
                            +
                        </button>

                    </div>

                </div>


                <!-- NUTRITION BOX -->

                <div
                    class="
                        bg-emerald-50
                        rounded-xl
                        p-4
                        mb-5
                    "
                >

                    <p
                        class="
                            text-sm
                            text-gray-600
                            mb-4
                        "
                    >
                        Estimated nutrition per serving:
                    </p>


                    <div
                        class="
                            grid
                            grid-cols-4
                            gap-2
                            text-center
                        "
                    >

                        <!-- CALORIES -->

                        <div>

                            <p
                                id="modal-calories"
                                class="
                                    text-lg
                                    font-bold
                                    text-emerald-600
                                "
                            >
                                0
                            </p>

                            <p
                                class="
                                    text-xs
                                    text-gray-500
                                    mt-1
                                "
                            >
                                Calories
                            </p>

                        </div>


                        <!-- PROTEIN -->

                        <div>

                            <p
                                id="modal-protein"
                                class="
                                    text-lg
                                    font-bold
                                    text-blue-600
                                "
                            >
                                0g
                            </p>

                            <p
                                class="
                                    text-xs
                                    text-gray-500
                                    mt-1
                                "
                            >
                                Protein
                            </p>

                        </div>


                        <!-- CARBS -->

                        <div>

                            <p
                                id="modal-carbs"
                                class="
                                    text-lg
                                    font-bold
                                    text-orange-500
                                "
                            >
                                0g
                            </p>

                            <p
                                class="
                                    text-xs
                                    text-gray-500
                                    mt-1
                                "
                            >
                                Carbs
                            </p>

                        </div>


                        <!-- FAT -->

                        <div>

                            <p
                                id="modal-fat"
                                class="
                                    text-lg
                                    font-bold
                                    text-purple-600
                                "
                            >
                                0g
                            </p>

                            <p
                                class="
                                    text-xs
                                    text-gray-500
                                    mt-1
                                "
                            >
                                Fat
                            </p>

                        </div>

                    </div>

                </div>


                <!-- BUTTONS -->

                <div
                    class="
                        grid
                        grid-cols-2
                        gap-3
                    "
                >

                    <button
                        type="button"
                        id="cancel-log-meal"
                        class="
                            h-12
                            rounded-xl
                            bg-gray-100
                            text-gray-700
                            font-semibold
                            hover:bg-gray-200
                            transition
                        "
                    >
                        Cancel
                    </button>


                    <button
                        type="button"
                        id="confirm-log-meal"
                        class="
                            h-12
                            rounded-xl
                            bg-blue-600
                            text-white
                            font-semibold
                            hover:bg-blue-700
                            transition
                            flex
                            items-center
                            justify-center
                            gap-2
                        "
                    >

                        <i
                            class="fa-solid fa-clipboard-list"
                        ></i>

                        Log Meal

                    </button>

                </div>

            </div>

        </div>

    `;


    document.body.appendChild(modal);


    // ======================================
    // MODAL EVENTS
    // ======================================

    const backdrop =
        document.getElementById(
            "meal-log-backdrop"
        );

    const cancelBtn =
        document.getElementById(
            "cancel-log-meal"
        );

    const minusBtn =
        document.getElementById(
            "log-minus-btn"
        );

    const plusBtn =
        document.getElementById(
            "log-plus-btn"
        );

    const confirmBtn =
        document.getElementById(
            "confirm-log-meal"
        );


    backdrop?.addEventListener(
        "click",
        closeLogMealModal
    );


    cancelBtn?.addEventListener(
        "click",
        closeLogMealModal
    );


    minusBtn?.addEventListener(
        "click",
        () => {

            if (currentServingCount > 1) {

                currentServingCount--;

                updateLogModalNutrition();

            }

        }
    );


    plusBtn?.addEventListener(
        "click",
        () => {

            if (currentServingCount < 20) {

                currentServingCount++;

                updateLogModalNutrition();

            }

        }
    );


   confirmBtn?.addEventListener(
    "click",
    function (e) {
        e.preventDefault();
        e.stopPropagation();

        saveMealToFoodLog();
    }
);

}


// ==========================================
// OPEN LOG MEAL MODAL
// ==========================================



function openLogMealModal() {

    if (!selectedMeal) {
        alert("Please wait until the meal is loaded.");
        return;
    }

    currentServingCount = 1;

    const modal =
        document.getElementById("log-meal-modal");

    const image =
        document.getElementById("modal-meal-image");

    const name =
        document.getElementById("modal-meal-title");

    const servings =
        document.getElementById("servings-number");

    const mealImage =
        selectedMeal.image ||
        selectedMeal.thumbnail ||
        selectedMeal.strMealThumb ||
        "";

    const mealName =
        selectedMeal.name ||
        selectedMeal.strMeal ||
        "Unknown Meal";

    if (image) {
        image.src = mealImage;
        image.alt = mealName;
    }

    if (name) {
        name.textContent = mealName;
    }

    if (servings) {
        servings.textContent = currentServingCount;
    }

    updateLogModalNutrition();

    if (modal) {
        modal.classList.remove("hidden");
        modal.classList.add("flex");
    }

    document.body.classList.add("overflow-hidden");
}


// ==========================================
// CLOSE LOG MEAL MODAL
// ==========================================


function closeLogMealModal() {

    const modal =
        document.getElementById("log-meal-modal");

    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");

    document.body.classList.remove("overflow-hidden");
}


// ==========================================
// UPDATE MODAL NUTRITION
// ==========================================



function updateLogModalNutrition() {

    if (!selectedMeal) return;

    const calories =
        getNutritionValue(
            selectedMeal,
            "calories"
        );

    const protein =
        getNutritionValue(
            selectedMeal,
            "protein"
        );

    const carbs =
        getNutritionValue(
            selectedMeal,
            "carbs"
        );

    const fat =
        getNutritionValue(
            selectedMeal,
            "fat"
        );

    const servingsElement =
        document.getElementById(
            "servings-number"
        );

    const caloriesElement =
        document.getElementById(
            "modal-calories"
        );

    const proteinElement =
        document.getElementById(
            "modal-protein"
        );

    const carbsElement =
        document.getElementById(
            "modal-carbs"
        );

    const fatElement =
        document.getElementById(
            "modal-fat"
        );

    if (servingsElement) {
        servingsElement.textContent =
            currentServingCount;
    }

    if (caloriesElement) {
        caloriesElement.textContent =
            Math.round(
                calories *
                currentServingCount
            );
    }

    if (proteinElement) {
        proteinElement.textContent =
            `${Math.round(
                protein *
                currentServingCount
            )}g`;
    }

    if (carbsElement) {
        carbsElement.textContent =
            `${Math.round(
                carbs *
                currentServingCount
            )}g`;
    }

    if (fatElement) {
        fatElement.textContent =
            `${Math.round(
                fat *
                currentServingCount
            )}g`;
    }
}

// ==========================================
// LOG MEAL MODAL BUTTONS
// ==========================================

const closeLogModal =
    document.getElementById(
        "close-log-modal"
    );

const saveLogMeal =
    document.getElementById(
        "save-log-meal"
    );

const decreaseServing =
    document.getElementById(
        "decrease-serving"
    );

const increaseServing =
    document.getElementById(
        "increase-serving"
    );


// ==========================================
// CLOSE
// ==========================================

if (closeLogModal) {

    closeLogModal.addEventListener(
        "click",
        function (e) {

            e.preventDefault();

            closeLogMealModal();

        }
    );

}


// ==========================================
// SAVE
// ==========================================

if (saveLogMeal) {

const saveLogMealBtn =
    document.getElementById("save-log-meal");


if (saveLogMealBtn) {

    saveLogMealBtn.addEventListener(
        "click",
        function (e) {

            e.preventDefault();
            e.stopPropagation();


            if (!selectedMeal) {

                console.error(
                    "No selected meal/product"
                );

                return;
            }


            const titleElement =
                document.getElementById(
                    "modal-meal-title"
                );

            const imageElement =
                document.getElementById(
                    "modal-meal-image"
                );

            const servingsElement =
                document.getElementById(
                    "servings-number"
                );

            const caloriesElement =
                document.getElementById(
                    "modal-calories"
                );

            const proteinElement =
                document.getElementById(
                    "modal-protein"
                );

            const carbsElement =
                document.getElementById(
                    "modal-carbs"
                );

            const fatElement =
                document.getElementById(
                    "modal-fat"
                );


            const mealName =
                titleElement?.textContent?.trim() ||
                selectedMeal.name ||
                "Unknown Product";


            const mealImage =
                imageElement?.src ||
                selectedMeal.image ||
                "";


            const servings =
                Number(
                    servingsElement?.textContent
                ) || 1;


            const calories =
                Number(
                    getNutritionValue(
                        selectedMeal,
                        "calories"
                    )
                ) || 0;


            const protein =
                Number(
                    getNutritionValue(
                        selectedMeal,
                        "protein"
                    )
                ) || 0;


            const carbs =
                Number(
                    getNutritionValue(
                        selectedMeal,
                        "carbs"
                    )
                ) || 0;


            const fat =
                Number(
                    getNutritionValue(
                        selectedMeal,
                        "fat"
                    )
                ) || 0;


            // ======================================
            // GET OLD FOOD LOG
            // ======================================

            let foodLog = [];

            try {

                const oldLog =
                    localStorage.getItem(
                        "foodLog"
                    );

                if (oldLog) {

                    const parsed =
                        JSON.parse(oldLog);

                    if (
                        Array.isArray(parsed)
                    ) {
                        foodLog = parsed;
                    }
                }

            } catch (error) {

                console.warn(
                    "Invalid food log. Resetting."
                );

                foodLog = [];
            }


            // ======================================
            // CREATE FOOD LOG ITEM
            // ======================================

            const loggedMeal = {

                id: Date.now(),

                name: mealName,

                image: mealImage,

                servings: servings,

                calories:
                    Math.round(
                        calories * servings
                    ),

                protein:
                    Math.round(
                        protein * servings
                    ),

                carbs:
                    Math.round(
                        carbs * servings
                    ),

                fat:
                    Math.round(
                        fat * servings
                    ),

                caloriesPerServing:
                    calories,

                proteinPerServing:
                    protein,

                carbsPerServing:
                    carbs,

                fatPerServing:
                    fat,

                barcode:
                    selectedMeal.barcode ||
                    "",

                brand:
                    selectedMeal.brand ||
                    "",

                category:
                    selectedMeal.category ||
                    "",

                date:
                    new Date().toISOString(),

                time:
                    new Date().toLocaleTimeString(
                        [],
                        {
                            hour: "2-digit",
                            minute: "2-digit"
                        }
                    )
            };


            // ======================================
            // SAVE
            // ======================================

            foodLog.push(loggedMeal);


            localStorage.setItem(
                "foodLog",
                JSON.stringify(foodLog)
            );

            //  Close Log Meal modal
closeLogMealModal();


//  Show success message
showMealLoggedModal(
    selectedMeal,
    servings
);



            console.log(
                "PRODUCT SAVED TO FOOD LOG:",
                loggedMeal
            );


            // ======================================
            // CLOSE MODAL
            // ======================================

            closeLogMealModal();


            // ======================================
            // UPDATE FOOD LOG
            // ======================================

            if (
                typeof renderFoodLog ===
                "function"
            ) {
                renderFoodLog();
            }


            if (
                typeof updateFoodLogCount ===
                "function"
            ) {
                updateFoodLogCount();
            }


            // ======================================
            // GO TO FOOD LOG
            // ======================================

            window.location.hash =
                "foodlog";

            showPage("foodlog");


            // ======================================
            // SUCCESS
            // ======================================

            if (
                typeof showMealLoggedMessage ===
                "function"
            ) {

                showMealLoggedMessage(
                    mealName
                );
            }

        }
    );
}

}


// ==========================================
// DECREASE SERVINGS
// ==========================================

if (decreaseServing) {

    decreaseServing.addEventListener(
        "click",
        function (e) {

            e.preventDefault();

            if (currentServingCount > 1) {

                currentServingCount--;

                updateLogModalNutrition();

            }

        }
    );

}


// ==========================================
// INCREASE SERVINGS
// ==========================================

if (increaseServing) {

    increaseServing.addEventListener(
        "click",
        function (e) {

            e.preventDefault();

            if (currentServingCount < 20) {

                currentServingCount++;

                updateLogModalNutrition();

            }

        }
    );

}

// ==========================================
// SAVE MEAL TO FOOD LOG
// ==========================================


function saveMealToFoodLog() {

    try {

        if (!selectedMeal) {
            alert("No meal selected.");
            return;
        }

        const servings =
            Number(currentServingCount) || 1;

        const mealId =
            selectedMeal.id ||
            selectedMeal.idMeal ||
            Date.now();

        const mealName =
            selectedMeal.name ||
            selectedMeal.strMeal ||
            "Unknown Meal";

        const mealImage =
            selectedMeal.image ||
            selectedMeal.thumbnail ||
            selectedMeal.strMealThumb ||
            "";

        const calories =
            Number(
                getNutritionValue(
                    selectedMeal,
                    "calories"
                )
            ) || 0;

        const protein =
            Number(
                getNutritionValue(
                    selectedMeal,
                    "protein"
                )
            ) || 0;

        const carbs =
            Number(
                getNutritionValue(
                    selectedMeal,
                    "carbs"
                )
            ) || 0;

        const fat =
            Number(
                getNutritionValue(
                    selectedMeal,
                    "fat"
                )
            ) || 0;


        // GET OLD FOOD LOG

        let foodLog = [];

        try {

            const oldLog =
                localStorage.getItem("foodLog");

            if (oldLog) {

                const parsed =
                    JSON.parse(oldLog);

                if (Array.isArray(parsed)) {
                    foodLog = parsed;
                }

            }

        } catch (error) {

            console.warn(
                "Invalid old food log. Resetting."
            );

            foodLog = [];

        }


        // CREATE LOG ITEM

        const logItem = {

            id: Date.now(),

            mealId: mealId,

            name: mealName,

            image: mealImage,

            calories:
                Math.round(calories * servings),

            protein:
                Math.round(protein * servings),

            carbs:
                Math.round(carbs * servings),

            fat:
                Math.round(fat * servings),

            servings: servings,

            category:
                selectedMeal.category ||
                selectedMeal.strCategory ||
                "",

            area:
                selectedMeal.area ||
                selectedMeal.strArea ||
                "",

            time:
                new Date().toLocaleTimeString(
                    [],
                    {
                        hour: "2-digit",
                        minute: "2-digit"
                    }
                ),

            date:
                new Date().toLocaleDateString()

        };


        // SAVE

        foodLog.push(logItem);

        localStorage.setItem(
            "foodLog",
            JSON.stringify(foodLog)
        );


        // VERIFY

        console.log(
            "MEAL SAVED SUCCESSFULLY:",
            logItem
        );


        // CLOSE MODAL

        closeLogMealModal();


        // UPDATE FOOD LOG

        if (
            typeof renderFoodLog ===
            "function"
        ) {
            renderFoodLog();
        }


        if (
            typeof updateFoodLogCount ===
            "function"
        ) {
            updateFoodLogCount();
        }


        // SUCCESS MESSAGE

        if (
            typeof showMealLoggedMessage ===
            "function"
        ) {
            showMealLoggedMessage(
                mealName
            );
        }


    } catch (error) {

        console.error(
            "SAVE MEAL ERROR:",
            error
        );

        alert(
            "Something went wrong while saving the meal."
        );

    }

}


// ==========================================
// SUCCESS MESSAGE
// ==========================================

function showMealLoggedMessage(mealName) {

    const oldToast =
        document.getElementById(
            "meal-log-toast"
        );

    if (oldToast) {

        oldToast.remove();

    }


    const toast =
        document.createElement("div");

    toast.id =
        "meal-log-toast";

    toast.className =
        "fixed top-6 right-6 z-[10000] bg-emerald-600 text-white px-5 py-4 rounded-xl shadow-xl flex items-center gap-3";


    toast.innerHTML = `

        <div
            class="
                w-8
                h-8
                rounded-full
                bg-white/20
                flex
                items-center
                justify-center
            "
        >

            <i class="fa-solid fa-check"></i>

        </div>


        <div>

            <p class="font-bold">
                Meal Logged!
            </p>

            <p class="text-sm text-emerald-50">
                ${mealName} added to your Food Log.
            </p>

        </div>

    `;


    document.body.appendChild(
        toast
    );


    setTimeout(() => {

        toast.remove();

    }, 3000);

}


// ==========================================
// LOG MEAL BUTTON EVENT
// ==========================================

if (logMealBtn) {

    logMealBtn.addEventListener(
        "click",
        (e) => {

            e.preventDefault();

            openLogMealModal();

        }
    );

}


// ==========================================
// ESCAPE KEY CLOSE MODAL
// ==========================================

document.addEventListener(
    "keydown",
    (e) => {

        if (e.key === "Escape") {

            closeLogMealModal();

        }

    }
);


// ==========================================
// OPEN MEAL
// ==========================================

function openMeal(mealId) {

    if (!mealId) return;

    loadMealDetails(
        mealId
    );

}


// ==========================================
// RECIPE CARD CLICK
// ==========================================

if (recipesGrid) {

    recipesGrid.addEventListener(
        "click",
        (e) => {

            const card =
                e.target.closest(
                    ".recipe-card"
                );

            if (!card) return;


            const mealId =
                card.dataset.mealId;

            if (!mealId) return;


            const title =
                card.querySelector("h3");


            const mealName =
                title
                    ? title.textContent.trim()
                    : "";


            const slug =
                createMealSlug(
                    mealName
                );


            const newUrl =
                `/meal/${slug}`;


            history.pushState(
                {
                    mealId
                },
                "",
                newUrl
            );


            openMeal(
                mealId
            );

        }
    );

}


// ==========================================
// BACK TO MEALS
// ==========================================

if (backToMealsBtn) {

    backToMealsBtn.addEventListener(
        "click",
        () => {

            if (mealDetails) {

                mealDetails.classList.add(
                    "hidden"
                );

            }


            if (allRecipesSection) {

                allRecipesSection.classList.remove(
                    "hidden"
                );

            }


            history.pushState(
                {},
                "",
                "/"
            );


            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


// ==========================================
// BROWSER BACK / FORWARD
// ==========================================

window.addEventListener(
    "popstate",
    () => {

        const mealId =
            getMealIdFromUrl();


        if (mealId) {

            loadMealDetails(
                mealId
            );

            return;

        }


        if (mealDetails) {

            mealDetails.classList.add(
                "hidden"
            );

        }


        if (allRecipesSection) {

            allRecipesSection.classList.remove(
                "hidden"
            );

        }


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


// ==========================================
// RANDOM RECIPES
// ==========================================

function loadRandomMeals() {

    const randomLetters = [

        "a",
        "b",
        "c",
        "d",
        "e",
        "f",
        "g",
        "h",
        "i",
        "j",
        "k",
        "l",
        "m",
        "n",
        "o",
        "p",
        "r",
        "s",
        "t"

    ];


    const randomLetter =
        randomLetters[
            Math.floor(
                Math.random() *
                randomLetters.length
            )
        ];


    console.log(
        "Loading random recipes with letter:",
        randomLetter
    );


    getMeals(
        `${API_BASE_URL}/search?q=${randomLetter}&page=1&limit=25`
    );

}


// ==========================================
// RENDER FOOD LOG
// ==========================================

function renderFoodLog() {

    const foodLogList =
        document.getElementById(
            "logged-items-list"
        );

    if (!foodLogList) return;


    const foodLog =
        JSON.parse(
            localStorage.getItem(
                "foodLog"
            )
        ) || [];


    if (foodLog.length === 0) {

        foodLogList.innerHTML = `

            <div
                class="
                    text-center
                    py-10
                    text-gray-500
                "
            >

                <i
                    class="
                        fa-solid
                        fa-utensils
                        text-4xl
                        mb-3
                        text-gray-300
                    "
                ></i>

                <p class="font-medium">
                    No meals logged today
                </p>

                <p class="text-sm mt-1">
                    Add meals from the Meals page or scan products
                </p>

            </div>

        `;


        updateNutritionSummary([]);

        updateFoodLogCount();

        return;

    }


    foodLogList.innerHTML =
        foodLog.map((meal) => {

            const calories =
                Number(meal.calories) || 0;

            const protein =
                Number(meal.protein) || 0;

            const carbs =
                Number(meal.carbs) || 0;

            const fat =
                Number(meal.fat) || 0;

            const servings =
                Number(meal.servings) || 1;


            const totalCalories =
                Math.round(
                    calories *
                    servings
                );

            const totalProtein =
                Math.round(
                    protein *
                    servings
                );

            const totalCarbs =
                Math.round(
                    carbs *
                    servings
                );

            const totalFat =
                Math.round(
                    fat *
                    servings
                );


            return `

                <div
                    class="
                        food-log-card
                        bg-gray-50
                        rounded-xl
                        p-4
                        flex
                        items-center
                        gap-4
                    "
                    data-id="${meal.id}"
                >

                    <img
                        src="${meal.image || ""}"
                        alt="${meal.name}"
                        class="
                            w-16
                            h-16
                            rounded-xl
                            object-cover
                            flex-shrink-0
                        "
                    >


                    <div class="flex-1 min-w-0">

                        <h4
                            class="
                                font-bold
                                text-gray-900
                                truncate
                            "
                        >
                            ${meal.name}
                        </h4>


                        <div
                            class="
                                flex
                                items-center
                                gap-2
                                text-sm
                                text-gray-500
                                mt-1
                            "
                        >

                            <span>
                                ${servings}
                                ${
                                    servings === 1
                                        ? "serving"
                                        : "servings"
                                }
                            </span>

                            <span>•</span>

                            <span class="text-emerald-600">
                                Recipe
                            </span>

                        </div>


                        <p
                            class="
                                text-xs
                                text-gray-400
                                mt-1
                            "
                        >
                            ${meal.time || meal.date || ""}
                        </p>

                    </div>


                    <div
                        class="
                            flex
                            items-center
                            gap-2
                            flex-shrink-0
                        "
                    >

                        <div class="text-center mr-2">

                            <p
                                class="
                                    text-lg
                                    font-bold
                                    text-emerald-600
                                "
                            >
                                ${totalCalories}
                            </p>

                            <p class="text-xs text-gray-500">
                                kcal
                            </p>

                        </div>


                        <span
                            class="
                                px-2
                                py-1
                                bg-blue-50
                                text-blue-600
                                text-xs
                                rounded-md
                            "
                        >
                            ${totalProtein}g P
                        </span>


                        <span
                            class="
                                px-2
                                py-1
                                bg-amber-50
                                text-amber-600
                                text-xs
                                rounded-md
                            "
                        >
                            ${totalCarbs}g C
                        </span>


                        <span
                            class="
                                px-2
                                py-1
                                bg-purple-50
                                text-purple-600
                                text-xs
                                rounded-md
                            "
                        >
                            ${totalFat}g F
                        </span>


                        <button
                            type="button"
                            class="
                                delete-food-btn
                                ml-2
                                w-9
                                h-9
                                flex
                                items-center
                                justify-center
                                rounded-lg
                                text-gray-400
                                hover:text-red-500
                                hover:bg-red-50
                                transition
                            "
                            data-id="${meal.id}"
                            title="Delete meal"
                        >

                            <i class="fa-solid fa-trash"></i>

                        </button>

                    </div>

                </div>

            `;

        }).join("");


    updateNutritionSummary(foodLog);

    updateFoodLogCount();

}


// ==================================================
// WEEKLY OVERVIEW
// ==================================================

function updateWeeklyOverview() {

    const weeklyChart =
        document.getElementById("weekly-chart");

    const weeklyAverageElement =
        document.getElementById("weekly-average");

    const weeklyItemsElement =
        document.getElementById("weekly-total-items");

    const weeklyGoalElement =
        document.getElementById("weekly-days-on-goal");

    const calorieGoalElement =
        document.getElementById("weekly-calorie-goal");


    if (!weeklyChart) return;


    // ==========================================
    // GET FOOD LOG
    // ==========================================

    const foodLog =
        JSON.parse(
            localStorage.getItem("foodLog")
        ) || [];


    // ==========================================
    // GET CALORIE GOAL
    // ==========================================

    let calorieGoal = 2000;

    const savedGoal =
        localStorage.getItem("calorieGoal");

    if (
        savedGoal &&
        Number(savedGoal) > 0
    ) {
        calorieGoal =
            Number(savedGoal);
    }


    if (calorieGoalElement) {
        calorieGoalElement.textContent =
            `${Math.round(calorieGoal)} kcal`;
    }


    // ==========================================
    // CURRENT WEEK
    // Sunday -> Saturday
    // ==========================================

    const today = new Date();

    today.setHours(
        0,
        0,
        0,
        0
    );


    const startOfWeek =
        new Date(today);

    const dayOfWeek =
        today.getDay();

    startOfWeek.setDate(
        today.getDate() - dayOfWeek
    );

    startOfWeek.setHours(
        0,
        0,
        0,
        0
    );


    // ==========================================
    // CREATE 7 DAYS
    // ==========================================

    const weekDays = [];

    for (
        let i = 0;
        i < 7;
        i++
    ) {

        const date =
            new Date(startOfWeek);

        date.setDate(
            startOfWeek.getDate() + i
        );

        date.setHours(
            0,
            0,
            0,
            0
        );


        weekDays.push({
            date: date,
            calories: 0,
            items: 0
        });

    }


    // ==========================================
    // ADD FOOD LOG ITEMS TO DAYS
    // ==========================================

    foodLog.forEach((meal) => {

        let mealDate = null;


        // --------------------------------------
        // Try ISO date
        // --------------------------------------

        if (meal.date) {

            const parsed =
                new Date(meal.date);

            if (
                !isNaN(
                    parsed.getTime()
                )
            ) {
                mealDate = parsed;
            }

        }


        // --------------------------------------
        // Try meal.time/date fallback
        // --------------------------------------

        if (!mealDate && meal.date) {

            const parsed =
                new Date(
                    String(meal.date)
                );

            if (
                !isNaN(
                    parsed.getTime()
                )
            ) {
                mealDate = parsed;
            }

        }


        if (!mealDate) return;


        mealDate.setHours(
            0,
            0,
            0,
            0
        );


        // --------------------------------------
        // Find matching day
        // --------------------------------------

        const matchingDay =
            weekDays.find((day) => {

                return (
                    day.date.getTime() ===
                    mealDate.getTime()
                );

            });


        if (!matchingDay) return;


        // --------------------------------------
        // Calories
        // --------------------------------------

        const calories =
            Number(meal.calories) || 0;

        const servings =
            Number(meal.servings) || 1;


        matchingDay.calories +=
            calories * servings;


        matchingDay.items++;

    });


    // ==========================================
    // ROUND CALORIES
    // ==========================================

    weekDays.forEach((day) => {

        day.calories =
            Math.round(
                day.calories
            );

    });


    // ==========================================
    // WEEK TOTALS
    // ==========================================

    const weeklyCalories =
        weekDays.reduce(
            (total, day) =>
                total + day.calories,
            0
        );


    const weeklyItems =
        weekDays.reduce(
            (total, day) =>
                total + day.items,
            0
        );


    // ==========================================
    // WEEKLY AVERAGE
    // ==========================================

    const weeklyAverage =
        Math.round(
            weeklyCalories / 7
        );


    // ==========================================
    // DAYS ON GOAL
    //
    // A day counts as "On Goal" when:
    // 90% <= calories <= 100% of goal
    // ==========================================

    const minimumGoal =
        calorieGoal * 0.9;


    const daysOnGoal =
        weekDays.filter((day) => {

            return (
                day.calories >= minimumGoal &&
                day.calories <= calorieGoal
            );

        }).length;


    // ==========================================
    // UPDATE CARDS
    // ==========================================

    if (weeklyAverageElement) {

        weeklyAverageElement.textContent =
            `${weeklyAverage.toLocaleString()} kcal`;

    }


    if (weeklyItemsElement) {

        weeklyItemsElement.textContent =
            `${weeklyItems} ${
                weeklyItems === 1
                    ? "item"
                    : "items"
            }`;

    }


    if (weeklyGoalElement) {

        weeklyGoalElement.textContent =
            `${daysOnGoal} / 7`;

    }


    // ==========================================
    // RENDER 7 DAYS
    // ==========================================

    weeklyChart.innerHTML =
        weekDays.map((day, index) => {

            const isToday =
                day.date.getTime() ===
                today.getTime();


            const dayName =
                day.date.toLocaleDateString(
                    "en-US",
                    {
                        weekday: "short"
                    }
                );


            const dayNumber =
                day.date.getDate();


            // ----------------------------------
            // Progress
            // ----------------------------------

            const percentage =
                calorieGoal > 0
                    ? Math.min(
                        Math.round(
                            (
                                day.calories /
                                calorieGoal
                            ) * 100
                        ),
                        100
                    )
                    : 0;


            // ----------------------------------
            // Status
            // ----------------------------------

            let statusClass =
                "bg-gray-50 border-gray-100";

            let caloriesClass =
                "text-gray-400";

            let barClass =
                "bg-gray-300";


            if (day.calories > 0) {

                statusClass =
                    "bg-emerald-50 border-emerald-100";

                caloriesClass =
                    "text-emerald-600";

                barClass =
                    "bg-emerald-500";

            }


            if (
                day.calories > calorieGoal
            ) {

                statusClass =
                    "bg-orange-50 border-orange-100";

                caloriesClass =
                    "text-orange-600";

                barClass =
                    "bg-orange-500";

            }


            if (isToday) {

                statusClass =
                    "bg-indigo-50 border-indigo-300";

                caloriesClass =
                    "text-indigo-600";

                barClass =
                    "bg-indigo-500";

            }


            return `

                <div
                    class="
                        relative
                        rounded-xl
                        border
                        p-3
                        text-center
                        min-h-[150px]
                        flex
                        flex-col
                        justify-between
                        ${statusClass}
                    "
                >

                    ${
                        isToday
                            ? `
                                <span
                                    class="
                                        absolute
                                        -top-2
                                        left-1/2
                                        -translate-x-1/2
                                        px-2
                                        py-0.5
                                        rounded-full
                                        bg-indigo-600
                                        text-white
                                        text-[10px]
                                        font-bold
                                    "
                                >
                                    TODAY
                                </span>
                              `
                            : ""
                    }


                    <div>

                        <p
                            class="
                                text-xs
                                font-medium
                                text-gray-500
                            "
                        >
                            ${dayName}
                        </p>


                        <p
                            class="
                                text-sm
                                font-bold
                                text-gray-900
                                mt-1
                            "
                        >
                            ${dayNumber}
                        </p>

                    </div>


                    <div>

                        <p
                            class="
                                text-xl
                                font-bold
                                ${caloriesClass}
                            "
                        >
                            ${
                                day.calories > 0
                                    ? day.calories.toLocaleString()
                                    : "0"
                            }
                        </p>


                        <p
                            class="
                                text-[11px]
                                text-gray-400
                            "
                        >
                            kcal
                        </p>

                    </div>


                    <div>

                        <div
                            class="
                                w-full
                                h-2
                                bg-gray-200
                                rounded-full
                                overflow-hidden
                                mb-2
                            "
                        >

                            <div
                                class="
                                    h-full
                                    rounded-full
                                    transition-all
                                    ${barClass}
                                "
                                style="
                                    width: ${percentage}%;
                                "
                            ></div>

                        </div>


                        <p
                            class="
                                text-[11px]
                                text-gray-400
                            "
                        >
                            ${
                                day.items
                            }
                            ${
                                day.items === 1
                                    ? "item"
                                    : "items"
                            }
                        </p>

                    </div>

                </div>

            `;

        }).join("");

}


// ==========================================
// DELETE ONE FOOD LOG ITEM
// ==========================================

document.addEventListener(
    "click",
    (e) => {

        const deleteBtn =
            e.target.closest(
                ".delete-food-btn"
            );

        if (!deleteBtn) return;


        const mealId =
            Number(
                deleteBtn.dataset.id
            );


        let foodLog =
            JSON.parse(
                localStorage.getItem(
                    "foodLog"
                )
            ) || [];


        foodLog =
            foodLog.filter(
                (meal) =>
                    Number(meal.id) !== mealId
            );


        localStorage.setItem(
            "foodLog",
            JSON.stringify(foodLog)
        );


        renderFoodLog();

        updateFoodLogCount();

    }
);


// ==========================================
// UPDATE NUTRITION SUMMARY
// ==========================================

// ==========================================
// UPDATE NUTRITION SUMMARY - DYNAMIC
// ==========================================

function updateNutritionSummary(foodLog) {

    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;


    // ==========================================
    // CALCULATE TOTAL NUTRITION
    // ==========================================

    foodLog.forEach((meal) => {

        const servings =
            Number(meal.servings) || 1;


        totalCalories +=
            (Number(meal.calories) || 0) *
            servings;


        totalProtein +=
            (Number(meal.protein) || 0) *
            servings;


        totalCarbs +=
            (Number(meal.carbs) || 0) *
            servings;


        totalFat +=
            (Number(meal.fat) || 0) *
            servings;

    });


    totalCalories =
        Math.round(totalCalories);

    totalProtein =
        Math.round(totalProtein);

    totalCarbs =
        Math.round(totalCarbs);

    totalFat =
        Math.round(totalFat);


    // ==========================================
    // DYNAMIC DAILY CALORIE GOAL
    // ==========================================

    let calorieGoal = 2000;


    // Try to get user's calorie goal
    // from localStorage

    const savedCalories =
        localStorage.getItem("calorieGoal");


    if (
        savedCalories &&
        Number(savedCalories) > 0
    ) {

        calorieGoal =
            Number(savedCalories);

    }


    // ==========================================
    // CALCULATE CALORIE PERCENTAGE
    // ==========================================

    const caloriePercentage =
        calorieGoal > 0
            ? Math.min(
                Math.round(
                    (totalCalories / calorieGoal) * 100
                ),
                100
            )
            : 0;


    // ==========================================
    // CALORIES
    // ==========================================

    const caloriesText =
        document.querySelector(
            "#foodlog-today-section .bg-emerald-50 span.text-sm.text-gray-500"
        );


    if (caloriesText) {

        caloriesText.textContent =
            `${totalCalories} / ${calorieGoal} kcal`;

    }


    // ==========================================
    // CALORIE PROGRESS BAR
    // ==========================================

    const caloriesCard =
        document.querySelector(
            "#foodlog-today-section .bg-emerald-50"
        );


    if (caloriesCard) {

        const progressBar =
            caloriesCard.querySelector(
                ".bg-emerald-500"
            );


        if (progressBar) {

            progressBar.style.width =
                `${caloriePercentage}%`;

        }

    }


    // ==========================================
    // PROTEIN
    // ==========================================

    const proteinText =
        document.querySelector(
            "#foodlog-today-section .bg-blue-50 span.text-sm.text-gray-500"
        );


    if (proteinText) {

        proteinText.textContent =
            `${totalProtein} / 50 g`;

    }


    // ==========================================
    // CARBS
    // ==========================================

    const carbsText =
        document.querySelector(
            "#foodlog-today-section .bg-amber-50 span.text-sm.text-gray-500"
        );


    if (carbsText) {

        carbsText.textContent =
            `${totalCarbs} / 250 g`;

    }


    // ==========================================
    // FAT
    // ==========================================

    const fatText =
        document.querySelector(
            "#foodlog-today-section .bg-purple-50 span.text-sm.text-gray-500"
        );


    if (fatText) {

        fatText.textContent =
            `${totalFat} / 65 g`;

    }

}


// ==========================================
// NUTRITION DATABASE
// ==========================================

const nutritionDatabase = {

    beef: {
        calories: 250,
        protein: 26,
        carbs: 0,
        fat: 17
    },

    "beef cuts": {
        calories: 250,
        protein: 26,
        carbs: 0,
        fat: 17
    },

    chicken: {
        calories: 165,
        protein: 31,
        carbs: 0,
        fat: 3.6
    },

    chicken_breast: {
        calories: 165,
        protein: 31,
        carbs: 0,
        fat: 3.6
    },

    pork: {
        calories: 242,
        protein: 27,
        carbs: 0,
        fat: 14
    },

    lamb: {
        calories: 294,
        protein: 25,
        carbs: 0,
        fat: 21
    },

    salmon: {
        calories: 208,
        protein: 20,
        carbs: 0,
        fat: 13
    },

    tuna: {
        calories: 132,
        protein: 28,
        carbs: 0,
        fat: 1
    },

    rice: {
        calories: 130,
        protein: 2.7,
        carbs: 28,
        fat: 0.3
    },

    pasta: {
        calories: 157,
        protein: 5.8,
        carbs: 30.9,
        fat: 0.9
    },

    potato: {
        calories: 77,
        protein: 2,
        carbs: 17,
        fat: 0.1
    },

    onion: {
        calories: 40,
        protein: 1.1,
        carbs: 9.3,
        fat: 0.1
    },

    tomato: {
        calories: 18,
        protein: 0.9,
        carbs: 3.9,
        fat: 0.2
    },

    egg: {
        calories: 143,
        protein: 12.6,
        carbs: 0.7,
        fat: 9.5
    },

    milk: {
        calories: 61,
        protein: 3.2,
        carbs: 4.8,
        fat: 3.3
    },

    cheese: {
        calories: 402,
        protein: 25,
        carbs: 1.3,
        fat: 33
    },

    butter: {
        calories: 717,
        protein: 0.9,
        carbs: 0.1,
        fat: 81
    },

    oil: {
        calories: 884,
        protein: 0,
        carbs: 0,
        fat: 100
    },

    chorizo: {
        calories: 455,
        protein: 24,
        carbs: 2,
        fat: 38
    },

    morcilla: {
        calories: 379,
        protein: 15,
        carbs: 2,
        fat: 34
    },

    bread: {
        calories: 265,
        protein: 9,
        carbs: 49,
        fat: 3.2
    },

    avocado: {
        calories: 160,
        protein: 2,
        carbs: 8.5,
        fat: 14.7
    },

    banana: {
        calories: 89,
        protein: 1.1,
        carbs: 22.8,
        fat: 0.3
    },

    apple: {
        calories: 52,
        protein: 0.3,
        carbs: 13.8,
        fat: 0.2
    }

};
// ==========================================
// FIND NUTRITION INGREDIENT
// ==========================================

function findNutritionIngredient(name) {

    if (!name) return null;

    const normalized =
        name
            .toLowerCase()
            .trim();

    const keys =
        Object.keys(
            nutritionDatabase
        );

    // Exact match
    if (
        nutritionDatabase[
            normalized
        ]
    ) {

        return nutritionDatabase[
            normalized
        ];

    }

    // Partial match
    const matchedKey =
        keys.find((key) =>
            normalized.includes(key) ||
            key.includes(normalized)
        );

    if (matchedKey) {

        return nutritionDatabase[
            matchedKey
        ];

    }

    return null;

}
// ==========================================
// CALCULATE MEAL NUTRITION
// ==========================================

function calculateMealNutrition(meal) {

    const ingredients =
        meal.ingredients || [];

    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;
    let totalFat = 0;

    let matchedIngredients = 0;


    ingredients.forEach((item) => {

        const ingredientName =
            item.ingredient ||
            item.name ||
            "";

        const measure =
            item.measure ||
            item.amount ||
            "";


        const nutrition =
            findNutritionIngredient(
                ingredientName
            );


        if (!nutrition) {
            return;
        }


        matchedIngredients++;


        // Try to determine quantity
        const quantity =
            extractQuantity(
                measure
            );


        // Nutrition database is per 100g
        const multiplier =
            quantity > 0
                ? quantity / 100
                : 1;


        totalCalories +=
            nutrition.calories *
            multiplier;


        totalProtein +=
            nutrition.protein *
            multiplier;


        totalCarbs +=
            nutrition.carbs *
            multiplier;


        totalFat +=
            nutrition.fat *
            multiplier;

    });


    return {

        calories:
            Math.round(
                totalCalories
            ),

        protein:
            Math.round(
                totalProtein
            ),

        carbs:
            Math.round(
                totalCarbs
            ),

        fat:
            Math.round(
                totalFat
            ),

        matchedIngredients,

        totalIngredients:
            ingredients.length

    };

}
// ==========================================
// EXTRACT QUANTITY
// ==========================================

function extractQuantity(measure) {

    if (!measure) {
        return 100;
    }


    const text =
        measure
            .toLowerCase()
            .replace(",", ".")
            .trim();


    // Example:
    // 500g
    // 500 g

    const gramsMatch =
        text.match(
            /(\d+(?:\.\d+)?)\s*g/
        );


    if (gramsMatch) {

        return Number(
            gramsMatch[1]
        );

    }


    // Example:
    // 1 kg
    // 2kg

    const kgMatch =
        text.match(
            /(\d+(?:\.\d+)?)\s*kg/
        );


    if (kgMatch) {

        return (
            Number(
                kgMatch[1]
            ) * 1000
        );

    }


    // If just number
    const numberMatch =
        text.match(
            /(\d+(?:\.\d+)?)/
        );


    if (numberMatch) {

        return Number(
            numberMatch[1]
        ) * 100;

    }


    return 100;

}


// ==========================================
// UPDATE FOOD LOG COUNT
// ==========================================

function updateFoodLogCount() {

    const foodLog =
        JSON.parse(
            localStorage.getItem(
                "foodLog"
            )
        ) || [];


    const loggedItemsTitle =
        document.querySelector(
            "#foodlog-today-section h4"
        );


    if (loggedItemsTitle) {

        loggedItemsTitle.innerHTML =
            `Logged Items (${foodLog.length})`;

    }


    const clearBtn =
        document.getElementById(
            "clear-foodlog"
        );


    if (clearBtn) {

        clearBtn.style.display =
            foodLog.length > 0
                ? "block"
                : "none";

    }

}
function updateLogMealModalNutrition() {

    const calories =
        parseFloat(
            document.getElementById("detail-calories")?.textContent
        ) || 0;

    const protein =
        parseFloat(
            document.getElementById("detail-protein")?.textContent
        ) || 0;

    const carbs =
        parseFloat(
            document.getElementById("detail-carbs")?.textContent
        ) || 0;

    const fat =
        parseFloat(
            document.getElementById("detail-fat")?.textContent
        ) || 0;

    const servings =
        Number(
            document.getElementById("servings-number")?.textContent
        ) || 1;


    document.getElementById("modal-calories").textContent =
        Math.round(calories * servings);

    document.getElementById("modal-protein").textContent =
        `${Math.round(protein * servings)}g`;

    document.getElementById("modal-carbs").textContent =
        `${Math.round(carbs * servings)}g`;

    document.getElementById("modal-fat").textContent =
        `${Math.round(fat * servings)}g`;
}


const servingsNumber =
    document.getElementById("servings-number");


increaseServing.addEventListener("click", () => {

    let servings =
        Number(servingsNumber.textContent) || 1;

    servings++;

    servingsNumber.textContent = servings;

    updateLogMealModalNutrition();
});


decreaseServing.addEventListener("click", () => {

    let servings =
        Number(servingsNumber.textContent) || 1;

    if (servings > 1) {
        servings--;
    }

    servingsNumber.textContent = servings;

    updateLogMealModalNutrition();
});


// ==========================================
// CLEAR FOOD LOG
// ==========================================

const clearFoodLog =
    document.getElementById(
        "clear-foodlog"
    );


if (clearFoodLog) {

    clearFoodLog.addEventListener(
        "click",
        () => {

            const confirmed =
                confirm(
                    "Are you sure you want to clear your Food Log?"
                );


            if (!confirmed) return;


            localStorage.removeItem(
                "foodLog"
            );


            renderFoodLog();

            updateFoodLogCount();

        }
    );

}


// ==========================================
// INITIAL LOAD
// ==========================================

// Create modal immediately
createLogMealModal();

// Load categories
loadCategories();


// ==========================================
// OPEN MEAL FROM URL
// ==========================================

const initialMeal =
    getMealIdFromUrl();


if (initialMeal) {

    if (allRecipesSection) {

        allRecipesSection.classList.add(
            "hidden"
        );

    }


    if (mealDetails) {

        mealDetails.classList.remove(
            "hidden"
        );

    }


    loadMealDetails(
        initialMeal
    );

} else {

    loadRandomMeals();

}


// ==========================================
// APPLY SAVED VIEW
// ==========================================

const savedView =
    localStorage.getItem(
        "recipeView"
    );


if (savedView === "list") {

    setListView(false);

} else {

    setGridView(false);

}


// ==========================================
// LOG MEAL BUTTON EVENT
// ==========================================

document.addEventListener("click", function (e) {

    const btn = e.target.closest("#log-meal-btn");

    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();

    openLogMealModal();

});

/* =========================================================
   WEEKLY FOOD LOG OVERVIEW
   ========================================================= */

function renderWeeklyOverview() {

  const weeklyChart = document.getElementById("weekly-chart");

  if (!weeklyChart) {
    return;
  }

  const foodLog =
    JSON.parse(localStorage.getItem("foodLog")) || [];

  const dailyGoal = 2000;

  const today = new Date();

  const startOfWeek = new Date(today);

  startOfWeek.setHours(0, 0, 0, 0);

  startOfWeek.setDate(
    today.getDate() - today.getDay()
  );

  const dayNames = [
    "Sun",
    "Mon",
    "Tue",
    "Wed",
    "Thu",
    "Fri",
    "Sat"
  ];

  const days = [];

  for (let i = 0; i < 7; i++) {

    const date = new Date(startOfWeek);

    date.setDate(
      startOfWeek.getDate() + i
    );

    date.setHours(0, 0, 0, 0);

    days.push(date);
  }


  weeklyChart.innerHTML = days.map((date, index) => {

    const dateString = date.toDateString();

    const dayMeals = foodLog.filter(meal => {

      if (!meal.date) {
        return false;
      }

      return (
        new Date(meal.date).toDateString() === dateString
      );

    });


    const calories = dayMeals.reduce(
      (total, meal) => {

        return total + (
          Number(meal.calories) || 0
        );

      },
      0
    );


    const itemsCount = dayMeals.length;


    const isToday =
      date.toDateString() === today.toDateString();


    /*
      Today = highlighted
    */
    const cardClass = isToday
      ? "bg-indigo-100"
      : "bg-transparent";


    /*
      Calories color
    */
    let calorieClass = "text-gray-300";

    if (calories > 0 && calories <= dailyGoal) {
      calorieClass = "text-emerald-600";
    }

    if (calories > dailyGoal) {
      calorieClass = "text-orange-500";
    }


    return `
      <div
        class="
          ${cardClass}
          rounded-xl
          px-2
          py-2
          text-center
          min-h-[112px]
          flex
          flex-col
          items-center
          justify-center
        "
      >

        <p class="text-xs text-gray-500">
          ${dayNames[index]}
        </p>

        <p class="text-sm font-semibold text-gray-900 mt-1">
          ${date.getDate()}
        </p>

        <p
          class="
            text-lg
            font-bold
            ${calorieClass}
            mt-2
          "
        >
          ${Math.round(calories)}
        </p>

        <p class="text-xs text-gray-300">
          kcal
        </p>

        ${
          itemsCount > 0
            ? `
              <p class="text-xs text-gray-400 mt-1">
                ${itemsCount}
                ${itemsCount === 1 ? "item" : "items"}
              </p>
            `
            : ""
        }

      </div>
    `;

  }).join("");


  const goalElement =
    document.getElementById("weekly-calorie-goal");

  if (goalElement) {
    goalElement.textContent =
      `${dailyGoal} kcal`;
  }


  updateWeeklyStats(
    foodLog,
    days,
    dailyGoal
  );
}


/* =========================================================
   WEEKLY STATISTICS
   ========================================================= */

function updateWeeklyStats(
  foodLog,
  days,
  dailyGoal
) {

  /*
    Calculate calories for every day
  */
  const dailyCalories = days.map(day => {

    const dayString =
      day.toDateString();

    return foodLog
      .filter(meal => {

        if (!meal.date) {
          return false;
        }

        return (
          new Date(meal.date)
            .toDateString() === dayString
        );

      })
      .reduce(
        (total, meal) => {

          return total + (
            Number(meal.calories) || 0
          );

        },
        0
      );

  });


  /*
    Weekly total calories
  */
  const weeklyTotal =
    dailyCalories.reduce(
      (sum, calories) => sum + calories,
      0
    );


  /*
    Weekly average

    Divide by 7 so the empty days
    count as zero, just like the screenshot.
  */
  const weeklyAverage =
    weeklyTotal / 7;


  /*
    Total logged items this week
  */
  let totalItems = 0;

  days.forEach(day => {

    const dayString =
      day.toDateString();

    const count =
      foodLog.filter(meal => {

        if (!meal.date) {
          return false;
        }

        return (
          new Date(meal.date)
            .toDateString() === dayString
        );

      }).length;

    totalItems += count;

  });


  /*
    Days on goal

    Goal:
    > 0 calories
    <= 2000 calories
  */
  const daysOnGoal =
    dailyCalories.filter(calories => {

      return (
        calories > 0 &&
        calories <= dailyGoal
      );

    }).length;


  /*
    Update Weekly Average
  */
  const averageElement =
    document.getElementById("weekly-average");

  if (averageElement) {

    averageElement.textContent =
      `${Math.round(weeklyAverage)} kcal`;

  }


  /*
    Update Total Items
  */
  const itemsElement =
    document.getElementById("weekly-total-items");

  if (itemsElement) {

    itemsElement.textContent =
      `${totalItems} ${
        totalItems === 1
          ? "item"
          : "items"
      }`;

  }


  /*
    Update Days On Goal
  */
  const goalDaysElement =
    document.getElementById("weekly-days-goal");

  if (goalDaysElement) {

    goalDaysElement.textContent =
      `${daysOnGoal} / 7`;

  }

}


/* =========================================================
   INITIAL LOAD
   ========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    renderWeeklyOverview();

  }
);



// ==========================================
// PRODUCTS API
// ==========================================

// ==========================================
// PRODUCTS API
// ==========================================

const PRODUCTS_API =
    "https://nutriplan-api.vercel.app/api/products";


// DOM ELEMENTS

const productSearchInput =
    document.getElementById("product-search-input");

const productSearchBtn =
    document.getElementById("search-product-btn");

const barcodeInput =
    document.getElementById("barcode-input");

const barcodeBtn =
    document.getElementById("lookup-barcode-btn");

const productsGrid =
    document.getElementById("products-grid");

const productsCount =
    document.getElementById("products-count");

const categoryContainer =
    document.getElementById("product-categories");

const nutriScoreFilters =
    document.querySelectorAll(".nutri-score-filter");


let currentProducts = [];
let currentNutriScore = "";


// ==========================================
// GET CATEGORIES
// ==========================================

async function loadProductCategories() {
    try {
        const response = await fetch(`${PRODUCTS_API}/categories`);

        if (!response.ok) {
            throw new Error("Failed to load categories");
        }

        const data = await response.json();

        console.log("Categories:", data);

        // API response might be array or object
        const categories = Array.isArray(data)
            ? data
            : data.categories || data.data || [];

        if (!categories.length) return;

        categoryContainer.innerHTML = "";

        categories.forEach(category => {

            const categoryName =
                typeof category === "string"
                    ? category
                    : category.name || category.category || category.slug;

            const categorySlug =
                typeof category === "string"
                    ? category.toLowerCase().replace(/\s+/g, "-")
                    : category.slug || category.name?.toLowerCase().replace(/\s+/g, "-");

            const button = document.createElement("button");

            button.className =
                "product-category-btn px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium whitespace-nowrap hover:bg-emerald-200 transition-all";

            button.dataset.category = categorySlug;

            button.innerHTML = `
                <i class="fa-solid fa-tag mr-1.5"></i>
                ${categoryName}
            `;

            categoryContainer.appendChild(button);
        });

    } catch (error) {
        console.error("Categories Error:", error);
    }
}


// ==========================================
// SEARCH PRODUCTS
// ==========================================

async function searchProducts(query) {

    query = query.trim();

    if (!query) {
        productsGrid.innerHTML = "";
        productsCount.textContent =
            "Enter a product name to search";
        return;
    }

    showLoading();

    try {

        const url =
            `${PRODUCTS_API}/search?q=${encodeURIComponent(query)}&page=1&limit=24`;

        console.log("SEARCH URL:", url);

        const response = await fetch(url);

        console.log("SEARCH STATUS:", response.status);

        const data = await response.json();

        console.log("SEARCH RESPONSE:", data);

        if (!response.ok) {
            throw new Error("Search request failed");
        }

        const products =
            data.results || [];

        console.log(
            "SEARCH PRODUCTS:",
            products
        );

        currentProducts = products;

        renderProducts(products);

    } catch (error) {

        console.error(
            "SEARCH ERROR:",
            error
        );

        showError(
            "Unable to search products."
        );
    }
}


// ==========================================
// CATEGORY FILTER
// ==========================================

async function loadProductsByCategory(category) {

    showLoading();

    try {

        const response = await fetch(
            `${PRODUCTS_API}/category/${encodeURIComponent(category)}`
        );

        if (!response.ok) {
            throw new Error("Category request failed");
        }

        const data = await response.json();

        console.log("Category response:", data);

        const products =
            data.products ||
            data.data ||
            data.results ||
            (Array.isArray(data) ? data : []);

        currentProducts = products;

        renderProducts(products);

    } catch (error) {

        console.error("Category Error:", error);

        showError("Unable to load this category.");

    }
}


// ==========================================
// BARCODE LOOKUP
// ==========================================

async function lookupBarcode(barcode) {

    if (!barcode.trim()) {
        alert("Please enter a barcode.");
        return;
    }

    showLoading();

    try {

        const response = await fetch(
            `${PRODUCTS_API}/barcode/${encodeURIComponent(barcode)}`
        );

        console.log("Barcode status:", response.status);

        const data = await response.json();

        console.log("Barcode response:", data);

        if (!response.ok || data.message !== "success") {
            throw new Error("Product not found");
        }

        // IMPORTANT
        const product = data.result;

        if (!product) {
            throw new Error("Product not found");
        }

        currentProducts = [product];

        renderProducts([product]);

    } catch (error) {

        console.error("Barcode Error:", error);

        productsGrid.innerHTML = `
            <div class="col-span-full text-center py-12">

                <i class="fa-solid fa-barcode text-5xl text-gray-300 mb-4"></i>

                <p class="text-gray-500 text-lg">
                    Product not found for this barcode.
                </p>

            </div>
        `;

        productsCount.textContent = "0 products";
    }
}


// ==========================================
// RENDER PRODUCTS
// ==========================================

function renderProducts(products) {

    let filteredProducts = products;

    if (currentNutriScore) {

        filteredProducts = products.filter(product => {

            const grade = (
                product.nutritionGrade || ""
            ).toLowerCase();

            return grade === currentNutriScore;
        });
    }


    if (!filteredProducts.length) {

        productsGrid.innerHTML = `
            <div class="col-span-full text-center py-12">

                <i class="fa-solid fa-box-open text-5xl text-gray-300 mb-4"></i>

                <p class="text-gray-500 text-lg">
                    No products found.
                </p>

            </div>
        `;

        productsCount.textContent = "0 products";

        return;
    }


    productsCount.textContent =
        `${filteredProducts.length} product${filteredProducts.length !== 1 ? "s" : ""} found`;


    productsGrid.innerHTML = filteredProducts
        .map(product => createProductCard(product))
        .join("");
}


// ==========================================
// CREATE PRODUCT CARD
// ==========================================

function createProductCard(product) {

    const image =
        product.image ||
        "https://via.placeholder.com/400x300?text=No+Image";

    const productName =
        product.name ||
        "Unknown Product";

    const brand =
        product.brand ||
        "Unknown Brand";

    const barcode =
        product.barcode ||
        "";

    const grade =
        product.nutritionGrade ||
        "unknown";

    const nova =
        product.novaGroup ||
        "-";

    const nutrients =
        product.nutrients || {};

    const calories =
        nutrients.calories ?? 0;

    const protein =
        nutrients.protein ?? 0;

    const carbs =
        nutrients.carbs ?? 0;

    const fat =
        nutrients.fat ?? 0;

    const sugar =
        nutrients.sugar ?? 0;


    return `
        <div
        class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
        data-barcode="${barcode}"
    >

            <!-- Image -->
            <div
                class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
            >

                <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${image}"
                    alt="${productName}"
                    loading="lazy"
                >

                <!-- Nutri Score -->
                <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                >
                    Nutri-Score ${grade}
                </div>

                <!-- NOVA -->
                <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA ${nova}"
                >
                    ${nova}
                </div>

            </div>


            <!-- Product Info -->
            <div class="p-4">

                <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                >
                    ${brand}
                </p>

                <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                >
                    ${productName}
                </h3>


                <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                >

                    <span>
                        <i class="fa-solid fa-barcode mr-1"></i>
                        ${barcode}
                    </span>

                    <span>
                        <i class="fa-solid fa-fire mr-1"></i>
                        ${calories} kcal
                    </span>

                </div>


                <!-- Nutrition -->

                <div class="grid grid-cols-4 gap-1 text-center">

                    <div class="bg-emerald-50 rounded p-1.5">

                        <p class="text-xs font-bold text-emerald-700">
                            ${protein}g
                        </p>

                        <p class="text-[10px] text-gray-500">
                            Protein
                        </p>

                    </div>


                    <div class="bg-blue-50 rounded p-1.5">

                        <p class="text-xs font-bold text-blue-700">
                            ${carbs}g
                        </p>

                        <p class="text-[10px] text-gray-500">
                            Carbs
                        </p>

                    </div>


                    <div class="bg-purple-50 rounded p-1.5">

                        <p class="text-xs font-bold text-purple-700">
                            ${fat}g
                        </p>

                        <p class="text-[10px] text-gray-500">
                            Fat
                        </p>

                    </div>


                    <div class="bg-orange-50 rounded p-1.5">

                        <p class="text-xs font-bold text-orange-700">
                            ${sugar}g
                        </p>

                        <p class="text-[10px] text-gray-500">
                            Sugar
                        </p>

                    </div>

                </div>

            </div>

        </div>
    `;
}


// ==========================================
// LOADING
// ==========================================

function showLoading() {

    productsGrid.innerHTML = `

        <div class="col-span-full flex justify-center items-center py-16">

            <div class="text-center">

                <i class="fa-solid fa-spinner fa-spin text-4xl text-emerald-600 mb-4"></i>

                <p class="text-gray-500">
                    Loading products...
                </p>

            </div>

        </div>

    `;

    productsCount.textContent = "Loading...";
}


// ==========================================
// ERROR
// ==========================================

function showError(message) {

    productsGrid.innerHTML = `

        <div class="col-span-full text-center py-12">

            <i class="fa-solid fa-circle-exclamation text-5xl text-red-300 mb-4"></i>

            <p class="text-red-500">
                ${message}
            </p>

        </div>

    `;

    productsCount.textContent = "Error";
}


// ==========================================
// SEARCH BUTTON
// ==========================================


productSearchBtn.addEventListener(
    "click",
    () => {

        const query =
            productSearchInput.value.trim();

        console.log(
            "PRODUCT SEARCH:",
            query
        );

        searchProducts(query);
    }
);

productSearchInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            const query =
                productSearchInput.value.trim();

            searchProducts(query);
        }
    }
);


// ==========================================
// BARCODE BUTTON
// ==========================================

barcodeBtn.addEventListener("click", () => {

    const barcode = barcodeInput.value.trim();

    lookupBarcode(barcode);

});


// ==========================================
// BARCODE WITH ENTER
// ==========================================

barcodeInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        const barcode = barcodeInput.value.trim();

        lookupBarcode(barcode);

    }

});


// ==========================================
// CATEGORY BUTTONS
// ==========================================

categoryContainer.addEventListener("click", event => {

    const button = event.target.closest(".product-category-btn");

    if (!button) return;

    const category =
        button.dataset.category ||
        button.textContent.trim().toLowerCase();

    loadProductsByCategory(category);

});


// ==========================================
// NUTRI-SCORE FILTER
// ==========================================

nutriScoreFilters.forEach(button => {

    button.addEventListener("click", () => {

        currentNutriScore =
            button.dataset.grade.toLowerCase();

        // Reset button styles
        nutriScoreFilters.forEach(btn => {

            btn.classList.remove(
                "bg-emerald-600",
                "text-white"
            );

        });


        // Active button
        button.classList.add(
            "bg-emerald-600",
            "text-white"
        );


        // Filter current products
        renderProducts(currentProducts);

    });

});


productSearchBtn.addEventListener("click", () => {

    const query =
        productSearchInput.value.trim();

    console.log("PRODUCT SEARCH:", query);

    searchProducts(query);
});



// ==========================================
// PRODUCT DETAILS MODAL
// ==========================================

let selectedProduct = null;


// ==========================================
// CREATE PRODUCT DETAILS MODAL
// ==========================================

function createProductDetailsModal() {

    if (document.getElementById("product-details-modal")) {
        return;
    }

    const modal = document.createElement("div");

    modal.id = "product-details-modal";

    modal.className =
        "fixed inset-0 z-[9998] hidden items-center justify-center p-4";

    modal.innerHTML = `

        <!-- BACKDROP -->

        <div
            id="product-details-backdrop"
            class="
                absolute
                inset-0
                bg-black/50
                backdrop-blur-sm
            "
        ></div>


        <!-- MODAL -->

        <div
            class="
                relative
                w-full
                max-w-2xl
                max-h-[90vh]
                overflow-y-auto
                bg-white
                rounded-2xl
                shadow-2xl
                z-10
            "
        >

            <!-- CLOSE -->

            <button
                id="close-product-details"
                type="button"
                class="
                    absolute
                    top-6
                    right-6
                    z-20
                    text-gray-400
                    hover:text-gray-700
                    transition
                "
            >
                <i class="fa-solid fa-xmark text-2xl"></i>
            </button>


            <!-- HEADER -->

            <div
                class="
                    p-6
                    pb-5
                    flex
                    gap-6
                    items-start
                "
            >

                <!-- IMAGE -->

                <div
                    class="
                        w-32
                        h-32
                        flex-shrink-0
                        bg-gray-100
                        rounded-xl
                        flex
                        items-center
                        justify-center
                        overflow-hidden
                    "
                >

                    <img
                        id="product-modal-image"
                        src=""
                        alt=""
                        class="
                            w-full
                            h-full
                            object-contain
                        "
                    >

                </div>


                <!-- INFO -->

                <div class="pt-1 pr-8">

                    <p
                        id="product-modal-brand"
                        class="
                            text-sm
                            font-semibold
                            text-emerald-600
                            mb-1
                        "
                    ></p>


                    <h2
                        id="product-modal-name"
                        class="
                            text-2xl
                            font-bold
                            text-gray-900
                            mb-4
                        "
                    ></h2>


                    <!-- SCORES -->

                    <div class="flex gap-3 flex-wrap">

                        <!-- NUTRI SCORE -->

                        <div
                            class="
                                flex
                                items-center
                                gap-2
                                bg-red-50
                                rounded-lg
                                px-3
                                py-2
                            "
                        >

                            <div
                                id="product-modal-score"
                                class="
                                    w-8
                                    h-8
                                    rounded-md
                                    bg-red-600
                                    text-white
                                    font-bold
                                    flex
                                    items-center
                                    justify-center
                                    text-lg
                                "
                            >
                                E
                            </div>

                            <div>

                                <p
                                    class="
                                        text-xs
                                        font-bold
                                        text-red-600
                                    "
                                >
                                    Nutri-Score
                                </p>

                                <p
                                    id="product-modal-score-text"
                                    class="
                                        text-[11px]
                                        text-gray-500
                                    "
                                >
                                    Bad
                                </p>

                            </div>

                        </div>


                        <!-- NOVA -->

                        <div
                            class="
                                flex
                                items-center
                                gap-2
                                bg-red-50
                                rounded-lg
                                px-3
                                py-2
                            "
                        >

                            <div
                                id="product-modal-nova"
                                class="
                                    w-8
                                    h-8
                                    rounded-full
                                    bg-red-600
                                    text-white
                                    font-bold
                                    flex
                                    items-center
                                    justify-center
                                "
                            >
                                4
                            </div>

                            <div>

                                <p
                                    class="
                                        text-xs
                                        font-bold
                                        text-red-600
                                    "
                                >
                                    NOVA
                                </p>

                                <p
                                    id="product-modal-nova-text"
                                    class="
                                        text-[11px]
                                        text-gray-500
                                    "
                                >
                                    Ultra-processed
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>


            <!-- NUTRITION FACTS -->

            <div
                class="
                    mx-6
                    mb-6
                    rounded-xl
                    border
                    border-emerald-200
                    bg-emerald-50/60
                    p-5
                "
            >

                <!-- TITLE -->

                <div
                    class="
                        flex
                        items-center
                        gap-2
                        mb-4
                    "
                >

                    <i
                        class="
                            fa-solid
                            fa-chart-pie
                            text-emerald-600
                        "
                    ></i>

                    <h3
                        class="
                            font-bold
                            text-gray-900
                        "
                    >
                        Nutrition Facts
                    </h3>

                    <span
                        class="
                            text-sm
                            text-gray-500
                        "
                    >
                        (per 100g)
                    </span>

                </div>


                <!-- CALORIES -->

                <div
                    class="
                        text-center
                        pb-5
                        border-b
                        border-emerald-200
                    "
                >

                    <p
                        id="product-modal-calories"
                        class="
                            text-4xl
                            font-bold
                            text-gray-900
                        "
                    >
                        0
                    </p>

                    <p
                        class="
                            text-sm
                            text-gray-500
                        "
                    >
                        Calories
                    </p>

                </div>


                <!-- MACROS -->

                <div
                    class="
                        grid
                        grid-cols-4
                        gap-4
                        py-5
                        border-b
                        border-emerald-200
                    "
                >

                    <!-- PROTEIN -->

                    <div class="text-center">

                        <div
                            class="
                                h-2
                                bg-gray-200
                                rounded-full
                                overflow-hidden
                                mb-3
                            "
                        >

                            <div
                                id="product-protein-bar"
                                class="
                                    h-full
                                    bg-emerald-500
                                    rounded-full
                                "
                                style="width: 20%"
                            ></div>

                        </div>

                        <p
                            id="product-modal-protein"
                            class="
                                font-bold
                                text-emerald-600
                                text-lg
                            "
                        >
                            0g
                        </p>

                        <p
                            class="
                                text-xs
                                text-gray-500
                            "
                        >
                            Protein
                        </p>

                    </div>


                    <!-- CARBS -->

                    <div class="text-center">

                        <div
                            class="
                                h-2
                                bg-gray-200
                                rounded-full
                                overflow-hidden
                                mb-3
                            "
                        >

                            <div
                                id="product-carbs-bar"
                                class="
                                    h-full
                                    bg-blue-500
                                    rounded-full
                                "
                                style="width: 20%"
                            ></div>

                        </div>

                        <p
                            id="product-modal-carbs"
                            class="
                                font-bold
                                text-blue-600
                                text-lg
                            "
                        >
                            0g
                        </p>

                        <p
                            class="
                                text-xs
                                text-gray-500
                            "
                        >
                            Carbs
                        </p>

                    </div>


                    <!-- FAT -->

                    <div class="text-center">

                        <div
                            class="
                                h-2
                                bg-gray-200
                                rounded-full
                                overflow-hidden
                                mb-3
                            "
                        >

                            <div
                                id="product-fat-bar"
                                class="
                                    h-full
                                    bg-purple-500
                                    rounded-full
                                "
                                style="width: 20%"
                            ></div>

                        </div>

                        <p
                            id="product-modal-fat"
                            class="
                                font-bold
                                text-purple-600
                                text-lg
                            "
                        >
                            0g
                        </p>

                        <p
                            class="
                                text-xs
                                text-gray-500
                            "
                        >
                            Fat
                        </p>

                    </div>


                    <!-- SUGAR -->

                    <div class="text-center">

                        <div
                            class="
                                h-2
                                bg-gray-200
                                rounded-full
                                overflow-hidden
                                mb-3
                            "
                        >

                            <div
                                id="product-sugar-bar"
                                class="
                                    h-full
                                    bg-orange-500
                                    rounded-full
                                "
                                style="width: 20%"
                            ></div>

                        </div>

                        <p
                            id="product-modal-sugar"
                            class="
                                font-bold
                                text-orange-600
                                text-lg
                            "
                        >
                            0g
                        </p>

                        <p
                            class="
                                text-xs
                                text-gray-500
                            "
                        >
                            Sugar
                        </p>

                    </div>

                </div>


                <!-- SECONDARY NUTRITION -->

                <div
                    class="
                        grid
                        grid-cols-3
                        gap-4
                        pt-4
                        text-center
                    "
                >

                    <div>

                        <p
                            id="product-modal-saturated"
                            class="
                                font-semibold
                                text-gray-800
                            "
                        >
                            0.0g
                        </p>

                        <p
                            class="
                                text-xs
                                text-gray-500
                            "
                        >
                            Saturated Fat
                        </p>

                    </div>


                    <div>

                        <p
                            id="product-modal-fiber"
                            class="
                                font-semibold
                                text-gray-800
                            "
                        >
                            0.0g
                        </p>

                        <p
                            class="
                                text-xs
                                text-gray-500
                            "
                        >
                            Fiber
                        </p>

                    </div>


                    <div>

                        <p
                            id="product-modal-salt"
                            class="
                                font-semibold
                                text-gray-800
                            "
                        >
                            0.00g
                        </p>

                        <p
                            class="
                                text-xs
                                text-gray-500
                            "
                        >
                            Salt
                        </p>

                    </div>

                </div>

            </div>


            <!-- FOOTER -->

            <div
                class="
                    px-6
                    pb-6
                    grid
                    grid-cols-2
                    gap-3
                "
            >

                <button
                    id="product-log-food-btn"
                    type="button"
                    class="
                        py-3.5
                        bg-emerald-600
                        hover:bg-emerald-700
                        text-white
                        rounded-xl
                        font-semibold
                        transition
                        flex
                        items-center
                        justify-center
                        gap-2
                    "
                >
                    <i class="fa-solid fa-plus"></i>
                    Log This Food
                </button>


                <button
                    id="product-close-btn"
                    type="button"
                    class="
                        py-3.5
                        bg-gray-100
                        hover:bg-gray-200
                        text-gray-800
                        rounded-xl
                        font-semibold
                        transition
                    "
                >
                    Close
                </button>

            </div>

        </div>
    `;

    document.body.appendChild(modal);


    // CLOSE

    document
        .getElementById("close-product-details")
        .addEventListener("click", closeProductDetailsModal);

    document
        .getElementById("product-close-btn")
        .addEventListener("click", closeProductDetailsModal);

    document
        .getElementById("product-details-backdrop")
        .addEventListener("click", closeProductDetailsModal);


    // LOG FOOD

  document
    .getElementById("product-log-food-btn")
    .addEventListener("click", () => {

        if (!selectedProduct) {
            console.error("No product selected");
            return;
        }

        const product = selectedProduct;

        console.log("Logging product directly:", product);

        // ==========================================
        // GET CURRENT FOOD LOG
        // ==========================================

        let foodLog = [];

        try {
            const savedLog =
                localStorage.getItem("foodLog");

            if (savedLog) {
                const parsed =
                    JSON.parse(savedLog);

                if (Array.isArray(parsed)) {
                    foodLog = parsed;
                }
            }

        } catch (error) {
            console.error(
                "Error reading food log:",
                error
            );
        }


        // ==========================================
        // PRODUCT NUTRITION
        // ==========================================

        const nutrients =
            product.nutrients ||
            product.nutrition ||
            product.nutritionFacts ||
            {};

        const calories =
            Number(nutrients.calories) || 0;

        const protein =
            Number(nutrients.protein) || 0;

        const carbs =
            Number(nutrients.carbs) || 0;

        const fat =
            Number(nutrients.fat) || 0;


        // ==========================================
        // CREATE FOOD LOG ITEM
        // ==========================================

        const loggedProduct = {

            id: Date.now(),

            name:
                product.name ||
                "Unknown Product",

            image:
                product.image ||
                product.thumbnail ||
                "",

            brand:
                product.brand ||
                "",

            barcode:
                product.barcode ||
                "",

            servings: 1,

            calories:
                Math.round(calories),

            protein:
                Number(protein.toFixed(1)),

            carbs:
                Number(carbs.toFixed(1)),

            fat:
                Number(fat.toFixed(1)),

            caloriesPerServing:
                calories,

            proteinPerServing:
                protein,

            carbsPerServing:
                carbs,

            fatPerServing:
                fat,

            category:
                product.category ||
                "Product",

            date:
                new Date().toISOString(),

            time:
                new Date().toLocaleTimeString(
                    [],
                    {
                        hour: "2-digit",
                        minute: "2-digit"
                    }
                )
        };


        // ==========================================
        // SAVE
        // ==========================================

        foodLog.push(loggedProduct);

        localStorage.setItem(
            "foodLog",
            JSON.stringify(foodLog)
        );


        console.log(
            "Product added to Food Log:",
            loggedProduct
        );


        // ==========================================
        // CLOSE PRODUCT MODAL
        // ==========================================

        closeProductDetailsModal();


        // ==========================================
        // REFRESH FOOD LOG
        // ==========================================

        if (
            typeof renderFoodLog ===
            "function"
        ) {
            renderFoodLog();
        }

        if (
            typeof updateFoodLogCount ===
            "function"
        ) {
            updateFoodLogCount();
        }


        // ==========================================
        // GO DIRECTLY TO FOOD LOG
        // ==========================================

        window.location.hash =
            "foodlog";

        showPage("foodlog");

    });
}


// ==========================================
// OPEN PRODUCT DETAILS
// ==========================================

function openProductDetailsModal(product) {

    if (!product) return;

    selectedProduct = product;

    const modal =
        document.getElementById(
            "product-details-modal"
        );

    const nutrients =
        product.nutrients || {};

    const image =
        product.image || "";

    const name =
        product.name || "Unknown Product";

    const brand =
        product.brand || "Unknown Brand";

    const grade =
        String(
            product.nutritionGrade || "-"
        ).toUpperCase();

    const nova =
        product.novaGroup || "-";


    const calories =
        Number(nutrients.calories) || 0;

    const protein =
        Number(nutrients.protein) || 0;

    const carbs =
        Number(nutrients.carbs) || 0;

    const fat =
        Number(nutrients.fat) || 0;

    const sugar =
        Number(nutrients.sugar) || 0;

    const saturated =
        Number(
            nutrients.saturatedFat ??
            nutrients.saturated_fat ??
            0
        );

    const fiber =
        Number(
            nutrients.fiber ?? 0
        );

    const salt =
        Number(
            nutrients.salt ?? 0
        );


    // IMAGE

    document.getElementById(
        "product-modal-image"
    ).src = image;

    document.getElementById(
        "product-modal-image"
    ).alt = name;


    // BASIC INFO

    document.getElementById(
        "product-modal-brand"
    ).textContent = brand;

    document.getElementById(
        "product-modal-name"
    ).textContent = name;


    // NUTRI SCORE

    document.getElementById(
        "product-modal-score"
    ).textContent = grade;


    document.getElementById(
        "product-modal-score-text"
    ).textContent =
        getNutriScoreText(grade);


    // NOVA

    document.getElementById(
        "product-modal-nova"
    ).textContent = nova;

    document.getElementById(
        "product-modal-nova-text"
    ).textContent =
        getNovaText(nova);


    // NUTRITION

    document.getElementById(
        "product-modal-calories"
    ).textContent =
        Math.round(calories);

    document.getElementById(
        "product-modal-protein"
    ).textContent =
        `${protein.toFixed(1)}g`;

    document.getElementById(
        "product-modal-carbs"
    ).textContent =
        `${carbs.toFixed(1)}g`;

    document.getElementById(
        "product-modal-fat"
    ).textContent =
        `${fat.toFixed(1)}g`;

    document.getElementById(
        "product-modal-sugar"
    ).textContent =
        `${sugar.toFixed(1)}g`;


    document.getElementById(
        "product-modal-saturated"
    ).textContent =
        `${saturated.toFixed(1)}g`;

    document.getElementById(
        "product-modal-fiber"
    ).textContent =
        `${fiber.toFixed(1)}g`;

    document.getElementById(
        "product-modal-salt"
    ).textContent =
        `${salt.toFixed(2)}g`;


    // BARS

    setNutritionBar(
        "product-protein-bar",
        protein,
        30
    );

    setNutritionBar(
        "product-carbs-bar",
        carbs,
        100
    );

    setNutritionBar(
        "product-fat-bar",
        fat,
        70
    );

    setNutritionBar(
        "product-sugar-bar",
        sugar,
        70
    );


    // OPEN

    modal.classList.remove("hidden");
    modal.classList.add("flex");

    document.body.classList.add(
        "overflow-hidden"
    );
}


// ==========================================
// CLOSE
// ==========================================

function closeProductDetailsModal() {

    const modal =
        document.getElementById(
            "product-details-modal"
        );

    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");

    document.body.classList.remove(
        "overflow-hidden"
    );

    selectedProduct = null;
}


// ==========================================
// NUTRI SCORE TEXT
// ==========================================

function getNutriScoreText(grade) {

    const scores = {
        A: "Excellent",
        B: "Good",
        C: "Moderate",
        D: "Poor",
        E: "Bad"
    };

    return scores[grade] || "Unknown";
}


// ==========================================
// NOVA TEXT
// ==========================================

function getNovaText(nova) {

    const novaTexts = {
        1: "Unprocessed",
        2: "Processed Ingredients",
        3: "Processed",
        4: "Ultra-processed"
    };

    return novaTexts[nova] || "Unknown";
}


// ==========================================
// NUTRITION BAR
// ==========================================

function setNutritionBar(
    elementId,
    value,
    max
) {

    const element =
        document.getElementById(elementId);

    if (!element) return;

    const percentage =
        Math.min(
            (Number(value) / max) * 100,
            100
        );

    element.style.width =
        `${Math.max(percentage, 5)}%`;
}


// ==========================================
// PRODUCT CARD CLICK
// ==========================================

productsGrid.addEventListener(
    "click",
    async function (event) {

        const card =
            event.target.closest(
                ".product-card"
            );

        if (!card) return;

        const barcode =
            card.dataset.barcode;

        if (!barcode) return;


        try {

            // Get the complete product
            // using the barcode API

            const response = await fetch(
                `${PRODUCTS_API}/barcode/${encodeURIComponent(barcode)}`
            );

            const data =
                await response.json();


            if (
                response.ok &&
                data.message === "success" &&
                data.result
            ) {

                openProductDetailsModal(
                    data.result
                );

                return;
            }


            // Fallback:
            // use product already in currentProducts

            const product =
                currentProducts.find(
                    item =>
                        String(item.barcode) ===
                        String(barcode)
                );

            if (product) {
                openProductDetailsModal(
                    product
                );
            }

        } catch (error) {

            console.error(
                "Product details error:",
                error
            );

        }

    }
);
// ==========================================
// OPEN PRODUCT LOG MODAL
// ==========================================

function openProductLogModal(product) {

    if (!product) {
        console.error("No product passed to log modal");
        return;
    }

    console.log(
        "Opening Log Meal for:",
        product
    );

    // VERY IMPORTANT
    selectedMeal = product;

    currentServingCount = 1;

    const modal =
        document.getElementById("log-meal-modal");

    const image =
        document.getElementById("modal-meal-image");

    const name =
        document.getElementById("modal-meal-title");

    const servings =
        document.getElementById("servings-number");


    const productImage =
        product.image ||
        product.thumbnail ||
        "";

    const productName =
        product.name ||
        "Unknown Product";


    if (image) {
        image.src = productImage;
        image.alt = productName;
    }


    if (name) {
        name.textContent = productName;
    }


    if (servings) {
        servings.textContent = "1";
    }


    updateLogModalNutrition();


    if (modal) {

        modal.classList.remove("hidden");
        modal.classList.add("flex");

    }

    document.body.classList.add(
        "overflow-hidden"
    );
}

// ==========================================
// DAILY FOOD LOG DATE
// ==========================================

// ==========================================
// DAILY FOOD LOG DATE
// ==========================================

function updateDailyFoodLogDate() {

    const dateElement =
        document.getElementById(
            "daily-food-log-date"
        );

    if (!dateElement) return;


    const today = new Date();

    const formattedDate =
        today.toLocaleDateString("en-US", {
            weekday: "long",
            month: "short",
            day: "numeric"
        });


    dateElement.textContent =
        formattedDate;
}





function renderProductCategories(categories) {

    const container =
        document.getElementById("product-categories");

    if (!container) return;

    // ==========================================
    // CATEGORY DESIGN
    // ==========================================

    const categoryStyles = {

        "breakfast-cereals": {
            color: "bg-orange-500 hover:bg-orange-600",
            icon: "fa-wheat-awn"
        },

        "breakfast_cereals": {
            color: "bg-orange-500 hover:bg-orange-600",
            icon: "fa-wheat-awn"
        },

        beverages: {
            color: "bg-sky-500 hover:bg-sky-600",
            icon: "fa-bottle-water"
        },

        snacks: {
            color: "bg-pink-500 hover:bg-pink-600",
            icon: "fa-cookie-bite"
        },

        "dairy-products": {
            color: "bg-blue-500 hover:bg-blue-600",
            icon: "fa-cheese"
        },

        "dairy_products": {
            color: "bg-blue-500 hover:bg-blue-600",
            icon: "fa-cheese"
        },

        fruits: {
            color: "bg-rose-500 hover:bg-rose-600",
            icon: "fa-apple-whole"
        },

        vegetables: {
            color: "bg-emerald-500 hover:bg-emerald-600",
            icon: "fa-carrot"
        }
    };


    // ==========================================
    // NORMALIZE CATEGORY NAME
    // ==========================================

    function normalizeCategory(value) {

        return String(value || "")
            .trim()
            .toLowerCase()
            .replace(/&/g, "and")
            .replace(/[_\s]+/g, "-")
            .replace(/[^a-z0-9-]/g, "");
    }


    // ==========================================
    // RENDER
    // ==========================================

    container.innerHTML = categories
        .map(category => {

            // API might return object OR string
            const categoryName =
                typeof category === "string"
                    ? category
                    : category.name ||
                      category.title ||
                      category.category ||
                      category.slug ||
                      "Other";


            const apiSlug =
                typeof category === "object"
                    ? category.slug
                    : null;


            const key =
                normalizeCategory(
                    apiSlug || categoryName
                );


            const style =
                categoryStyles[key] || {
                    color:
                        "bg-orange-600 hover:bg-orange-700",
                    icon: "fa-box-open"
                };


            return `
                <button
                    type="button"
                    class="
                        category-btn
                        flex
                        items-center
                        gap-2
                        px-5
                        py-3
                        rounded-xl
                        ${style.color}
                        text-white
                        font-semibold
                        whitespace-nowrap
                        transition-all
                        duration-200
                        shadow-sm
                        hover:shadow-md
                    "
                    data-category="${key}"
                    data-api-category="${apiSlug || categoryName}"
                >

                    <i
                        class="fa-solid ${style.icon}"
                    ></i>

                    <span>
                        ${categoryName}
                    </span>

                </button>
            `;

        })
        .join("");
}

document
    .getElementById("product-categories")
    ?.addEventListener("click", async function (e) {

        const button =
            e.target.closest(".category-btn");

        if (!button) return;


        const category =
            button.dataset.apiCategory ||
            button.dataset.category;


        console.log(
            "CATEGORY CLICKED:",
            category
        );


        // ==========================================
        // LOAD PRODUCTS BY CATEGORY
        // ==========================================

        try {

            const response = await fetch(
                `https://nutriplan-api.vercel.app/api/products/category/${encodeURIComponent(category)}`
            );


            if (!response.ok) {
                throw new Error(
                    `Category API Error: ${response.status}`
                );
            }


            const data =
                await response.json();


            console.log(
                "Category response:",
                data
            );


            // ==========================================
            // GET PRODUCTS
            // ==========================================

            const products =
                data.products ||
                data.data ||
                data.results ||
                [];


            // ==========================================
            // RENDER PRODUCTS
            // ==========================================

            renderProducts(products);


        } catch (error) {

            console.error(
                "Category Error:",
                error
            );

        }

    });


 // ==========================================
// SHOW MEAL LOGGED SUCCESS MODAL
// ==========================================


function showMealLoggedModal(meal, servings = 1) {

    const modal =
        document.getElementById("meal-logged-modal");

    const message =
        document.getElementById("meal-logged-message");

    const caloriesElement =
        document.getElementById("meal-logged-calories");

    if (!modal) return;


    const mealName =
        meal.name ||
        meal.title ||
        "Meal";


    const calories =
        getNutritionValue(
            meal,
            "calories"
        );


    const totalCalories =
        Math.round(
            calories * servings
        );


    message.textContent =
        `${mealName} (${servings} serving) has been added to your daily log.`;

    caloriesElement.textContent =
        `+${totalCalories} calories`;


    // Show modal
    modal.classList.remove("hidden");
    modal.classList.add("flex");


    // ==========================================
    // AUTO CLOSE AFTER 1 SECOND
    // ==========================================

    setTimeout(() => {

        modal.classList.add("hidden");
        modal.classList.remove("flex");

    }, 1000);
}

function closeMealLoggedModal() {

    const modal =
        document.getElementById(
            "meal-logged-modal"
        );

    if (!modal) return;

    modal.classList.add("hidden");
    modal.classList.remove("flex");
}


// ==========================================
// UPDATE DATE AT MIDNIGHT
// ==========================================

function scheduleDailyDateUpdate() {

    const now = new Date();

    const tomorrow = new Date(now);

    tomorrow.setDate(
        tomorrow.getDate() + 1
    );

    tomorrow.setHours(
        0,
        0,
        1,
        0
    );


    const millisecondsUntilTomorrow =
        tomorrow.getTime() -
        now.getTime();


    setTimeout(() => {

        updateDailyFoodLogDate();

        scheduleDailyDateUpdate();

    }, millisecondsUntilTomorrow);
}


// Initial update
updateDailyFoodLogDate();

// Keep it updated every new day
scheduleDailyDateUpdate();

updateDailyFoodLogDate();


// ==========================================
// INITIALIZE
// ==========================================

loadProductCategories();

// ==========================================
// INITIAL FOOD LOG
// ==========================================

renderFoodLog();

updateFoodLogCount();
createProductDetailsModal();




document.addEventListener("DOMContentLoaded", function () {

    const sidebar = document.getElementById("sidebar");
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");
    const sidebarCloseBtn = document.getElementById("sidebar-close-btn");
    const sidebarOverlay = document.getElementById("sidebar-overlay");

    console.log("SIDEBAR:", sidebar);
    console.log("MOBILE BUTTON:", mobileMenuBtn);


    // ==========================================
    // OPEN SIDEBAR
    // ==========================================

   mobileMenuBtn.addEventListener("click", function (e) {

    e.preventDefault();
    e.stopPropagation();

    console.log("MOBILE MENU CLICKED");

    sidebar.style.transform = "translateX(0)";
    sidebar.style.visibility = "visible";

    sidebarOverlay.classList.remove("hidden");
});

    // ==========================================
    // CLOSE SIDEBAR
    // ==========================================

   sidebarCloseBtn.addEventListener("click", function () {

    sidebar.style.transform = "translateX(-100%)";

    sidebarOverlay.classList.add("hidden");
});


    // ==========================================
    // CLOSE ON OVERLAY
    // ==========================================

   sidebarOverlay.addEventListener("click", function () {

    sidebar.style.transform = "translateX(-100%)";

    sidebarOverlay.classList.add("hidden");
});

});