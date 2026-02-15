// ===============================
// map.js
// World size, terrain, obstacles
// ===============================

// World dimensions (player.js uses these)
const WORLD_WIDTH = 2000;
const WORLD_HEIGHT = 2000;

// Example obstacles (bushes, rocks, buildings, etc.)
const obstacles = [
    { x: 300,  y: 300,  width: 120, height: 60 },
    { x: 800,  y: 600,  width: 200, height: 80 },
    { x: 1200, y: 900,  width: 150, height: 150 },
    { x: 1600, y: 400,  width: 100, height: 100 }
];

// Draw the world + obstacles
function drawMap(ctx, camera) {

    // Draw ground
    ctx.fillStyle = "#2f8f46"; // grass green
    ctx.fillRect(
        -camera.x,
        -camera.y,
        WORLD_WIDTH,
        WORLD_HEIGHT
    );

    // Draw obstacles
    ctx.fillStyle = "#1f5a2e"; // darker green
    obstacles.forEach(o => {
        ctx.fillRect(
            o.x - camera.x,
            o.y - camera.y,
            o.width,
            o.height
        );
    });
}