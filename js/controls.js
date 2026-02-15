// ===============================
// controls.js
// Handles keyboard input
// ===============================

const keys = {};

// Key pressed
window.addEventListener("keydown", (e) => {
    keys[e.key] = true;
});

// Key released
window.addEventListener("keyup", (e) => {
    keys[e.key] = false;
});