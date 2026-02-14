#include <WiFi.h>
#include <WebServer.h>

// Replace with your network credentials
const char* ssid = "YOUR_SSID";
const char* password = "YOUR_PASSWORD";

// Create WebServer object on port 80
WebServer server(80);

// GPIO Pin for the Pump or LED (Built-in LED is usually 2)
const int PUMP_PIN = 2; 

void setup() {
  Serial.begin(115200);
  pinMode(PUMP_PIN, OUTPUT);
  digitalWrite(PUMP_PIN, LOW); // Ensure it's off initially

  // Connect to Wi-Fi
  Serial.print("Connecting to ");
  Serial.println(ssid);
  WiFi.begin(ssid, password);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("");
  Serial.println("WiFi connected.");
  Serial.println("IP address: ");
  Serial.println(WiFi.localIP());

  // Define routes
  server.on("/", handleRoot);
  server.on("/water", handleWater);
  server.enableCORS(true); // Enable CORS for web dashboard access

  server.begin();
  Serial.println("HTTP server started");
}

void loop() {
  server.handleClient();
}

void handleRoot() {
  server.send(200, "text/plain", "Gravity Meter ESP32 Server Ready");
}

void handleWater() {
  Serial.println("Water command received");
  
  // Turn ON the pump/LED
  digitalWrite(PUMP_PIN, HIGH);
  
  // Send response immediately so browser doesn't hang
  server.send(200, "text/plain", "Watering...");
  
  // Keep it on for a short duration (e.g., 2 seconds) then turn off
  // Note: specific delay here blocks the loop, but for simple tasks it's okay.
  // For better non-blocking, use millis().
  delay(2000); 
  
  digitalWrite(PUMP_PIN, LOW);
  Serial.println("Pump turned OFF");
}
