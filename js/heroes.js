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