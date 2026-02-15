// ===============================
// collisions.js
// Collision detection + resolution
// ===============================

// Check if two rectangles overlap
function rectsOverlap(a, b) {
    return !(
        a.x + a.width < b.x ||
        a.x > b.x + b.width ||
        a.y + a.height < b.y ||
        a.y > b.y + b.height
    );
}

// Handle collisions with obstacles
function handleCollisions() {
    obstacles.forEach(o => {
        if (rectsOverlap(player, o)) {

            // Calculate overlap distances
            const overlapLeft   = player.x + player.width - o.x;
            const overlapRight  = o.x + o.width - player.x;
            const overlapTop    = player.y + player.height - o.y;
            const overlapBottom = o.y + o.height - player.y;

            const minOverlapX = Math.min(overlapLeft, overlapRight);
            const minOverlapY = Math.min(overlapTop, overlapBottom);

            // Resolve the smallest overlap axis
            if (minOverlapX < minOverlapY) {
                // Horizontal push
                if (overlapLeft < overlapRight) {
                    player.x -= overlapLeft;
                } else {
                    player.x += overlapRight;
                }
            } else {
                // Vertical push
                if (overlapTop < overlapBottom) {
                    player.y -= overlapTop;
                } else {
                    player.y += overlapBottom;
                }
            }
        }
    });
}