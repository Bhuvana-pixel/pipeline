import React, { useState } from "react";

export default function App() {
  const [workout, setWorkout] = useState({ name: "", duration: "", calories: "" });
  const [workouts, setWorkouts] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (workout.name && workout.duration && workout.calories) {
      setWorkouts([...workouts, workout]);
      setWorkout({ name: "", duration: "", calories: "" });
    }
  };

  const totalDuration = workouts.reduce((sum, w) => sum + Number(w.duration), 0);
  const totalCalories = workouts.reduce((sum, w) => sum + Number(w.calories), 0);

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", padding: "20px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>🏋️‍♀️ FitTrack</h1>

      {/* Workout Form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Workout Name"
          value={workout.name}
          onChange={(e) => setWorkout({ ...workout, name: e.target.value })}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <input
          type="number"
          placeholder="Duration (mins)"
          value={workout.duration}
          onChange={(e) => setWorkout({ ...workout, duration: e.target.value })}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <input
          type="number"
          placeholder="Calories Burned"
          value={workout.calories}
          onChange={(e) => setWorkout({ ...workout, calories: e.target.value })}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button type="submit" style={{ padding: "10px", background: "#007bff", color: "white", border: "none", borderRadius: "5px" }}>
          Add Workout
        </button>
      </form>

      {/* Workout List */}
      <div style={{ marginTop: "30px" }}>
        <h2>Workout List</h2>
        {workouts.length === 0 ? (
          <p>No workouts yet!</p>
        ) : (
          <ul style={{ listStyle: "none", padding: 0 }}>
            {workouts.map((w, index) => (
              <li key={index} style={{ background: "#0c0303ff", marginBottom: "10px", padding: "10px", borderRadius: "5px" }}>
                <strong>{w.name}</strong> – {w.duration} mins, {w.calories} cal
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Summary */}
      <div style={{ marginTop: "30px", background: "#010701ff", padding: "15px", borderRadius: "8px" }}>
        <h2>Summary</h2>
        <p>Total Workouts: {workouts.length}</p>
        <p>Total Duration: {totalDuration} mins</p>
        <p>Total Calories: {totalCalories} cal</p>
      </div>
    </div>
  );
}
