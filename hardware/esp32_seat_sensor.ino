
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// Configure your own Wi-Fi and API endpoint locally.
const char* WIFI_SSID = "YOUR_WIFI_NAME";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";
const char* API_URL = "YOUR_API_URL";

const int TRIG_PIN = 5;
const int ECHO_PIN = 18;
const int SOUND_PIN = 34;

const char* SEAT_ID = "HALE-201";

bool isOccupied = false;
const bool hasOutlet = true;
const bool outletInUse = false;

int noiseDb = 0;
int occupiedReadings = 0;

float readDistance() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);

  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  long duration = pulseIn(ECHO_PIN, HIGH, 30000);

  if (duration == 0) return -1;

  return duration * 0.0343 / 2;
}

void setup() {
  Serial.begin(115200);

  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);

  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.println("Connecting to WiFi...");
  }

  Serial.println("WiFi connected");
}

void loop() {
  float distance = readDistance();

  if (distance > 0 && distance < 60) {
    occupiedReadings++;
  } else if (distance >= 60) {
    occupiedReadings = 0;
    isOccupied = false;
  }

  if (occupiedReadings >= 3) {
    isOccupied = true;
  }

  // KY-037 analog reading.
  int soundRaw = analogRead(SOUND_PIN);

  // Relative sound index, NOT calibrated dB.
  noiseDb = map(soundRaw, 0, 4095, 30, 90);

  Serial.print("Seat: ");
  Serial.println(SEAT_ID);

  Serial.print("Occupied: ");
  Serial.println(isOccupied);

  Serial.print("Relative sound index: ");
  Serial.println(noiseDb);

  delay(2000);
}
