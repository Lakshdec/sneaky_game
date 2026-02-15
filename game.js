// ===============================
// game.js
// Main loop, camera, rendering
// ===============================

// Get canvas + context
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Camera that follows the player
const camera = {
    x: 0,
    y: 0,
    width: canvas.width,
    height: canvas.height
};

// Update camera to follow player
function updateCamera() {
    camera.x = player.x + player.width / 2 - camera.width / 2;
    camera.y = player.y + player.height / 2 - camera.height / 2;

    // Clamp camera inside world
    camera.x = Math.max(0, Math.min(WORLD_WIDTH - camera.width, camera.x));
    camera.y = Math.max(0, Math.min(WORLD_HEIGHT - camera.height, camera.y));
}

// Update everything in the game
function updateGame() {
    if (!playerCaught) {
        updatePlayer();
        updateGuards();
        updateItems();
        handleCollisions();
        updateCamera();
    }
}

// Draw UI (inventory + caught screen)
function drawUI(ctx) {
    ctx.fillStyle = "white";
    ctx.font = "18px Arial";
    ctx.fillText("Inventory: " + inventory.join(", "), 20, 30);

    if (playerCaught) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "red";
        ctx.font = "40px Arial";
        ctx.fillText("You got caught!", canvas.width / 2 - 130, canvas.height / 2);
    }
}

// Draw everything in the game
function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawMap(ctx, camera);
    drawItems(ctx, camera);
    drawGuards(ctx, camera);
    drawPlayer(ctx, camera);
    drawUI(ctx);
}

// Main loop
function gameLoop() {
    updateGame();
    drawGame();
    requestAnimationFrame(gameLoop);
}

gameLoop();