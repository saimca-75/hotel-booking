import React, { useState } from "react";
import "./App.css";

const floors = {
  1: Array.from({ length: 10 }, (_, i) => 101 + i),
  2: Array.from({ length: 10 }, (_, i) => 201 + i),
  3: Array.from({ length: 10 }, (_, i) => 301 + i),
  4: Array.from({ length: 10 }, (_, i) => 401 + i),
  5: Array.from({ length: 10 }, (_, i) => 501 + i),
  6: Array.from({ length: 10 }, (_, i) => 601 + i),
  7: Array.from({ length: 10 }, (_, i) => 701 + i),
  8: Array.from({ length: 10 }, (_, i) => 801 + i),
  9: Array.from({ length: 10 }, (_, i) => 901 + i),
  10: Array.from({ length: 7 }, (_, i) => 1001 + i),
};

function App() {
  const [occupied, setOccupied] = useState(new Set());
  const [selected, setSelected] = useState([]);
  const [input, setInput] = useState("");
  const [travelTime, setTravelTime] = useState(0);

  const getFloor = (room) => Math.floor(room / 100);
  const getPos = (room) => room % 100;

  const distance = (a, b) => {
    return (
      Math.abs(getFloor(a) - getFloor(b)) * 2 +
      Math.abs(getPos(a) - getPos(b))
    );
  };

  const calculateCost = (group) => {
    let max = 0;
    for (let i = 0; i < group.length; i++) {
      for (let j = i + 1; j < group.length; j++) {
        max = Math.max(max, distance(group[i], group[j]));
      }
    }
    return max;
  };

  const bookRooms = () => {
    const k = parseInt(input);
    if (!k || k > 5) return alert("Max 5 rooms allowed");

    let bestGroup = null;
    let bestCost = Infinity;

    // ✅ STEP 1: SAME FLOOR PRIORITY
    for (let floor in floors) {
      let available = floors[floor].filter((r) => !occupied.has(r));

      if (available.length >= k) {
        for (let i = 0; i <= available.length - k; i++) {
          let group = available.slice(i, i + k);
          let cost = calculateCost(group);

          if (cost < bestCost) {
            bestCost = cost;
            bestGroup = group;
          }
        }
      }
    }

    // ✅ STEP 2: CROSS FLOOR
    if (!bestGroup) {
      let all = [];

      for (let floor in floors) {
        for (let r of floors[floor]) {
          if (!occupied.has(r)) all.push(r);
        }
      }

      if (all.length < k) return alert("Not enough rooms");

      all.sort((a, b) => a - b);

      for (let i = 0; i <= all.length - k; i++) {
        let group = all.slice(i, i + k);
        let cost = calculateCost(group);

        if (cost < bestCost) {
          bestCost = cost;
          bestGroup = group;
        }
      }
    }

    if (!bestGroup) return alert("No rooms available");

    const newOcc = new Set(occupied);
    bestGroup.forEach((r) => newOcc.add(r));

    setOccupied(newOcc);
    setSelected(bestGroup);
    setTravelTime(bestCost);
  };

  const reset = () => {
    setOccupied(new Set());
    setSelected([]);
    setTravelTime(0);
  };

  const randomize = () => {
    let newOcc = new Set();

    for (let floor in floors) {
      for (let r of floors[floor]) {
        if (Math.random() < 0.4) newOcc.add(r);
      }
    }

    setOccupied(newOcc);
    setSelected([]);
    setTravelTime(0);
  };

  return (
    <div className="container">
      <h2>Hotel Room Booking</h2>

      <div className="controls">
        <input
          type="number"
          placeholder="No of Rooms"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={bookRooms}>Book</button>
        <button onClick={reset}>Reset</button>
        <button onClick={randomize}>Random</button>
      </div>

      {/* Legend */}
      <div className="legend">
        <span className="box available"></span> Available
        <span className="box occupied"></span> Occupied
        <span className="box selected"></span> Selected
      </div>

      <div className="hotel">
        {Object.keys(floors).map((floor) => (
          <div key={floor} className="floor">
            <div className="floor-label">Floor {floor}</div>

            {floors[floor].map((room) => (
              <div
                key={room}
                className={`room 
                  ${occupied.has(room) ? "occupied" : ""}
                  ${selected.includes(room) ? "selected" : ""}
                `}
              >
                {room}
              </div>
            ))}
          </div>
        ))}
      </div>

      <h3>Selected Rooms: {selected.join(", ")}</h3>
      <h3>Total Travel Time: {travelTime} mins</h3>
    </div>
  );
}

export default App;