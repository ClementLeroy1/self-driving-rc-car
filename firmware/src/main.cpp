#include <Arduino.h>

// Built-in LED on ESP32 DevKit boards
constexpr uint8_t LED_PIN = 2;
constexpr uint32_t BLINK_INTERVAL_MS = 500;

void setup() {
  Serial.begin(115200);
  pinMode(LED_PIN, OUTPUT);
  Serial.println("Blink started");
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(BLINK_INTERVAL_MS);
  digitalWrite(LED_PIN, LOW);
  delay(BLINK_INTERVAL_MS);
}
