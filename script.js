// ============================================
// MODERN RECIPE PLATFORM - APPLICATION LOGIC
// ============================================

class RecipeApp {
    constructor() {
        this.recipes = this.loadRecipes();
        this.currentFilter = 'all';
        this.currentSearch = '';
        this.currentSort = 'newest';
        this.currentView = 'grid';
        this.editingRecipeId = null;
        this.currentRating = 0;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupTheme();
        this.addSampleRecipes();
        this.updateStats();
        this.renderRecipes();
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
        this.updateStats();
    }

    // Setup theme
    setupTheme() {
        const theme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', theme);
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    // Toggle theme
    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
        }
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
                    liked: false,
                    saved: false,
                    rating: 0,
                    ratingCount: 0,
                    comments: [],
                    createdAt: Date.now()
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
                    liked: false,
                    saved: false,
                    rating: 0,
                    ratingCount: 0,
                    comments: [],
                    createdAt: Date.now() + 1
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
                    liked: false,
                    saved: false,
                    rating: 0,
                    ratingCount: 0,
                    comments: [],
                    createdAt: Date.now() + 2
                }
            ];
            this.recipes = samples;
            this.saveRecipes();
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
                const filter = e.currentTarget.dataset.filter;
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                e.currentTarget.classList.add('active');
                this.currentFilter = filter;
                this.renderRecipes();
            });
        });

        // Search input
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => {
            this.currentSearch = e.target.value.toLowerCase();
            const clearBtn = document.getElementById('searchClear');
            if (e.target.value) {
                clearBtn.style.display = 'flex';
            } else {
                clearBtn.style.display = 'none';
            }
            this.renderRecipes();
        });

        // Search clear button
        document.getElementById('searchClear').addEventListener('click', () => {
            searchInput.value = '';
            this.currentSearch = '';
            document.getElementById('searchClear').style.display = 'none';
            this.renderRecipes();
        });

        // Sort select
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.renderRecipes();
        });

        // View toggle
        document.getElementById('viewToggle').addEventListener('click', () => {
            this.toggleView();
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Close modal on outside click
        document.getElementById('recipeModal').addEventListener('click', (e) => {
            if (e.target.id === 'recipeModal' || e.target.classList.contains('modal-backdrop')) {
                this.closeRecipeModal();
            }
        });

        document.getElementById('detailModal').addEventListener('click', (e) => {
            if (e.target.id === 'detailModal' || e.target.classList.contains('modal-backdrop')) {
                this.closeDetailModal();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeRecipeModal();
                this.closeDetailModal();
            }
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                searchInput.focus();
            }
        });
    }

    // Toggle view mode
    toggleView() {
        this.currentView = this.currentView === 'grid' ? 'list' : 'grid';
        const grid = document.getElementById('recipesGrid');
        const gridIcon = document.getElementById('gridViewIcon');
        const listIcon = document.getElementById('listViewIcon');
        
        if (this.currentView === 'list') {
            grid.classList.add('list-view');
            gridIcon.classList.remove('active');
            listIcon.classList.add('active');
        } else {
            grid.classList.remove('list-view');
            gridIcon.classList.add('active');
            listIcon.classList.remove('active');
        }
        
        localStorage.setItem('viewMode', this.currentView);
    }

    // Update statistics
    updateStats() {
        const totalRecipes = this.recipes.length;
        const totalLikes = this.recipes.reduce((sum, r) => sum + (r.likes || 0), 0);
        const totalComments = this.recipes.reduce((sum, r) => sum + (r.comments?.length || 0), 0);
        const avgRating = this.recipes.length > 0
            ? (this.recipes.reduce((sum, r) => sum + (r.rating || 0), 0) / this.recipes.length).toFixed(1)
            : '0.0';

        // Animate numbers
        this.animateValue('totalRecipes', 0, totalRecipes, 500);
        this.animateValue('totalLikes', 0, totalLikes, 500);
        this.animateValue('totalComments', 0, totalComments, 500);
        
        const avgRatingEl = document.getElementById('avgRating');
        if (avgRatingEl) {
            avgRatingEl.textContent = avgRating;
        }
    }

    // Animate number value
    animateValue(id, start, end, duration) {
        const element = document.getElementById(id);
        if (!element) return;
        
        const range = end - start;
        const increment = end > start ? 1 : -1;
        const stepTime = Math.abs(Math.floor(duration / range));
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            element.textContent = current;
            if (current === end) {
                clearInterval(timer);
            }
        }, stepTime);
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
        document.body.style.overflow = 'hidden';
    }

    // Close recipe modal
    closeRecipeModal() {
        const modal = document.getElementById('recipeModal');
        modal.classList.remove('active');
        document.getElementById('recipeForm').reset();
        this.editingRecipeId = null;
        document.body.style.overflow = '';
    }

    // Save recipe
    saveRecipe() {
        const name = document.getElementById('recipeName').value.trim();
        const category = document.getElementById('recipeCategory').value;
        const cuisine = document.getElementById('recipeCuisine').value.trim();
        const time = parseInt(document.getElementById('recipeTime').value) || 0;
        const image = document.getElementById('recipeImage').value.trim();
        const ingredients = document.getElementById('recipeIngredients').value.trim();
        const instructions = document.getElementById('recipeInstructions').value.trim();

        if (!name || !category || !ingredients || !instructions) {
            this.showToast('Please fill in all required fields', 'error');
            return;
        }

        if (this.editingRecipeId) {
            // Update existing recipe
            const index = this.recipes.findIndex(r => r.id === this.editingRecipeId);
            if (index !== -1) {
                this.recipes[index] = {
                    ...this.recipes[index],
                    name,
                    category,
                    cuisine: cuisine || 'International',
                    time,
                    image,
                    ingredients,
                    instructions
                };
            }
            this.showToast('Recipe updated successfully!', 'success');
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
                liked: false,
                saved: false,
                rating: 0,
                ratingCount: 0,
                comments: [],
                createdAt: Date.now()
            };
            this.recipes.push(newRecipe);
            this.showToast('Recipe added successfully!', 'success');
        }

        this.saveRecipes();
        this.renderRecipes();
        this.closeRecipeModal();
    }

    // Delete recipe
    deleteRecipe(recipeId) {
        if (confirm('Are you sure you want to delete this recipe? This action cannot be undone.')) {
            this.recipes = this.recipes.filter(r => r.id !== recipeId);
            this.saveRecipes();
            this.renderRecipes();
            this.closeDetailModal();
            this.showToast('Recipe deleted successfully', 'success');
        }
    }

    // Toggle like
    toggleLike(recipeId) {
        const recipe = this.recipes.find(r => r.id === recipeId);
        if (recipe) {
            if (recipe.liked) {
                recipe.likes = Math.max(0, recipe.likes - 1);
                recipe.liked = false;
            } else {
                recipe.likes = (recipe.likes || 0) + 1;
                recipe.liked = true;
            }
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
            this.showToast(recipe.saved ? 'Recipe saved to favorites!' : 'Recipe removed from favorites', 'success');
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
                    <h2 class="detail-title">${this.escapeHtml(recipe.name)}</h2>
                    <div class="detail-meta">
                        <span>📅 ${recipe.category}</span>
                        ${recipe.cuisine ? `<span>🌍 ${this.escapeHtml(recipe.cuisine)}</span>` : ''}
                        ${recipe.time ? `<span>⏱️ ${recipe.time} min</span>` : ''}
                    </div>
                </div>

                <div class="rating-section">
                    <div class="rating-stars" id="ratingStars">
                        ${[1, 2, 3, 4, 5].map(i => `
                            <span class="star ${i <= Math.round(recipe.rating || 0) ? 'active' : ''}" 
                                  data-rating="${i}" 
                                  onclick="app.rateRecipe(${recipe.id}, ${i})"
                                  title="Rate ${i} star${i > 1 ? 's' : ''}">⭐</span>
                        `).join('')}
                    </div>
                    <span class="rating-value">${recipe.rating ? recipe.rating.toFixed(1) : '0.0'} (${recipe.ratingCount || 0} ${recipe.ratingCount === 1 ? 'rating' : 'ratings'})</span>
                </div>

                <div class="detail-section">
                    <h3>📋 Ingredients</h3>
                    <ul class="ingredients-list">
                        ${ingredientsList.map(ing => `<li>${this.escapeHtml(ing.trim())}</li>`).join('')}
                    </ul>
                </div>

                <div class="detail-section">
                    <h3>👨‍🍳 Instructions</h3>
                    <ol class="instructions-list">
                        ${instructionsList.map(inst => `<li>${this.escapeHtml(inst.trim())}</li>`).join('')}
                    </ol>
                </div>

                <div class="detail-actions">
                    <button class="action-btn ${recipe.liked ? 'liked' : ''}" onclick="app.toggleLike(${recipe.id})">
                        ❤️ ${recipe.likes || 0} ${recipe.likes === 1 ? 'Like' : 'Likes'}
                    </button>
                    <button class="action-btn ${recipe.saved ? 'saved' : ''}" onclick="app.toggleSave(${recipe.id})">
                        ${recipe.saved ? '✅ Saved' : '💾 Save'}
                    </button>
                    <button class="action-btn" onclick="app.openRecipeModal(${recipe.id})">
                        ✏️ Edit
                    </button>
                    <button class="action-btn" onclick="app.deleteRecipe(${recipe.id})" style="color: var(--error);">
                        🗑️ Delete
                    </button>
                </div>

                <div class="comments-section">
                    <h3>💬 Comments (${recipe.comments?.length || 0})</h3>
                    <div class="comment-form">
                        <textarea class="comment-input" id="commentInput${recipe.id}" placeholder="Share your thoughts about this recipe..."></textarea>
                        <button class="comment-submit" onclick="app.addComment(${recipe.id})">Post Comment</button>
                    </div>
                    <ul class="comments-list" id="commentsList${recipe.id}">
                        ${(recipe.comments || []).length > 0 
                            ? recipe.comments.map(comment => `
                                <li class="comment-item">
                                    <div class="comment-author">${this.escapeHtml(comment.author)}</div>
                                    <div class="comment-text">${this.escapeHtml(comment.text)}</div>
                                </li>
                            `).join('')
                            : '<li class="comment-item" style="text-align: center; color: var(--text-tertiary);">No comments yet. Be the first to comment!</li>'
                        }
                    </ul>
                </div>
            </div>
        `;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close detail modal
    closeDetailModal() {
        document.getElementById('detailModal').classList.remove('active');
        document.body.style.overflow = '';
    }

    // Rate recipe
    rateRecipe(recipeId, rating) {
        const recipe = this.recipes.find(r => r.id === recipeId);
        if (recipe) {
            const currentRating = recipe.rating || 0;
            const currentCount = recipe.ratingCount || 0;
            const newTotal = (currentRating * currentCount) + rating;
            recipe.ratingCount = currentCount + 1;
            recipe.rating = newTotal / recipe.ratingCount;
            this.saveRecipes();
            this.showRecipeDetail(recipeId);
            this.showToast(`Thank you for rating! You gave ${rating} star${rating > 1 ? 's' : ''}`, 'success');
        }
    }

    // Add comment
    addComment(recipeId) {
        const input = document.getElementById(`commentInput${recipeId}`);
        const text = input.value.trim();
        
        if (!text) {
            this.showToast('Please enter a comment', 'warning');
            return;
        }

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
            this.showToast('Comment added successfully!', 'success');
        }
    }

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Filter and search recipes
    getFilteredRecipes() {
        let filtered = [...this.recipes];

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

        // Apply sorting
        switch (this.currentSort) {
            case 'newest':
                filtered.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
                break;
            case 'oldest':
                filtered.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
                break;
            case 'rating':
                filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
                break;
            case 'likes':
                filtered.sort((a, b) => (b.likes || 0) - (a.likes || 0));
                break;
            case 'time':
                filtered.sort((a, b) => (a.time || 999) - (b.time || 999));
                break;
        }

        return filtered;
    }

    // Render recipes
    renderRecipes() {
        const grid = document.getElementById('recipesGrid');
        const emptyState = document.getElementById('emptyState');
        const filtered = this.getFilteredRecipes();

        // Restore view mode
        const savedView = localStorage.getItem('viewMode') || 'grid';
        if (savedView !== this.currentView) {
            this.currentView = savedView;
        }
        
        if (this.currentView === 'list') {
            grid.classList.add('list-view');
            document.getElementById('gridViewIcon').classList.remove('active');
            document.getElementById('listViewIcon').classList.add('active');
        } else {
            grid.classList.remove('list-view');
            document.getElementById('gridViewIcon').classList.add('active');
            document.getElementById('listViewIcon').classList.remove('active');
        }

        if (filtered.length === 0) {
            grid.style.display = 'none';
            emptyState.style.display = 'block';
            return;
        }

        grid.style.display = 'grid';
        emptyState.style.display = 'none';

        grid.innerHTML = filtered.map((recipe, index) => {
            const ingredientsPreview = recipe.ingredients.split('\n').slice(0, 2).join(', ');
            const hasImage = recipe.image && recipe.image.trim() !== '';

            return `
                <article class="recipe-card" onclick="app.showRecipeDetail(${recipe.id})" style="animation-delay: ${index * 0.1}s">
                    <div class="recipe-image">
                        ${hasImage ? `<img src="${this.escapeHtml(recipe.image)}" alt="${this.escapeHtml(recipe.name)}" loading="lazy" onerror="this.parentElement.innerHTML='🍽️'">` : '🍽️'}
                    </div>
                    <div class="recipe-content">
                        <div class="recipe-header">
                            <h3 class="recipe-title">${this.escapeHtml(recipe.name)}</h3>
                            <span class="recipe-category">${recipe.category}</span>
                        </div>
                        <div class="recipe-meta">
                            ${recipe.cuisine ? `<span>🌍 ${this.escapeHtml(recipe.cuisine)}</span>` : ''}
                            ${recipe.time ? `<span>⏱️ ${recipe.time} min</span>` : ''}
                            ${recipe.rating ? `<span>⭐ ${recipe.rating.toFixed(1)}</span>` : ''}
                        </div>
                        <p class="recipe-description">${this.escapeHtml(ingredientsPreview)}...</p>
                        <div class="recipe-actions" onclick="event.stopPropagation()">
                            <button class="action-btn ${recipe.liked ? 'liked' : ''}" onclick="app.toggleLike(${recipe.id})" aria-label="Like recipe">
                                ❤️ ${recipe.likes || 0}
                            </button>
                            <button class="action-btn ${recipe.saved ? 'saved' : ''}" onclick="app.toggleSave(${recipe.id})" aria-label="Save recipe">
                                ${recipe.saved ? '✅' : '💾'}
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join('');
    }

    // Show toast notification
    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span>${message}</span>
        `;

        container.appendChild(toast);

        // Animate in
        setTimeout(() => {
            toast.style.animation = 'toastSlideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
        }, 10);

        // Remove after delay
        setTimeout(() => {
            toast.style.animation = 'toastSlideOut 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.parentNode.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }
}

// Add toast slide out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes toastSlideOut {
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

// Initialize app when DOM is loaded
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new RecipeApp();
});
