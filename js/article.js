function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

async function loadArticle() {
    const articleId = getUrlParameter('id');
    
    if (!articleId) {
        document.getElementById('article-title').textContent = 'Article not found';
        return;
    }
    
    try {
        const response = await fetch('data/articles.json');
        const articles = await response.json();
        const article = articles.find(a => a.id == articleId);
        
        if (article) {
            document.getElementById('article-title').textContent = article.title;
            document.getElementById('article-date').textContent = article.date;
            document.getElementById('article-category').textContent = article.category;
            
            const paragraphs = article.content.split('\n\n').filter(p => p.trim());
            document.getElementById('article-body').innerHTML = paragraphs
                .map(p => `<p>${p}</p>`)
                .join('');
            
            document.title = article.title;
        } else {
            document.getElementById('article-title').textContent = 'Article not found';
        }
    } catch (error) {
        console.error('Failed to load:', error);
    }
}

loadArticle();
