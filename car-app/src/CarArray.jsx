import { useState } from "react";

function CarArray() {
  const [cars, setCars] = useState([
    {
      id: 1,
      brand: "Toyota",
      model: "Corolla",
      year: 2020,
    },
    {
      id: 2,
      brand: "Honda",
      model: "Civic",
      year: 2019,
    },
    {
      id: 3,
      brand: "Ford",
      model: "Focus",
      year: 2018,
    },
  ]);

  const handleRemoveCar = (idToRemove) => {
    setCars(cars.filter((car) => car.id !== idToRemove));
  };

  const handleAddCar = () => {
    const brand = document.querySelector("#brand").value;
    const model = document.querySelector("#model").value;
    const year = parseInt(document.querySelector("#year").value);

    const newCar = {
      id: Date.now(),
      brand: brand,
      model: model,
      year: year,
    };

    console.log(newCar);
    setCars((prevCars) => [...prevCars, newCar]);

    document.querySelector("#brand").value = "";
    document.querySelector("#model").value = "";
    document.querySelector("#year").value = "";
  };

  return (
    <div>
      <h1>Our cool cars</h1>
      <input type="text" placeholder="Enter brand" id="brand" /> <br />
      <input type="text" placeholder="Enter model" id="model" />
      <br />
      <input type="number" placeholder="Enter year" id="year" />
      <br />
      <button onClick={handleAddCar}>Add car</button>
      <ul>
        {cars.map((car) => (
          <li key={car.id}>
            {car.brand} {car.model} from {car.year}
            <button onClick={() => handleRemoveCar(car.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CarArray;
