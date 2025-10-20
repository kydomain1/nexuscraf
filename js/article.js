// Get article ID from URL
const urlParams = new URLSearchParams(window.location.search);
const articleId = parseInt(urlParams.get('id'));

// Find the article
const article = blogPosts.find(post => post.id === articleId);

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    if (article) {
        displayArticle();
        displayRecentArticles();
        displayRelatedArticles();
        setupBackToTop();
    } else {
        window.location.href = 'index.html';
    }
    
    setupMobileMenu();
    handleNewsletterSubmit();
});

// Display Article
function displayArticle() {
    // Update page title
    document.title = `${article.title} - NexusCraft`;
    
    // Article Header
    const articleHeader = document.getElementById('articleHeader');
    articleHeader.innerHTML = `
        <img src="${article.image}" alt="${article.title}" class="article-hero-image">
        <div class="article-meta">
            <span class="article-category">${article.categoryDisplay}</span>
            <span class="article-date">
                <i class="far fa-calendar"></i>
                ${formatDate(article.date)}
            </span>
        </div>
        <h1>${article.title}</h1>
    `;
    
    // Article Content
    const articleMain = document.getElementById('articleMain');
    articleMain.innerHTML = article.content;
}

// Display Recent Articles
function displayRecentArticles() {
    const recentArticlesContainer = document.getElementById('recentArticles');
    const recentArticles = blogPosts
        .filter(post => post.id !== articleId)
        .slice(0, 4);
    
    recentArticlesContainer.innerHTML = recentArticles.map(post => `
        <a href="article.html?id=${post.id}" class="recent-article-item">
            <img src="${post.image}" alt="${post.title}" class="recent-article-image">
            <div class="recent-article-info">
                <h4>${post.title}</h4>
                <span class="recent-article-date">${formatDate(post.date)}</span>
            </div>
        </a>
    `).join('');
}

// Display Related Articles
function displayRelatedArticles() {
    const relatedArticlesContainer = document.getElementById('relatedArticles');
    const relatedArticles = blogPosts
        .filter(post => post.category === article.category && post.id !== articleId)
        .slice(0, 3);
    
    // If not enough articles in same category, add from other categories
    if (relatedArticles.length < 3) {
        const additionalArticles = blogPosts
            .filter(post => post.id !== articleId && !relatedArticles.includes(post))
            .slice(0, 3 - relatedArticles.length);
        relatedArticles.push(...additionalArticles);
    }
    
    relatedArticlesContainer.innerHTML = relatedArticles.map(post => `
        <a href="article.html?id=${post.id}" class="related-card">
            <img src="${post.image}" alt="${post.title}" class="related-card-image">
            <div class="related-card-content">
                <span class="related-card-category">${post.categoryDisplay}</span>
                <h3 class="related-card-title">${post.title}</h3>
                <span class="related-card-date">${formatDate(post.date)}</span>
            </div>
        </a>
    `).join('');
}

// Setup Back to Top Button
function setupBackToTop() {
    // Create button if it doesn't exist
    if (!document.querySelector('.back-to-top')) {
        const backToTopBtn = document.createElement('button');
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        backToTopBtn.setAttribute('aria-label', 'Back to top');
        document.body.appendChild(backToTopBtn);
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        const backToTopBtn = document.querySelector('.back-to-top');
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
}

// Setup Mobile Menu
function setupMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }
}

// Handle Newsletter Submit
function handleNewsletterSubmit() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = e.target.querySelector('input[type="email"]');
            const email = emailInput.value;
            
            if (email && isValidEmail(email)) {
                alert('Thank you for subscribing! You will receive our latest updates.');
                emailInput.value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }
}

// Utility Functions
function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Smooth scroll for sidebar links
document.addEventListener('click', (e) => {
    if (e.target.matches('.category-list a')) {
        e.preventDefault();
        window.location.href = e.target.getAttribute('href');
    }
});

