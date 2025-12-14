import { useState } from "react";

function FoodComponent() {
  const [food, setFood] = useState(["Pizza", "Burger", "Pasta", "Sushi"]);

  const handleAddFood = () => {
    const newFood = document.querySelector("input").value;
    //setFood([...food, newFood]);
    setFood((prevFood) => [...prevFood, newFood]);
    document.querySelector("input").value = "";
  };
  const handleRemoveFood = (indexToRemove) => {
   setFood(food.filter((element, index) => index !== indexToRemove));
  };

  return (
    <div>
      <h2>Food Component</h2>
      <p>This is the Food Component content.</p>
      <ul>
        {food.map((food, index) => (
          <li key={index} onClick={() => handleRemoveFood(index)}>{food}</li>
        ))}
      </ul>

      <input type="text" placeholder="Enter food" />
      <br />
      <button onClick={handleAddFood}>Add food</button>
    </div>
  );
}

export default FoodComponent;
