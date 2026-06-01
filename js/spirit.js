var spiritCards = document.querySelectorAll('.spirit-card');
spiritCards.forEach(function(card) {
    card.addEventListener('click', function() {
        this.querySelector('.spirit-card-front').classList.toggle('flipped');
        this.querySelector('.spirit-card-back').classList.toggle('flipped');
    });
});