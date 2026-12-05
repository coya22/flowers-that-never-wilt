
const canvas = document.getElementById("bouquet");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 600;


// ========================================
// SETTINGS
// ========================================

const centerX = canvas.width / 2;
const centerY = canvas.height / 2;

const cameraDistance = 750;
const rotationSpeed = 0.25;

const targetFPS = 30;
const frameInterval = 1000 / targetFPS;

const points = [];

let rotation = 0;
let lastTime = null;
let lastRender = null;


// ========================================
// STORE A 3D POINT
// ========================================

export function addPoint(
    x, y, z,
    character,
    color,
    size = 7,
    opacity = 1
) {
    points.push({
        x,
        y,
        z,
        character,
        color,
        size,
        opacity,

        // Reusable rotated coordinates
        rx: 0,
        rz: 0
    });
}


// ========================================
// RENDER THE SCENE
// ========================================

function render() {

    ctx.clearRect(
        0, 0, canvas.width, canvas.height
    );

    const cos = Math.cos(rotation);
    const sin = Math.sin(rotation);

    // Update existing points instead of
    // creating new objects every frame
    for (const point of points) {

        point.rx =
            point.x * cos + point.z * sin;

        point.rz =
            -point.x * sin + point.z * cos;
    }

    // Draw distant points first
    points.sort((a, b) => a.rz - b.rz);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let previousFont = "";
    let previousColor = "";

    for (const point of points) {

        const scale = cameraDistance /
            (cameraDistance - point.rz);

        const screenX =
            centerX + point.rx * scale;

        const screenY =
            centerY + point.y * scale;

        const fontSize = Math.max(
            1, Math.round(point.size * scale)
        );

        const font = `${fontSize}px monospace`;

        // Avoid unnecessary canvas state changes
        if (font !== previousFont) {
            ctx.font = font;
            previousFont = font;
        }

        if (point.color !== previousColor) {
            ctx.fillStyle = point.color;
            previousColor = point.color;
        }

        ctx.globalAlpha = point.opacity;

        ctx.fillText(
            point.character,
            screenX,
            screenY
        );
    }

    ctx.globalAlpha = 1;
}


// ========================================
// ANIMATION LOOP
// ========================================

function animate(currentTime) {

    requestAnimationFrame(animate);

    if (lastTime === null) {
        lastTime = currentTime;
    }

    const deltaTime = Math.min(
        (currentTime - lastTime) / 1000,
        0.1
    );

    lastTime = currentTime;

    rotation = Math.sin(currentTime * 0.0005) * 0.55;

    if (
        lastRender !== null &&
        currentTime - lastRender < frameInterval
    ) {
        return;
    }

    if (lastRender === null) {
        lastRender = currentTime;
    } else {
        const elapsed = currentTime - lastRender;
        lastRender = currentTime -
            (elapsed % frameInterval);
    }

    render();
}


// ========================================
// START ANIMATION
// ========================================

export function startAnimation() {

    console.log(
        `Rendering ${points.length} points`
    );

    requestAnimationFrame(animate);
}
