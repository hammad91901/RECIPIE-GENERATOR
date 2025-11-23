// Recipe Management Application
class RecipeApp {
    constructor() {
        this.recipes = this.loadRecipes();
        this.currentFilter = 'all';
        this.currentSearch = '';
        this.editingRecipeId = null;
        this.currentRating = 0;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderRecipes();
        this.addSampleRecipes();
    }

    // Load recipes from localStorage
    loadRecipes() {
        const stored = localStorage.getItem('recipes');
        if (stored) {
            return JSON.parse(stored);
        }
        return [];
    }

    // Save recipes to localStorage
    saveRecipes() {
        localStorage.setItem('recipes', JSON.stringify(this.recipes));
    }

    // Add sample recipes if none exist
    addSampleRecipes() {
        if (this.recipes.length === 0) {
            const samples = [
                {
                    id: Date.now(),
                    name: "Classic Margherita Pizza",
                    category: "dinner",
                    cuisine: "Italian",
                    time: 30,
                    image: "",
                    ingredients: "Pizza dough\nTomato sauce\nFresh mozzarella\nBasil leaves\nOlive oil\nSalt",
                    instructions: "1. Preheat oven to 475°F\n2. Roll out pizza dough\n3. Spread tomato sauce\n4. Add mozzarella and basil\n5. Bake for 12-15 minutes\n6. Drizzle with olive oil",
                    likes: 0,
                    saved: false,
                    rating: 0,
                    ratingCount: 0,
                    comments: []
                },
                {
                    id: Date.now() + 1,
                    name: "Blueberry Pancakes",
                    category: "breakfast",
                    cuisine: "American",
                    time: 20,
                    image: "",
                    ingredients: "Flour\nMilk\nEggs\nBlueberries\nBaking powder\nSugar\nButter",
                    instructions: "1. Mix dry ingredients\n2. Add wet ingredients\n3. Fold in blueberries\n4. Cook on griddle\n5. Flip when bubbles form\n6. Serve with syrup",
                    likes: 0,
                    saved: false,
                    rating: 0,
                    ratingCount: 0,
                    comments: []
                },
                {
                    id: Date.now() + 2,
                    name: "Chocolate Lava Cake",
                    category: "dessert",
                    cuisine: "French",
                    time: 25,
                    image: "",
                    ingredients: "Dark chocolate\nButter\nEggs\nSugar\nFlour\nVanilla extract",
                    instructions: "1. Melt chocolate and butter\n2. Beat eggs and sugar\n3. Combine mixtures\n4. Add flour and vanilla\n5. Bake in ramekins\n6. Serve warm with ice cream",
                    likes: 0,
                    saved: false,
                    rating: 0,
                    ratingCount: 0,
                    comments: []
                }
            ];
            this.recipes = samples;
            this.saveRecipes();
            this.renderRecipes();
        }
    }

    // Setup event listeners
    setupEventListeners() {
        // Add recipe button
        document.getElementById('addRecipeBtn').addEventListener('click', () => {
            this.openRecipeModal();
        });

        // Close modal buttons
        document.getElementById('closeModal').addEventListener('click', () => {
            this.closeRecipeModal();
        });

        document.getElementById('closeDetailModal').addEventListener('click', () => {
            this.closeDetailModal();
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.closeRecipeModal();
        });

        // Recipe form submission
        document.getElementById('recipeForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveRecipe();
        });

