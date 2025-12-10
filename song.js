// Ambil semua card
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    const audio = card.querySelector('.audio');
    const button = card.querySelector('.play-btn');

    let previewTimeout;

    button.addEventListener('click', () => {

        // Kalo audio lagi main → pause
        if (!audio.paused) {
            audio.pause();
            button.textContent = "▶ Play";
            clearTimeout(previewTimeout);
            return;
        }

        // Reset audio ke awal
        audio.currentTime = 0;
        audio.play();
        button.textContent = "⏸ Pause";

        // Stop otomatis setelah 10 detik
        previewTimeout = setTimeout(() => {
            audio.pause();
            button.textContent = "▶ Play";
        }, 10000);
    });

    // Kalau audio berhenti sendiri
    audio.addEventListener('ended', () => {
        button.textContent = "▶ Play";
        clearTimeout(previewTimeout);
    });
});
