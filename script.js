document.addEventListener('DOMContentLoaded', () => {
    const envelope = document.getElementById('envelope');
    const gallery = document.getElementById('gallery');
    const pop = document.getElementById('pop-sound');
    const music = document.getElementById('bg-music');

    envelope.addEventListener('click', () => {
        if (!envelope.classList.contains('open')) {
            envelope.classList.add('open');
            
            // Sons
            pop.play();
            music.volume = 0.5;
            music.play();

            // Confete
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 }
            });

            setTimeout(() => {
                gallery.classList.add('show');
            }, 700);
        }
    });
});