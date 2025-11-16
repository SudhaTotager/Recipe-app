const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const results = document.getElementById('results');

// Local Indian recipes database
const indianRecipes = {
    'idli': {
        strMeal: 'Idli',
        strMealThumb: 'https://www.vegrecipesofindia.com/wp-content/uploads/2021/06/idli-recipe-1.jpg',
        strCategory: 'Breakfast',
        strArea: 'Indian',
        strInstructions: 'Soak rice and urad dal separately for 4-6 hours. Grind them separately to a smooth batter. Mix both batters, add salt and ferment overnight. Pour batter into idli molds and steam for 10-12 minutes. Serve hot with sambar and chutney.'
    },
    'dosa': {
        strMeal: 'Dosa',
        strMealThumb: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/dosa-recipe.jpg',
        strCategory: 'Breakfast',
        strArea: 'Indian',
        strInstructions: 'Soak rice and urad dal for 4-6 hours. Grind to smooth batter and ferment overnight. Heat a non-stick pan, pour a ladleful of batter and spread in circular motion. Drizzle oil around edges. Cook until golden and crispy. Fold and serve with chutney and sambar.'
    },
    'egg rice': {
        strMeal: 'Egg Fried Rice',
        strMealThumb: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/05/egg-fried-rice-recipe.jpg',
        strCategory: 'Main Course',
        strArea: 'Indian',
        strInstructions: 'Cook rice and let it cool. Heat oil in a wok, scramble eggs and set aside. Add chopped onions, garlic, ginger and sauté. Add vegetables, cooked rice, soy sauce, and scrambled eggs. Toss well on high heat. Garnish with spring onions and serve hot.'
    },
    'fish fry': {
        strMeal: 'Fish Fry',
        strMealThumb: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/fish-fry-recipe.jpg',
        strCategory: 'Main Course',
        strArea: 'Indian',
        strInstructions: 'Marinate fish pieces with turmeric, red chili powder, ginger-garlic paste, lemon juice and salt for 30 minutes. Coat with rice flour or semolina. Heat oil in a pan and shallow fry the fish pieces until golden brown and crispy on both sides. Serve hot with lemon wedges.'
    }
};

searchBtn.addEventListener('click', searchRecipe);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchRecipe();
    }
});

async function searchRecipe() {
    const dishName = searchInput.value.trim().toLowerCase();
    
    if (!dishName) {
        results.innerHTML = '<p class="no-results">Please enter a dish name</p>';
        return;
    }

    results.innerHTML = '<p class="no-results">Searching...</p>';

    // Check local Indian recipes first
    if (indianRecipes[dishName]) {
        displayRecipes([indianRecipes[dishName]]);
        return;
    }

    try {
        const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${dishName}`);
        const data = await response.json();

        if (data.meals) {
            displayRecipes(data.meals);
        } else {
            results.innerHTML = '<p class="no-results">No recipes found. Try another dish!<br><small>Try: Idli, Dosa, Egg Rice, Fish Fry</small></p>';
        }
    } catch (error) {
        results.innerHTML = '<p class="no-results">Error fetching recipes. Please try again.</p>';
        console.error('Error:', error);
    }
}

function displayRecipes(meals) {
    results.innerHTML = '';
    
    meals.forEach(meal => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';
        
        const instructions = meal.strInstructions.length > 200 
            ? meal.strInstructions.substring(0, 200) + '...' 
            : meal.strInstructions;
        
        recipeCard.innerHTML = `
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}" onerror="this.src='https://via.placeholder.com/300x250?text=Recipe+Image'">
            <div class="recipe-info">
                <h2>${meal.strMeal}</h2>
                <span class="category">${meal.strCategory}</span>
                <span class="area">${meal.strArea}</span>
                <div class="instructions">
                    <strong>Instructions:</strong>
                    <p>${instructions}</p>
                </div>
            </div>
        `;
        
        results.appendChild(recipeCard);
    });
}
