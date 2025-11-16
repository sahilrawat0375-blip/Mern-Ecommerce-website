// Filter functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const diseaseCards = document.querySelectorAll('.disease-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));

        // Add active class to clicked button
        button.classList.add('active');

        // Get filter category
        const filterCategory = button.getAttribute('data-filter');

        // Filter cards
        diseaseCards.forEach(card => {
            if (filterCategory === 'all') {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                const cardCategory = card.getAttribute('data-category');
                if (cardCategory === filterCategory) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// Search functionality
const searchInput = document.querySelector('.search-input');
const searchBtn = document.querySelector('.search-btn');

function performSearch() {
    const searchTerm = searchInput.value.toLowerCase();

    diseaseCards.forEach(card => {
        const cardTitle = card.querySelector('h3').textContent.toLowerCase();
        const cardDescription = card.querySelector('p').textContent.toLowerCase();

        if (cardTitle.includes(searchTerm) || cardDescription.includes(searchTerm)) {
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            }, 10);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.9)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 300);
        }
    });
}

searchBtn.addEventListener('click', performSearch);

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

searchInput.addEventListener('input', (e) => {
    if (e.target.value === '') {
        // Reset to show all cards when search is cleared
        diseaseCards.forEach(card => {
            card.style.display = 'block';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        });
    }
});

// Learn More button functionality
const learnMoreButtons = document.querySelectorAll('.btn-learn');

learnMoreButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const card = e.target.closest('.disease-card');
        const diseaseName = card.querySelector('h3').textContent;
        alert(`Learn more about ${diseaseName}\n\nThis would typically open a detailed page about the condition.`);
    });
});

// Start Analysis button
const startAnalysisBtn = document.querySelector('.navbar .btn-primary');

if (startAnalysisBtn) {
    startAnalysisBtn.addEventListener('click', () => {
        alert('Starting AI Skin Analysis...\n\nThis would typically launch the skin analysis tool.');
    });
}

// Start AI Skin Scan button
const skinScanBtn = document.querySelector('.cta-section .btn-primary');

if (skinScanBtn) {
    skinScanBtn.addEventListener('click', () => {
        alert('Starting AI Skin Scan...\n\nThis would typically launch the AI-powered skin scanning feature.');
    });
}

// Load More Diseases button
const loadMoreBtn = document.querySelector('.btn-secondary');

if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
        alert('Loading more diseases...\n\nThis would typically fetch and display additional skin conditions.');
    });
}

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add transition styles for cards
diseaseCards.forEach(card => {
    card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
});

// Intersection Observer for fade-in animations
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

// Observe all disease cards for animation
diseaseCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    observer.observe(card);
});
