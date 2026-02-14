# Gravity Meter Dashboard Project Setup

## Overview
This project displays a web dashboard with a "Gravity Meter" that represents soil moisture. As moisture decreases, an icon "falls". Clicking "Water" resets the icon and sends a command to an ESP32 to activate a pump.

## Setup Instructions

### 1. ESP32 Hardware Setup
1. Open `esp32_sketch.ino` in the Arduino IDE.
2. Edit lines 4 and 5 to update your `ssid` and `password`.
3. Connect your ESP32 via USB and upload the sketch.
4. Note the IP address in the Serial Monitor (e.g., `192.168.1.50`).

### 2. Dashboard Setup
1. Open `script.js` in a text editor (VS Code, Notepad, etc.).
2. Update line 7 with your ESP32's IP address: `const ESP32_IP = 'http://192.168.1.50';`.
3. Save the file.

### 3. Usage
1. Open `index.html` in your web browser.
2. The icon will slowly move down as simulated moisture decreases.
3. Click "RESTORE GRAVITY (WATER)" to reset the meter and trigger the pump.

## Troubleshooting
- If the browser blocks the connection to the ESP32 (CORS error), try running the browser with CORS disabled for testing, or serve the `index.html` via a local server (e.g., Python `http.server` or Live Server in VS Code).
