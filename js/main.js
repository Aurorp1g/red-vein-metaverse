window.addEventListener('load', function() {
    setTimeout(function() {
        document.getElementById('pageLoader').classList.add('hide');
    }, 800);
});

(function createParticles() {
    var container = document.getElementById('particles');
    var count = 60;
    for (var i = 0; i < count; i++) {
        var particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 4 + 1) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 15) + 's';
        particle.style.opacity = Math.random() * 0.6 + 0.3;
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

backToTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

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

var navDropdowns = document.querySelectorAll('.nav-dropdown');
navDropdowns.forEach(function(dropdown) {
    var dropbtn = dropdown.querySelector('.nav-dropbtn');
    if (dropbtn) {
        dropbtn.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }
});

var timelineItems = document.querySelectorAll('.timeline-item');

var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

timelineItems.forEach(function(item) {
    observer.observe(item);
});

var milestoneNumbers = document.querySelectorAll('.milestone-num');
var milestoneAnimated = false;

var milestoneObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting && !milestoneAnimated) {
            milestoneAnimated = true;
            animateNumbers();
        }
    });
}, { threshold: 0.3 });

var milestonesSection = document.getElementById('milestones');
if (milestonesSection) {
    milestoneObserver.observe(milestonesSection);
}

function animateNumbers() {
    milestoneNumbers.forEach(function(el) {
        var target = parseFloat(el.getAttribute('data-target'));
        var duration = 2000;
        var startTime = null;
        var isFloat = target % 1 !== 0;

        function step(timestamp) {
            if (!startTime) startTime = timestamp;
            var progress = Math.min((timestamp - startTime) / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var current = eased * target;
            
            if (isFloat) {
                el.textContent = current.toFixed(1);
            } else {
                el.textContent = Math.floor(current);
            }
            
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                if (isFloat) {
                    el.textContent = target.toFixed(1);
                } else {
                    el.textContent = target;
                }
            }
        }

        requestAnimationFrame(step);
    });
}

document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        var targetId = this.getAttribute('href');
        var targetEl = document.querySelector(targetId);
        if (targetEl) {
            var offsetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - 70;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
    });
});

(function initImageViewer() {
    var viewer = document.getElementById('imageViewer');
    if (!viewer) return;

    var viewerImage = document.getElementById('viewerImage');
    var viewerCaption = document.getElementById('viewerCaption');
    var closeBtn = document.getElementById('viewerClose');
    var prevBtn = document.getElementById('viewerPrev');
    var nextBtn = document.getElementById('viewerNext');
    var allImages = Array.from(document.querySelectorAll('.event-image, .landmark-image'));
    var currentIndex = 0;

    if (allImages.length === 0) return;

    function openViewer(index) {
        currentIndex = index;
        var img = allImages[currentIndex];
        viewerImage.src = img.src;
        viewerImage.alt = img.alt;
        viewerCaption.textContent = img.alt || '';
        viewer.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeViewer() {
        viewer.classList.remove('active');
        document.body.style.overflow = '';
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + allImages.length) % allImages.length;
        openViewer(currentIndex);
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % allImages.length;
        openViewer(currentIndex);
    }

    allImages.forEach(function(img, index) {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', function() {
            openViewer(index);
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeViewer);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);
    if (nextBtn) nextBtn.addEventListener('click', showNext);

    viewer.addEventListener('click', function(e) {
        if (e.target === viewer || e.target.classList.contains('viewer-overlay')) {
            closeViewer();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (!viewer.classList.contains('active')) return;
        if (e.key === 'Escape') closeViewer();
        if (e.key === 'ArrowLeft') showPrev();
        if (e.key === 'ArrowRight') showNext();
    });
})();