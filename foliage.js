
import { addPoint } from "./renderer.js";


// ========================================
// GENERATE A GREEN LEAF
// ========================================

export function generateLeaf(
    x, y, z,
    angle,
    length = 100,
    width = 18
) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    for (let i = 0; i <= 20; i++) {

        const t = i / 20;

        const leafWidth =
            Math.sin(Math.PI * t) * width;

        for (let j = -3; j <= 3; j++) {

            const u = j / 3;
            const w = u * leafWidth;

            const px =
                x + cos * length * t - sin * w;

            const py =
                y - length * 0.65 * t
                + 8 * Math.sin(Math.PI * t)
                + u * leafWidth * 0.65;

            const pz =
                z + sin * length * t + cos * w;

            let color;

            if (j === 0) {
                color = "#85A77A";
            } else if (j < 0) {
                color = "#426B41";
            } else {
                color = "#659A73";
            }

            addPoint(
                px, py, pz,
                j === 0 ? "#" : "+",
                color,
                6
            );
        }
    }
}

// ========================================
// GENERATE AN EVERGREEN SPRIG
// ========================================

export function generateEvergreen(
    x, y, z,
    angle,
    length = 110
) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);

    for (let i = 0; i <= 20; i++) {

        const t = i / 20;

        const bx = x + cos * length * t;
        const by = y - length * 0.7 * t;
        const bz = z + sin * length * t;

        // Central branch
        addPoint(
            bx, by, bz,
            "+", "#52764B", 6
        );

        // Add needles along the branch
        if (i % 2 === 0) {

            for (const side of [-1, 1]) {

                for (let k = 1; k <= 4; k++) {

                    const width =
                        side * k * 5 * (1 - t * 0.7);

                    addPoint(
                        bx - sin * width,
                        by - k * 4,
                        bz + cos * width,
                        "/",
                        "#659A73",
                        5
                    );
                }
            }
        }
    }
}

// ========================================
// GENERATE A GOLDEN RIBBON
// ========================================

export function generateRibbon(
    x = 0,
    y = 150,
    z = 0
) {
    const gold = "#E4C18B";
    const shadow = "#C5A16B";

    // Ribbon wrapped around the stems
    for (let i = 0; i < 24; i++) {

        const a = i * Math.PI * 2 / 24;

        for (let j = 0; j < 4; j++) {

            addPoint(
                x + 19 * Math.cos(a),
                y - 5 + j * 3,
                z + 19 * Math.sin(a),
                "=",
                gold,
                7
            );
        }
    }

    // Two bow loops
    for (const side of [-1, 1]) {

        for (let i = 0; i <= 28; i++) {

            const a = i * Math.PI * 2 / 28;

            for (let j = 0; j <= 3; j++) {

                const t = j / 3;

                addPoint(
                    x + side * (
                        8 + 25 * (1 + Math.cos(a)) * t
                    ),

                    y + 20 * Math.sin(a) * t,

                    z + 20 + 7 * Math.sin(a) * t,

                    "*",
                    j === 3 ? gold : shadow,
                    6
                );
            }
        }

        // Hanging ribbon tails
        for (let i = 0; i <= 24; i++) {

            const t = i / 24;

            for (let j = -2; j <= 2; j++) {

                addPoint(
                    x + side * (7 + 30 * t) + j * 3,
                    y + 5 + 65 * t,
                    z + 20 + 8 * Math.sin(t * 4),
                    "+",
                    "#D9B77C",
                    6
                );
            }
        }
    }
}
