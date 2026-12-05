
// ========================================
// HTML ELEMENTS
// ========================================

const envelope =
    document.getElementById("envelope");

const instruction =
    document.getElementById("letter-instruction");

const letter =
    document.getElementById("love-letter");

const closeButton =
    document.getElementById("close-letter");

let letterOpened = false;


// ========================================
// OPEN THE LOVE LETTER
// ========================================

function openLetter() {

    if (letterOpened) {
        return;
    }

    letterOpened = true;

    envelope.disabled = true;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Open the envelope flap
    envelope.classList.add("opened");

    instruction.hidden = true;


    // Reveal the letter
    setTimeout(() => {

        envelope.setAttribute(
            "aria-expanded", "true"
        );

        envelope.hidden = true;

        letter.hidden = false;

        closeButton.hidden = false;

        letter.querySelector("h3").focus({
            preventScroll: true
        });

        letter.scrollIntoView({
            behavior: reducedMotion
                ? "instant"
                : "smooth",

            block: "start"
        });

    }, reducedMotion ? 0 : 850);
}


// ========================================
// CLOSE THE LOVE LETTER
// ========================================

function closeLetter() {

    letterOpened = false;

    letter.hidden = true;

    closeButton.hidden = true;

    envelope.classList.remove("opened");

    envelope.hidden = false;

    envelope.disabled = false;

    envelope.setAttribute(
        "aria-expanded", "false"
    );

    instruction.hidden = false;

    envelope.focus({
        preventScroll: true
    });

    envelope.scrollIntoView({
        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "instant" : "smooth",

        block: "center"
    });
}


// ========================================
// INITIALIZE LETTER INTERACTION
// ========================================

export function initializeLetter() {

    envelope.addEventListener(
        "click", openLetter
    );

    closeButton.addEventListener(
        "click", closeLetter
    );
}
