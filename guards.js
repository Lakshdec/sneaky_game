const guards = [
    {
        x: 700,
        y: 500,
        width: 32,
        height: 32,
        speed: 2,
        dir: 1,
        patrolMinX: 650,
        patrolMaxX: 900,
        color: "#ff4444",
        visionRange: 150
    }
];

let playerCaught = false;

function updateGuards() {
    guards.forEach(g => {

        g.x += g.speed * g.dir;

        if (g.x < g.patrolMinX || g.x > g.patrolMaxX) {
            g.dir *= -1;
        }

        const dx = player.x - g.x;
        const dy = player.y - g.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < g.visionRange && rectsOverlap(player, g)) {
            playerCaught = true;
        }
    });
}

function drawGuards(ctx, camera) {
    guards.forEach(g => {

        ctx.fillStyle = g.color;
        ctx.fillRect(
            g.x - camera.x,
            g.y - camera.y,
            g.width,
            g.height
        );

        ctx.strokeStyle = "rgba(255, 0, 0, 0.3)";
        ctx.beginPath();
        ctx.arc(
            g.x - camera.x + g.width / 2,
            g.y - camera.y + g.height / 2,
            g.visionRange,
            0,
            Math.PI * 2
        );
        ctx.stroke();
    });
}