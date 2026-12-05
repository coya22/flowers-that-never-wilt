
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");


// ========================================
// SNOWFALL SETTINGS
// ========================================

const snowflakeCount = 60;

const snowflakes = [];

let width;
let height;
let lastTime = null;


// ========================================
// RESIZE CANVAS
// ========================================

function resizeCanvas() {

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;
}

window.addEventListener("resize", resizeCanvas);

resizeCanvas();


// ========================================
// CREATE A SNOWFLAKE
// ========================================

function createSnowflake(randomY = true) {

    return {
        x: Math.random() * width,

        y: randomY
            ? Math.random() * height
            : -10,

        radius: 0.5 + Math.random() * 1.5,

        speed: 8 + Math.random() * 20,

        opacity: 0.15 + Math.random() * 0.45,

        drift: 4 + Math.random() * 8,

        phase: Math.random() * Math.PI * 2
    };
}


// ========================================
// ANIMATE SNOWFALL
// ========================================

function animateSnow(currentTime) {

    requestAnimationFrame(animateSnow);

    if (lastTime === null) {
        lastTime = currentTime;
    }

    const deltaTime = Math.min(
        (currentTime - lastTime) / 1000,
        0.1
    );

    lastTime = currentTime;

    ctx.clearRect(0, 0, width, height);

    for (const flake of snowflakes) {

        // Move downward
        flake.y += flake.speed * deltaTime;

        // Gentle horizontal movement
        const driftX =
            Math.sin(
                currentTime * 0.0005 + flake.phase
            ) * flake.drift;

        // Recycle snowflakes
        if (flake.y > height + 10) {

            Object.assign(
                flake,
                createSnowflake(false)
            );
        }

        // Draw snowflake
        ctx.beginPath();

        ctx.arc(
            flake.x + driftX,
            flake.y,
            flake.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(255, 247, 230, ${flake.opacity})`;

        ctx.fill();
    }
}


// ========================================
// START SNOWFALL
// ========================================

export function startSnowfall() {

    for (let i = 0; i < snowflakeCount; i++) {

        snowflakes.push(createSnowflake());
    }

    requestAnimationFrame(animateSnow);
}
