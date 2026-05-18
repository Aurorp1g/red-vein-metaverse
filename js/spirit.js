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

var spiritCards = document.querySelectorAll('.spirit-card');
spiritCards.forEach(function(card) {
    card.addEventListener('click', function() {
        this.querySelector('.spirit-card-front').classList.toggle('flipped');
        this.querySelector('.spirit-card-back').classList.toggle('flipped');
    });
});

var observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

var sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.intro-card, .spirit-card').forEach(function(el) {
    sectionObserver.observe(el);
});