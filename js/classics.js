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