# Hotel Room Reservation System

## 🚀 Overview
This project is a hotel room reservation system that automatically assigns rooms to minimize travel time between them.

## 🏨 Problem Constraints
- Total Rooms: 97
- Floors 1–9: 10 rooms each
- Floor 10: 7 rooms
- Max booking: 5 rooms per user

## ⏱ Travel Time Rules
- Horizontal: 1 min per room
- Vertical: 2 min per floor

## 🧠 Approach
- Priority given to same-floor booking
- If not possible, cross-floor selection is used
- Rooms are selected to minimize maximum distance between them

## ⚙️ Algorithm
1. Check each floor for available rooms
2. Use sliding window to find optimal grouping
3. If not available, combine all floors
4. Minimize travel time using distance function

## 📊 Complexity
- Time: O(n log n + n*k)
- Space: O(n)

## ✨ Features
- Dynamic room booking
- Travel time calculation
- Visualization of rooms
- Random occupancy generator
- Reset functionality

## 🌐 Live Demo
(Add your Vercel link here)

## 💻 Tech Stack
- React.js
- JavaScript
- CSS
