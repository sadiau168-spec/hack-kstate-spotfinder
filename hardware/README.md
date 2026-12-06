
# Hardware Module

This folder contains the ESP32 firmware and sensor configuration for Smart Study-Spot Finder.

## Components

- ESP32 development board
- HC-SR04 ultrasonic sensor
- KY-037 sound sensor
- Jumper wires
- Breadboard
- USB cable

## Responsibilities

- Detect seat occupancy.
- Measure ambient sound levels.
- Prepare seat status data.
- Send sensor readings to the backend.

## Data Format

Every seat uses the agreed six-field JSON schema.

See `esp32_seat_sensor.ino` for the firmware.
