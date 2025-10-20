// Global variables
let currentFilter = 'all';
let currentPage = 1;
const articlesPerPage = 6;
let filteredPosts = [];
let lastSearchTerm = '';

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Initialize filteredPosts after blogPosts is loaded
    if (typeof blogPosts !== 'undefined') {
        filteredPosts = [...blogPosts];
    } else {
        console.error('blogPosts is not defined. Make sure data.js is loaded before main.js');
        return;
    }
    
    setupEventListeners();
    displayArticles();
    setupPagination();
}

// Event Listeners Setup
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Search modal
    const searchIcon = document.getElementById('searchIcon');
    const searchModal = document.getElementById('searchModal');
    const searchClose = document.getElementById('searchClose');
    const searchInput = document.getElementById('searchInput');

    if (searchIcon) {
        searchIcon.addEventListener('click', () => {
            searchModal.classList.add('active');
            searchInput.focus();
        });
    }

    if (searchClose) {
        searchClose.addEventListener('click', () => {
            searchModal.classList.remove('active');
        });
    }

    if (searchModal) {
        searchModal.addEventListener('click', (e) => {
            if (e.target === searchModal) {
                searchModal.classList.remove('active');
            }
        });
    }

    if (searchInput) {
        // Debounced search on input
        searchInput.addEventListener('input', debounce(handleSearch, 300));
        
        // Immediate search on Enter key
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                // Create a synthetic event that handleSearch expects
                const syntheticEvent = { target: { value: searchInput.value } };
                handleSearch(syntheticEvent);
            }
        });
    }

    // Filter tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentFilter = tab.dataset.filter;
            currentPage = 1;
            filterAndDisplay();
        });
    });

    // Category cards click
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            filterByCategory(category);
            scrollToSection('featured');
        });
    });

    // Footer category links
    const footerCategoryLinks = document.querySelectorAll('[data-category]');
    footerCategoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const category = link.dataset.category;
            filterByCategory(category);
            scrollToSection('featured');
        });
    });

    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }

    // Dropdown menu for mobile
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const dropdown = dropdownToggle.closest('.dropdown');
                dropdown.classList.toggle('active');
            }
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                scrollToSection(href.substring(1));
            }
        });
    });
}

// Display Articles
function displayArticles() {
    const articlesGrid = document.getElementById('articlesGrid');
    if (!articlesGrid) return;

    const startIndex = (currentPage - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    const articlesToShow = filteredPosts.slice(startIndex, endIndex);

    if (articlesToShow.length === 0) {
        articlesGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 3rem; color: var(--text-light);">No articles found. Try adjusting your filters.</p>';
        return;
    }

    articlesGrid.innerHTML = articlesToShow.map(post => `
        <article class="article-card" data-category="${post.category}">
            <img src="${post.image}" alt="${post.title}" class="article-image" loading="lazy">
            <div class="article-content">
                <div class="article-meta">
                    <span class="article-category">${post.categoryDisplay}</span>
                    <span class="article-date">
                        <i class="far fa-calendar"></i>
                        ${formatDate(post.date)}
                    </span>
                </div>
                <h3 class="article-title">${post.title}</h3>
                <p class="article-excerpt">${post.excerpt}</p>
                <a href="article.html?id=${post.id}" class="read-more">
                    Read More <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </article>
    `).join('');
}

// Setup Pagination
function setupPagination() {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;

    const totalPages = Math.ceil(filteredPosts.length / articlesPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }

    let paginationHTML = `
        <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>
            <i class="fas fa-chevron-left"></i>
        </button>
    `;

    for (let i = 1; i <= totalPages; i++) {
        if (
            i === 1 ||
            i === totalPages ||
            (i >= currentPage - 1 && i <= currentPage + 1)
        ) {
            paginationHTML += `
                <button onclick="changePage(${i})" class="${i === currentPage ? 'active' : ''}">
                    ${i}
                </button>
            `;
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            paginationHTML += '<span style="padding: 0 0.5rem;">...</span>';
        }
    }

    paginationHTML += `
        <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>
            <i class="fas fa-chevron-right"></i>
        </button>
    `;

    pagination.innerHTML = paginationHTML;
}

// Change Page
function changePage(page) {
    const totalPages = Math.ceil(filteredPosts.length / articlesPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    displayArticles();
    setupPagination();
    scrollToSection('featured');
}

// Filter and Display
function filterAndDisplay() {
    if (currentFilter === 'all') {
        filteredPosts = [...blogPosts];
    } else {
        filteredPosts = blogPosts.filter(post => post.category === currentFilter);
    }
    
    displayArticles();
    setupPagination();
}

// Filter by Category
function filterByCategory(category) {
    currentFilter = category;
    currentPage = 1;
    lastSearchTerm = ''; // Clear search term when filtering
    
    // Update filter tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.filter === category) {
            tab.classList.add('active');
        }
    });
    
    filterAndDisplay();
    updateSearchResultsInfo(); // Hide search results info
}

// Handle Search
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    lastSearchTerm = searchTerm;
    
    if (searchTerm === '') {
        filteredPosts = [...blogPosts];
    } else {
        filteredPosts = blogPosts.filter(post =>
            post.title.toLowerCase().includes(searchTerm) ||
            post.excerpt.toLowerCase().includes(searchTerm) ||
            post.category.toLowerCase().includes(searchTerm) ||
            post.categoryDisplay.toLowerCase().includes(searchTerm)
        );
    }
    
    currentPage = 1;
    currentFilter = 'all';
    
    // Reset filter tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.filter === 'all') {
            tab.classList.add('active');
        }
    });
    
    displayArticles();
    setupPagination();
    updateSearchResultsInfo();
    
    // Close search modal and scroll to results
    if (searchTerm !== '') {
        const searchModal = document.getElementById('searchModal');
        if (searchModal) {
            searchModal.classList.remove('active');
        }
        
        // Scroll to articles section after a short delay
        setTimeout(() => {
            scrollToSection('featured');
        }, 300);
    }
    
    // Show search results count
    console.log(`Search: "${searchTerm}" - Found ${filteredPosts.length} results`);
}

// Update Search Results Info
function updateSearchResultsInfo() {
    const searchResultsInfo = document.getElementById('searchResultsInfo');
    if (!searchResultsInfo) return;
    
    if (lastSearchTerm !== '') {
        const count = filteredPosts.length;
        searchResultsInfo.style.display = 'block';
        
        if (count === 0) {
            searchResultsInfo.innerHTML = `<i class="fas fa-search"></i> No results found for "<strong>${lastSearchTerm}</strong>". Try a different search term.`;
        } else if (count === 1) {
            searchResultsInfo.innerHTML = `<i class="fas fa-search"></i> Found <strong>1 article</strong> matching "<strong>${lastSearchTerm}</strong>"`;
        } else {
            searchResultsInfo.innerHTML = `<i class="fas fa-search"></i> Found <strong>${count} articles</strong> matching "<strong>${lastSearchTerm}</strong>"`;
        }
    } else {
        searchResultsInfo.style.display = 'none';
    }
}

// Handle Newsletter Submit
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    // Simple validation
    if (email && isValidEmail(email)) {
        alert('Thank you for subscribing! You will receive our latest updates.');
        emailInput.value = '';
    } else {
        alert('Please enter a valid email address.');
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

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const context = this;
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            func.apply(context, args);
        }, wait);
    };
}

function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Scroll animations
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = 'var(--shadow-md)';
    } else {
        header.style.boxShadow = 'var(--shadow-sm)';
    }
});

// Add intersection observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements when they load
setTimeout(() => {
    document.querySelectorAll('.article-card, .category-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}, 100);

