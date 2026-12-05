
import { addPoint } from "./renderer.js";


// ========================================
// CHRISTMAS COLOR PALETTE
// ========================================

const colors = {
    crimson: "#86162E",
    red: "#C52C42",
    lightRed: "#F05B69",

    white: "#FFF7E6",
    ivory: "#DCE2C8",
    paleGreen: "#B9C991",

    stem: "#426B41",
    leaf: "#659A73",

    gold: "#E4C18B",
    darkGold: "#B68E52"
};


// ========================================
// TRANSFORM FLOWER COORDINATES
// ========================================

function flowerPoint(
    flower,
    x, y, z,
    character,
    color,
    characterSize = 7
) {
    const cos = Math.cos(flower.angle);
    const sin = Math.sin(flower.angle);

    const rx = x * cos + z * sin;
    const rz = -x * sin + z * cos;

    addPoint(
        flower.x + rx * flower.size,
        flower.y + y * flower.size,
        flower.z + rz * flower.size,
        character,
        color,
        characterSize * flower.size
    );
}


// ========================================
// REUSABLE PETAL GENERATOR
// ========================================

function generatePetals(flower, settings) {

    const {
        count,
        length,
        width,
        innerColor,
        middleColor,
        outerColor,
        curve,
        phase = 0,
        depthOffset = 0
    } = settings;

    for (let p = 0; p < count; p++) {

        const angle =
            p * Math.PI * 2 / count + phase;

        // Reduced sampling density
        for (let i = 1; i <= 20; i++) {

            const t = i / 20;

            const radius = 8 + t * length;

            const petalWidth =
                Math.sin(Math.PI * t) * width;

            for (let j = -3; j <= 3; j++) {

                const u = j / 3;

                const px =
                    Math.cos(angle) * radius
                    - Math.sin(angle) * u * petalWidth;

                const py =
                    Math.sin(angle) * radius
                    + Math.cos(angle) * u * petalWidth;

                const pz =
                    curve * Math.sin(Math.PI * t)
                    - 12 * t * t
                    - 6 * u * u * Math.sin(Math.PI * t)
                    + depthOffset;

                let color;

                if (t < 0.3) {
                    color = innerColor;
                } else if (t < 0.7) {
                    color = middleColor;
                } else {
                    color = outerColor;
                }

                flowerPoint(
                    flower,
                    px, py, pz,
                    "*",
                    color,
                    7
                );
            }
        }
    }
}


// ========================================
// GENERATE A FLOWER CENTER
// ========================================

function generateCenter(
    flower,
    radius,
    color,
    depth = 12
) {
    for (let i = 0; i < 60; i++) {

        const angle = i * 2.39996;

        const r =
            radius * Math.sqrt(i / 60);

        flowerPoint(
            flower,
            r * Math.cos(angle),
            r * Math.sin(angle),
            depth + 5 * (1 - r / radius),
            "@",
            color,
            7
        );
    }
}


// ========================================
// WHITE LILY
// ========================================

export function generateLily(
    x, y, z,
    size = 1,
    angle = 0
) {
    const flower = { x, y, z, size, angle };

    generatePetals(flower, {
        count: 6,
        length: 85,
        width: 25,

        innerColor: colors.paleGreen,
        middleColor: colors.ivory,
        outerColor: colors.white,

        curve: 22
    });

    generateCenter(
        flower,
        10,
        colors.paleGreen
    );

    // Six lily stamens
    for (let j = 0; j < 6; j++) {

        const a = j * Math.PI / 3;

        for (let i = 0; i <= 12; i++) {

            const t = i / 12;

            flowerPoint(
                flower,
                Math.cos(a) * 22 * t,
                Math.sin(a) * 22 * t,
                8 + 35 * t,
                i > 10 ? "@" : "+",
                i > 10
                    ? colors.darkGold
                    : colors.paleGreen,
                6
            );
        }
    }
}


// ========================================
// RED POINSETTIA
// ========================================

export function generatePoinsettia(
    x, y, z,
    size = 1,
    angle = 0
) {
    const flower = { x, y, z, size, angle };

    // Large outer red bracts
    generatePetals(flower, {
        count: 6,
        length: 72,
        width: 23,

        innerColor: colors.crimson,
        middleColor: colors.red,
        outerColor: colors.lightRed,

        curve: 12
    });

    // Smaller overlapping inner bracts
    generatePetals(flower, {
        count: 5,
        length: 38,
        width: 13,

        innerColor: colors.crimson,
        middleColor: colors.red,
        outerColor: colors.lightRed,

        curve: 10,
        phase: Math.PI / 6,
        depthOffset: 12
    });

    // Golden center
    generateCenter(
        flower,
        9,
        colors.gold,
        25
    );
}


// ========================================
// GENERATE A STEM
// ========================================

export function generateStem(
    startX, startY, startZ,
    endX, endY, endZ
) {
    const segments = 60;

    for (let i = 0; i <= segments; i++) {

        const t = i / segments;

        const x =
            startX + (endX - startX) * t;

        const y =
            startY + (endY - startY) * t;

        const z =
            startZ + (endZ - startZ) * t;

        for (let j = 0; j < 3; j++) {

            const a = j * Math.PI * 2 / 3;

            addPoint(
                x + Math.cos(a) * 2,
                y,
                z + Math.sin(a) * 2,
                "#",
                colors.stem,
                7
            );
        }
    }
}
