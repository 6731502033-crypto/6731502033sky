const icon = document.getElementById('gravity-icon');
const waterBtn = document.getElementById('water-btn');
const statusMsg = document.getElementById('status-message');

// Configuration
const DRYING_SPEED_MS = 1000; // How often moisture decreases
const DRYING_AMOUNT = 2;      // Amount (0-100) to decrease per tick
const ESP32_IP = 'http://192.168.4.1'; // Replace with your ESP32's actual IP address

// State
let moistureLevel = 100; // 100 = wet (top), 0 = dry (bottom)

// Initialize
updateUI();

// Simulation Loop: Soil dries over time (Gravity pulls icon down)
setInterval(() => {
    if (moistureLevel > 0) {
        moistureLevel -= DRYING_AMOUNT;
        if (moistureLevel < 0) moistureLevel = 0;
        updateUI();
    }
}, DRYING_SPEED_MS);

// Interaction: Water the plant
waterBtn.addEventListener('click', () => {
    waterPlant();
    triggerESP32();
});

function waterPlant() {
    moistureLevel = 100;
    updateUI();
    statusMsg.innerText = "Watering...";
    statusMsg.style.color = "#00f2ff";
    
    // Reset status message after a delay
    setTimeout(() => {
        statusMsg.innerText = "System Ready";
        statusMsg.style.color = "rgba(255, 255, 255, 0.5)";
    }, 2000);
}

function updateUI() {
    // Map moisture (0-100) to top position (100%-0%)
    // 100% moisture = 0% top (top of container)
    // 0% moisture = 90% top (bottom of container, accounting for icon size)
    
    const maxTop = 85; // Keep icon inside container (adjust based on icon size)
    const topPosition = maxTop - (moistureLevel / 100 * maxTop);
    
    icon.style.top = `${topPosition}%`;
    
    // Change opacity or color based on level?
    if (moistureLevel < 30) {
        icon.style.filter = "grayscale(100%) drop-shadow(0 0 5px #ff0055)";
    } else {
        icon.style.filter = "drop-shadow(0 0 10px #00f2ff)";
    }
}

async function triggerESP32() {
    try {
        console.log(`Sending command to ${ESP32_IP}/water`);
        // Note: This might fail with CORS if not handled on ESP32 or using specific browser settings.
        // For simple ESP32 web servers, often 'no-cors' mode is needed if just triggering an action.
        const response = await fetch(`${ESP32_IP}/water`, { 
            method: 'GET',
            mode: 'no-cors' 
        });
        console.log("ESP32 Triggered");
    } catch (error) {
        console.error("Failed to connect to ESP32:", error);
        statusMsg.innerText = "ESP32 Connection Failed (Check IP in script.js)";
        statusMsg.style.color = "#ff0055";
    }
}
