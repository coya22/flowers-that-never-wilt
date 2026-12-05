
// ========================================
// BACKGROUND MUSIC
// ========================================

const music =
    document.getElementById("background-music");

const musicToggle =
    document.getElementById("music-toggle");

const musicIcon =
    document.getElementById("music-icon");

const musicLabel =
    document.getElementById("music-label");


// ========================================
// UPDATE MUSIC BUTTON
// ========================================

function updateMusicButton() {

    const isPlaying = !music.paused;

    musicIcon.textContent =
        isPlaying ? "Ⅱ" : "♫";

    musicLabel.textContent =
        isPlaying ? "Pause music" : "Play music";

    musicToggle.setAttribute(
        "aria-label",
        isPlaying
            ? "Pause background music"
            : "Play background music"
    );
}


// ========================================
// START MUSIC
// ========================================

export function startMusic() {

    musicToggle.hidden = false;

    music.volume = 0.3;

    music.play().catch((error) => {

        console.warn(
            "Music playback could not start:",
            error
        );

        updateMusicButton();
    });
}


// ========================================
// PAUSE OR RESUME MUSIC
// ========================================

function toggleMusic() {

    if (music.paused) {

        music.play().catch((error) => {

            console.warn(
                "Music playback failed:",
                error
            );
        });

    } else {

        music.pause();
    }
}


// ========================================
// INITIALIZE MUSIC
// ========================================

export function initializeMusic() {

    musicToggle.addEventListener(
        "click",
        toggleMusic
    );

    music.addEventListener(
        "play",
        updateMusicButton
    );

    music.addEventListener(
        "pause",
        updateMusicButton
    );

    updateMusicButton();
}
