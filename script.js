import { initializeMusic } from "./music.js";
import { initializeLetter } from "./letter.js";
import { startSnowfall } from "./snow.js";
import {
    generateLeaf,
    generateEvergreen,
    generateRibbon
} from "./foliage.js";

import { initializeGift } from "./gift.js";

import {
    generateLily,
    generatePoinsettia,
    generateStem
} from "./flowers.js";


// ========================================
// BOUQUET ARRANGEMENT
// ========================================

const flowers = [

    // Top red poinsettia
    {
        type: "poinsettia",
        x: 0,
        y: -175,
        z: -10,
        size: 0.85,
        angle: 0
    },

    // Left white lily
    {
        type: "lily",
        x: -100,
        y: -105,
        z: 15,
        size: 0.85,
        angle: -0.35
    },

    // Right white lily
    {
        type: "lily",
        x: 100,
        y: -105,
        z: -15,
        size: 0.85,
        angle: 0.35
    },

    // Lower left poinsettia
    {
        type: "poinsettia",
        x: -55,
        y: -40,
        z: 65,
        size: 0.85,
        angle: -0.35
    },

    // Lower right poinsettia
    {
        type: "poinsettia",
        x: 55,
        y: -40,
        z: -65,
        size: 0.85,
        angle: 2.5
    }
];


// ========================================
// GENERATE THE BOUQUET
// ========================================

for (const flower of flowers) {

    const { type, x, y, z, size, angle } = flower;

    if (type === "lily") {

        generateLily(
            x, y, z, size, angle
        );

    } else if (type === "poinsettia") {

        generatePoinsettia(
            x, y, z, size, angle
        );
    }

    // Bring all stems together
    generateStem(
        x, y, z,
        x * 0.08,
        210,
        z * 0.08
    );
}


// ========================================
// START ANIMATION
// ========================================


// ========================================
// ADD GREEN FOLIAGE
// ========================================

generateLeaf(0, 95, 0, 0.1, 115, 19);
generateLeaf(0, 95, 0, 3.2, 115, 19);

generateLeaf(0, 65, 0, 1.7, 90, 17);
generateLeaf(0, 65, 0, 4.7, 90, 17);

generateLeaf(-20, 30, 10, 2.8, 100, 16);
generateLeaf(20, 30, -10, 0.3, 100, 16);

generateLeaf(0, 125, 0, 2, 70, 13);
generateLeaf(0, 125, 0, 5.2, 70, 13);


// ========================================
// ADD EVERGREEN SPRIGS
// ========================================

for (let i = 0; i < 6; i++) {

    const angle = i * Math.PI / 3 + 0.2;

    generateEvergreen(
        0, 50, 0,
        angle,
        110
    );
}


// ========================================
// ADD THE GOLDEN RIBBON
// ========================================

generateRibbon(0, 150, 0);


initializeGift();
initializeLetter();
initializeMusic();
startSnowfall();