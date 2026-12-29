
const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");

let width, height;
let stars = [];
let rotation = 0;

const mouse = { x: 0, y: 0 };

function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createGalaxy();
}

function createGalaxy() {
    stars = [];

    for (let i = 0; i < 1800; i++) {
        const arm = Math.floor(Math.random() * 5);
        const radius = Math.random() * Math.min(width, height) * 0.65;

        const angle =
            arm * Math.PI * 2 / 5 +
            radius * 0.012 +
            (Math.random() - 0.5) * 0.8;

        stars.push({
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius * 0.45,
            z: (Math.random() - 0.5) * 150,
            size: Math.random() * 1.8 + 0.3,
            brightness: Math.random() * 0.7 + 0.3
        });
    }
}

function drawGalaxy() {
    ctx.clearRect(0, 0, width, height);

    rotation += 0.0008;

    const centerX = width / 2;
    const centerY = height / 2;

    stars.forEach(star => {
        const x = star.x * Math.cos(rotation)
            - star.y * Math.sin(rotation);

        const y = star.x * Math.sin(rotation)
            + star.y * Math.cos(rotation);

        const depth = 1200 / (1200 + star.z);

        const screenX = centerX + x * depth
            + mouse.x * 0.015;

        const screenY = centerY + y * depth
            + mouse.y * 0.015;

        ctx.beginPath();

        ctx.arc(
            screenX,
            screenY,
            star.size * depth,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(170, 205, 255, ${star.brightness})`;

        ctx.shadowBlur = 10;
        ctx.shadowColor = "#4c8fff";

        ctx.fill();

        ctx.shadowBlur = 0;
    });

    requestAnimationFrame(drawGalaxy);
}

window.addEventListener("resize", resizeCanvas);

window.addEventListener("mousemove", event => {
    mouse.x = event.clientX - width / 2;
    mouse.y = event.clientY - height / 2;
});

document.getElementById("startBtn").addEventListener("click", () => {
    document.getElementById("intro").innerHTML = `
        <p class="tagline">WELCOME TO THE UNKNOWN</p>
        <h1>EXPLORE</h1>
        <p class="subtitle">Your universe is just beginning...</p>
    `;
});

resizeCanvas();
drawGalaxy();
