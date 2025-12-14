import { useState } from "react";

function MyComponent() {
  const [count, setCount] = useState(0);

  const incrementCount = () => {
    setCount((prevCount) => prevCount + 1);
    setCount((prevCount) => prevCount + 2);
    //update 

    //updater function
    // setCount((prevCount) => prevCount + 1);
    // setCount((prevCount) => prevCount + 1);
  };
  const decrementCount = () => {
    setCount(count - 1);
  };
  const resetCount = () => {
    setCount(0);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={incrementCount}>Increment</button>
      <button onClick={decrementCount}>Decrement</button>
      <button onClick={resetCount}>Reset</button>
    </div>
  );
}
export default MyComponent;
