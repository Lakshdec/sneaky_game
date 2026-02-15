// ===============================
// items.js
// Items on the ground + inventory
// ===============================

// Items placed in the world
const itemsOnGround = [
    { x: 500, y: 400, width: 20, height: 20, type: "food" },
    { x: 900, y: 700, width: 20, height: 20, type: "coin" }
];

// Player inventory
const inventory = [];

// Update items (pickup logic)
function updateItems() {
    for (let i = itemsOnGround.length - 1; i >= 0; i--) {
        const item = itemsOnGround[i];

        // If player touches an item, pick it up
        if (rectsOverlap(player, item)) {
            inventory.push(item.type);
            itemsOnGround.splice(i, 1); // remove from world
        }
    }
}

// Draw items on the map
function drawItems(ctx, camera) {
    itemsOnGround.forEach(item => {
        // Color based on item type
        if (item.type === "food") ctx.fillStyle = "#ffcc00";
        else if (item.type === "coin") ctx.fillStyle = "#ffd700";
        else ctx.fillStyle = "#cccccc";

        ctx.fillRect(
            item.x - camera.x,
            item.y - camera.y,
            item.width,
            item.height
        );
    });
}