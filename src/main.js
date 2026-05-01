const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');

let width = 0;
let height = 0;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

resize();
window.addEventListener('resize', resize);

const PARTICLE_COUNT = 80;
const particles = [];

for (let i = 0; i < PARTICLE_COUNT; i++) {
    const size = Math.floor(Math.random() * 3) + 1;
    particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: size,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -(Math.random() * 0.25 + 0.05),
        opacity: Math.random() * 0.5 + 0.2
    });
}

function tick() {
    ctx.clearRect(0, 0, width, height);

    for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -p.size) {
            p.y = height + p.size;
            p.x = Math.random() * width;
        }
        if (p.x < -p.size) p.x = width + p.size;
        if (p.x > width + p.size) p.x = -p.size;

        ctx.fillStyle = `rgba(245, 245, 245, ${p.opacity})`;
        ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);
    }

    requestAnimationFrame(tick);
}

tick();
