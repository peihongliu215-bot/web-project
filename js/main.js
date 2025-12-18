async function loadArticles() {
    try {
        const response = await fetch('data/articles.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const articles = await response.json();
        // Display the latest 3 articles
        displayArticles(articles.slice(0, 3));
    } catch (error) {
        console.error('Error loading articles:', error);
    }
}

function displayArticles(articles) {
    const grid = document.getElementById('articles-grid');
    if (!grid) return;
    
    grid.innerHTML = articles.map(article => `
        <article class="article-card">
            <h4>${article.title}</h4>
            <p class="date">${article.date}</p>
            <p>${article.excerpt}</p>
            <span class="category">${article.category}</span>
        </article>
    `).join('');
}

// Initialize if the grid element exists (Home Page)
if (document.getElementById('articles-grid')) {
    loadArticles();
}
