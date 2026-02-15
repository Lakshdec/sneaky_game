// ===============================
// player.js
// Player data, movement, drawing
// ===============================

// Player object
const player = {
    x: 400,          // starting X
    y: 300,          // starting Y
    width: 32,       // player size
    height: 32,
    speed: 3,        // movement speed
    color: "#ffffff" // temporary placeholder color
};

// Update player movement
function updatePlayer() {

    // Movement controls
    if (keys["ArrowUp"] || keys["w"])    player.y -= player.speed;
    if (keys["ArrowDown"] || keys["s"])  player.y += player.speed;
    if (keys["ArrowLeft"] || keys["a"])  player.x -= player.speed;
    if (keys["ArrowRight"] || keys["d"]) player.x += player.speed;

    // Keep player inside world boundaries
    player.x = Math.max(0, Math.min(WORLD_WIDTH - player.width, player.x));
    player.y = Math.max(0, Math.min(WORLD_HEIGHT - player.height, player.y));
}

// Draw player on screen
function drawPlayer(ctx, camera) {
    ctx.fillStyle = player.color;
    ctx.fillRect(
        player.x - camera.x,
        player.y - camera.y,
        player.width,
        player.height
    );
}