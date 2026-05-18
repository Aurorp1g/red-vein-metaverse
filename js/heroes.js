window.addEventListener('load', function() {
    setTimeout(function() {
        document.getElementById('pageLoader').classList.add('hide');
    }, 600);
});

(function createParticles() {
    var container = document.getElementById('particles');
    if (!container) return;
    var count = 25;
    for (var i = 0; i < count; i++) {
        var particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 3 + 1) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(particle);
    }
})();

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

var mobileMenuBtn = document.getElementById('mobileMenuBtn');
var navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('open');
    });

    var links = navLinks.querySelectorAll('a');
    links.forEach(function(link) {
        link.addEventListener('click', function() {
            navLinks.classList.remove('open');
        });
    });
}

var tabs = document.querySelectorAll('.hero-tab');
var contents = document.querySelectorAll('.heroes-content');

tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
        var targetId = this.getAttribute('data-tab');
        
        tabs.forEach(function(t) {
            t.classList.remove('active');
        });
        this.classList.add('active');
        
        contents.forEach(function(content) {
            if (content.id === targetId) {
                content.classList.remove('hidden');
                var cards = content.querySelectorAll('.hero-card');
                cards.forEach(function(card, index) {
                    card.style.animationDelay = (index * 0.08) + 's';
                });
            } else {
                content.classList.add('hidden');
            }
        });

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

document.querySelectorAll('.hero-card').forEach(function(card) {
    cardObserver.observe(card);
});