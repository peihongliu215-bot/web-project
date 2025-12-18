async function loadArticles() {
    try {
        const response = await fetch('data/articles.json');
        const articles = await response.json();
        displayArticles(articles.slice(0, 3));
    } catch (error) {
        console.error('加载失败:', error);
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

if (document.getElementById('articles-grid')) {
    loadArticles();
}