        // Filter buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.renderRecipes();
            });
        });

        // Search input
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.currentSearch = e.target.value.toLowerCase();
            this.renderRecipes();
        });

        // Close modal on outside click
        document.getElementById('recipeModal').addEventListener('click', (e) => {
            if (e.target.id === 'recipeModal') {
                this.closeRecipeModal();
            }
        });

        document.getElementById('detailModal').addEventListener('click', (e) => {
            if (e.target.id === 'detailModal') {
                this.closeDetailModal();
            }
        });
    }

    // Open recipe modal
    openRecipeModal(recipeId = null) {
        const modal = document.getElementById('recipeModal');
        const form = document.getElementById('recipeForm');
        const title = document.getElementById('modalTitle');
        
        this.editingRecipeId = recipeId;
        
        if (recipeId) {
            const recipe = this.recipes.find(r => r.id === recipeId);
            if (recipe) {
                title.textContent = 'Edit Recipe';
                document.getElementById('recipeName').value = recipe.name;
                document.getElementById('recipeCategory').value = recipe.category;
                document.getElementById('recipeCuisine').value = recipe.cuisine || '';
                document.getElementById('recipeTime').value = recipe.time || '';
                document.getElementById('recipeImage').value = recipe.image || '';
                document.getElementById('recipeIngredients').value = recipe.ingredients;
                document.getElementById('recipeInstructions').value = recipe.instructions;
            }
        } else {
            title.textContent = 'Add New Recipe';
            form.reset();
        }
        
        modal.classList.add('active');
    }

    // Close recipe modal
    closeRecipeModal() {
        const modal = document.getElementById('recipeModal');
        modal.classList.remove('active');
        document.getElementById('recipeForm').reset();
        this.editingRecipeId = null;
    }

    // Save recipe
    saveRecipe() {
        const name = document.getElementById('recipeName').value;
        const category = document.getElementById('recipeCategory').value;
        const cuisine = document.getElementById('recipeCuisine').value;
        const time = parseInt(document.getElementById('recipeTime').value) || 0;
        const image = document.getElementById('recipeImage').value;
        const ingredients = document.getElementById('recipeIngredients').value;
        const instructions = document.getElementById('recipeInstructions').value;

        if (this.editingRecipeId) {
            // Update existing recipe
            const index = this.recipes.findIndex(r => r.id === this.editingRecipeId);
            if (index !== -1) {
                this.recipes[index] = {
                    ...this.recipes[index],
                    name,
                    category,
                    cuisine,
                    time,
                    image,
                    ingredients,
                    instructions
                };
            }
        } else {
            // Add new recipe
            const newRecipe = {
                id: Date.now(),
                name,
                category,
                cuisine: cuisine || 'International',
                time,
                image,
                ingredients,
                instructions,
                likes: 0,
                saved: false,
                rating: 0,
                ratingCount: 0,
                comments: []
            };
            this.recipes.push(newRecipe);
        }

        this.saveRecipes();
        this.renderRecipes();
        this.closeRecipeModal();
        
        // Show success animation
        this.showNotification('Recipe saved successfully!');
    }

    // Delete recipe
    deleteRecipe(recipeId) {
        if (confirm('Are you sure you want to delete this recipe?')) {
            this.recipes = this.recipes.filter(r => r.id !== recipeId);
            this.saveRecipes();
            this.renderRecipes();
            this.closeDetailModal();
            this.showNotification('Recipe deleted successfully!');
        }
    }

    // Toggle like
    toggleLike(recipeId) {
        const recipe = this.recipes.find(r => r.id === recipeId);
        if (recipe) {
            recipe.likes += recipe.liked ? -1 : 1;
            recipe.liked = !recipe.liked;
            this.saveRecipes();
            this.renderRecipes();
            if (document.getElementById('detailModal').classList.contains('active')) {
                this.showRecipeDetail(recipeId);
            }
        }
    }

    // Toggle save
    toggleSave(recipeId) {
        const recipe = this.recipes.find(r => r.id === recipeId);
        if (recipe) {
            recipe.saved = !recipe.saved;
            this.saveRecipes();
            this.renderRecipes();
            if (document.getElementById('detailModal').classList.contains('active')) {
                this.showRecipeDetail(recipeId);
            }
            this.showNotification(recipe.saved ? 'Recipe saved!' : 'Recipe unsaved!');
        }
    }

    // Show recipe detail
    showRecipeDetail(recipeId) {
        const recipe = this.recipes.find(r => r.id === recipeId);
        if (!recipe) return;

        const modal = document.getElementById('detailModal');
        const content = document.getElementById('recipeDetailContent');
        
        const ingredientsList = recipe.ingredients.split('\n').filter(i => i.trim());
        const instructionsList = recipe.instructions.split('\n').filter(i => i.trim());

        content.innerHTML = `
            <div class="recipe-detail">
                <div class="detail-image">
                    ${recipe.image ? `<img src="${recipe.image}" alt="${recipe.name}" onerror="this.parentElement.innerHTML='🍽️'">` : '🍽️'}
                </div>
                <div class="detail-header">
                    <h2 class="detail-title">${recipe.name}</h2>
                    <div class="detail-meta">
                        <span>📅 ${recipe.category}</span>
                        ${recipe.cuisine ? `<span>🌍 ${recipe.cuisine}</span>` : ''}
                        ${recipe.time ? `<span>⏱️ ${recipe.time} min</span>` : ''}
                    </div>
                </div>

                <div class="rating-section">
                    <div class="rating-stars" id="ratingStars">
                        ${[1, 2, 3, 4, 5].map(i => `
                            <span class="star ${i <= (recipe.rating || 0) ? 'active' : ''}" 
                                  data-rating="${i}" 
                                  onclick="app.rateRecipe(${recipe.id}, ${i})">⭐</span>
                        `).join('')}
                    </div>
                    <span class="rating-value">${recipe.rating ? recipe.rating.toFixed(1) : '0.0'} (${recipe.ratingCount} ratings)</span>
                </div>

                <div class="detail-section">
                    <h3>📋 Ingredients</h3>
                    <ul class="ingredients-list">
                        ${ingredientsList.map(ing => `<li>${ing.trim()}</li>`).join('')}
                    </ul>
                </div>

                <div class="detail-section">
                    <h3>👨‍🍳 Instructions</h3>
                    <ol class="instructions-list">
                        ${instructionsList.map(inst => `<li>${inst.trim()}</li>`).join('')}
                    </ol>
                </div>

                <div class="detail-actions">
                    <button class="action-btn ${recipe.liked ? 'liked' : ''}" onclick="app.toggleLike(${recipe.id})">
                        ❤️ ${recipe.likes || 0} Likes
                    </button>
                    <button class="action-btn ${recipe.saved ? 'saved' : ''}" onclick="app.toggleSave(${recipe.id})">
                        ${recipe.saved ? '✅ Saved' : '💾 Save'}
                    </button>
                    <button class="action-btn" onclick="app.openRecipeModal(${recipe.id})">
                        ✏️ Edit
                    </button>
                    <button class="action-btn" onclick="app.deleteRecipe(${recipe.id})" style="color: var(--primary-color);">
                        🗑️ Delete
                    </button>
                </div>

                <div class="comments-section">
                    <h3>💬 Comments</h3>
                    <div class="comment-form">
                        <textarea class="comment-input" id="commentInput${recipe.id}" placeholder="Add a comment..."></textarea>
                        <button class="comment-submit" onclick="app.addComment(${recipe.id})">Post Comment</button>
                    </div>
                    <ul class="comments-list" id="commentsList${recipe.id}">
                        ${recipe.comments.map(comment => `
                            <li class="comment-item">
                                <div class="comment-author">${comment.author}</div>
                                <div class="comment-text">${comment.text}</div>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;

        modal.classList.add('active');
    }

    // Close detail modal
    closeDetailModal() {
        document.getElementById('detailModal').classList.remove('active');
    }

    // Rate recipe
    rateRecipe(recipeId, rating) {
        const recipe = this.recipes.find(r => r.id === recipeId);
        if (recipe) {
            const totalRating = (recipe.rating * recipe.ratingCount) + rating;
            recipe.ratingCount = (recipe.ratingCount || 0) + 1;
            recipe.rating = totalRating / recipe.ratingCount;
            this.saveRecipes();
            this.showRecipeDetail(recipeId);
            this.showNotification('Thank you for rating!');
        }
    }

    // Add comment
    addComment(recipeId) {
        const input = document.getElementById(`commentInput${recipeId}`);
        const text = input.value.trim();
        
        if (!text) return;

        const recipe = this.recipes.find(r => r.id === recipeId);
        if (recipe) {
            const comment = {
                id: Date.now(),
                author: 'You',
                text: text,
                date: new Date().toLocaleDateString()
            };
            recipe.comments = recipe.comments || [];
            recipe.comments.push(comment);
            this.saveRecipes();
            this.showRecipeDetail(recipeId);
            input.value = '';
            this.showNotification('Comment added!');
        }
    }

    // Filter and search recipes
    getFilteredRecipes() {
        let filtered = this.recipes;

        // Apply category filter
        if (this.currentFilter !== 'all') {
            filtered = filtered.filter(r => r.category === this.currentFilter);
        }

        // Apply search filter
        if (this.currentSearch) {
            filtered = filtered.filter(r => {
                const searchLower = this.currentSearch.toLowerCase();
                return r.name.toLowerCase().includes(searchLower) ||
                       r.cuisine?.toLowerCase().includes(searchLower) ||
                       r.ingredients.toLowerCase().includes(searchLower) ||
                       r.instructions.toLowerCase().includes(searchLower);
            });
        }

        return filtered;
    }

    // Render recipes
    renderRecipes() {
        const grid = document.getElementById('recipesGrid');
        const emptyState = document.getElementById('emptyState');
        const filtered = this.getFilteredRecipes();

        if (filtered.length === 0) {
            grid.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        grid.style.display = 'grid';
        emptyState.style.display = 'none';

        grid.innerHTML = filtered.map(recipe => {
            const ingredientsPreview = recipe.ingredients.split('\n').slice(0, 2).join(', ');
            const hasImage = recipe.image && recipe.image.trim() !== '';

            return `
                <div class="recipe-card" onclick="app.showRecipeDetail(${recipe.id})">
                    <div class="recipe-image">
                        ${hasImage ? `<img src="${recipe.image}" alt="${recipe.name}" onerror="this.parentElement.innerHTML='🍽️'">` : '🍽️'}
                    </div>
                    <div class="recipe-content">
                        <div class="recipe-header">
                            <div>
                                <h3 class="recipe-title">${recipe.name}</h3>
                                <span class="recipe-category">${recipe.category}</span>
                            </div>
                        </div>
                        <div class="recipe-meta">
                            ${recipe.cuisine ? `<span>🌍 ${recipe.cuisine}</span>` : ''}
                            ${recipe.time ? `<span>⏱️ ${recipe.time} min</span>` : ''}
                            ${recipe.rating ? `<span>⭐ ${recipe.rating.toFixed(1)}</span>` : ''}
                        </div>
                        <p class="recipe-description">${ingredientsPreview}...</p>
                        <div class="recipe-actions" onclick="event.stopPropagation()">
                            <button class="action-btn ${recipe.liked ? 'liked' : ''}" onclick="app.toggleLike(${recipe.id})">
                                ❤️ ${recipe.likes || 0}
                            </button>
                            <button class="action-btn ${recipe.saved ? 'saved' : ''}" onclick="app.toggleSave(${recipe.id})">
                                ${recipe.saved ? '✅' : '💾'}
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    // Show notification
    showNotification(message) {
        // Remove existing notification if any
        const existing = document.querySelector('.notification');
        if (existing) {
            existing.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--gradient);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: var(--shadow-hover);
            z-index: 3000;
            animation: slideInRight 0.3s ease-out;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }
}

// Initialize app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new RecipeApp();
});

// Add slideOutRight animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100%);
        }
    }
`;
document.head.appendChild(style);

