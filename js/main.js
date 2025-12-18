async function loadArticles() {
    try {
        const response = await fetch('data/articles.json');
        const articles = await response.json();
        
        // 首页显示3篇
        const homeGrid = document.getElementById('articles-grid');
        if (homeGrid) {
            displayArticles(articles.slice(0, 3), homeGrid);
        }
        
        // 文章列表页显示全部
        const allGrid = document.getElementById('all-articles-grid');
        if (allGrid) {
            displayArticles(articles, allGrid);
        }
    } catch (error) {
        console.error('Failed to load articles:', error);
    }
}

function displayArticles(articles, container) {
    container.innerHTML = articles.map(article => `
        <article class="article-card">
            <h4>
                <a href="article.html?id=${article.id}">${article.title}</a>
            </h4>
            <p class="date">${article.date}</p>
            <p>${article.excerpt}</p>
            <span class="category">${article.category}</span>
        </article>
    `).join('');
}

loadArticles();
