import { startMusic } from "./music.js";
import { startAnimation } from "./renderer.js";


// ========================================
// HTML ELEMENTS
// ========================================

const giftScreen =
    document.getElementById("gift-screen");

const giftBox =
    document.getElementById("gift-box");

const bouquetScreen =
    document.getElementById("bouquet-screen");

let giftOpened = false;


// ========================================
// OPEN CHRISTMAS GIFT
// ========================================

function openGift() {

    // Prevent opening the gift twice
    if (giftOpened) {
        return;
    }

    giftOpened = true;

    giftBox.disabled = true;
    startMusic();

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // Lift the present lid
    giftBox.classList.add("opened");


    // Fade away the gift screen
    setTimeout(() => {

        giftScreen.classList.add("fade-out");

    }, reducedMotion ? 0 : 500);


    // Reveal the bouquet
    setTimeout(() => {

        giftScreen.hidden = true;

        bouquetScreen.hidden = false;

        window.scrollTo(0, 0);

        startAnimation();

        requestAnimationFrame(() => {

            requestAnimationFrame(() => {

                bouquetScreen.classList.add("visible");

            });

        });

    }, reducedMotion ? 0 : 1500);
}


// ========================================
// INITIALIZE GIFT INTERACTION
// ========================================

export function initializeGift() {

    giftBox.addEventListener("click", openGift);

}
