# Hack K-State SpotFinder

### Find your perfect study spot before you even enter the library.

Smart Study-Spot Finder is an IoT-powered platform that helps
students find available library seats using real-time occupancy,
power outlet availability, and noise-level information.

## The Problem

Students waste time walking around libraries searching for
available seats, charging outlets, and quiet study spaces.

## Our Solution

We combine ESP32 sensors, a real-time database, and an
interactive web dashboard to show students where they can study.

## Architecture

ESP32 Sensors
      |
      v
Supabase Database
      |
      v
Supabase Realtime
      |
      v
React Dashboard
      |
      v
Interactive Library Floor Map

## Hardware Bill of Materials

- ESP32 development board
- HC-SR04 ultrasonic distance sensor
- KY-037 sound sensor
- Jumper wires
- Breadboard
- USB power cable

## Technology Stack

- React
- Vite
- Tailwind CSS
- JavaScript
- Supabase
- PostgreSQL
- Arduino C++
- ESP32

## Main Features

- Live seat availability
- Interactive library floor map
- Free power outlet filter
- Quiet-zone filter
- Occupancy statistics
- Smart seat recommendations
- Sensor-based updates

## Quick Start

### Frontend

```bash
cd frontend
npm install
npm run dev
```bash
cd backend
npm install
node simulate_seats.js
Team Structure
- Hardware: ESP32 and sensors
- Backend: Database and simulator
- Frontend: Dashboard and user interface
- Documentation: Architecture and demo documentation
Project Status
Development in progress.
License
MIT
