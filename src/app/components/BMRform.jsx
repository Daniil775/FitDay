"use client";

import { useState } from "react";
import { calcBmr } from "../utils/calcBMR";
import { getMeals } from "../utils/getMeals";

export default function SDKform() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const [menu, setMenu] = useState(null);

  function handleSubmit() {
    const data = {
      age,
      gender,
      weight,
      height,
    };



    const calories = calcBmr(data);

    const mealPlan = getMeals(calories);

    setMenu(mealPlan);

    console.log(calories);
    console.log(mealPlan);


    fetch("/api/tme", {
      method: "POST",
      body: JSON.stringify({data}),
    })
      .then(res=>res.json())
      .then(data=>console.log(data))

  }

  return (
    <div className="page">
      <div className="card">
        <h1>User Information</h1>

        <div className="input-group">
          <label>Age</label>
          <input
            type="number"
            placeholder="18"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label>Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="">Select gender</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>

        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="175"
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
          />
        </div>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="70"
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
          />
        </div>

        <button onClick={handleSubmit} className="btn">
          Calculate
        </button>

        {menu && (
          <div className="menu">

            <h2>🍳 Завтрак</h2>

            {menu.breakfast.map((food) => (
              <p key={food.dish}>
                {food.dish} — {food.kcal} ккал
              </p>
            ))}

            <h2>🍲 Обед</h2>

            {menu.lunch.map((food) => (
              <p key={food.dish}>
                {food.dish} — {food.kcal} ккал
              </p>
            ))}

            <h2>🌙 Ужин</h2>

            {menu.dinner.map((food) => (
              <p key={food.dish}>
                {food.dish} — {food.kcal} ккал
              </p>
            ))}

          </div>
        )}
      </div>
    </div>
  );
}