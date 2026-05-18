window.addEventListener('load', function() {
    setTimeout(function() {
        document.getElementById('pageLoader').classList.add('hide');
    }, 600);
});

var navbar = document.getElementById('navbar');
var backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    if (scrollY > 600) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

if (backToTop) {
    backToTop.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

var categoryCards = document.querySelectorAll('.category-card');

categoryCards.forEach(function(card) {
    card.addEventListener('click', function() {
        var targetId = this.getAttribute('data-category');
        var targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            var offset = 150;
            var targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

var observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

var cardObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.category-card, .classic-card, .film-card, .music-card, .art-card').forEach(function(card) {
    cardObserver.observe(card);
});