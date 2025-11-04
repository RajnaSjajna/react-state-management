import { useState } from "react";
import "./App.css";
import ExampleComponent from "./components/ExampleComponents";

function App() {
  const [mode, setMode] = useState("light");

  const [user, setUser] = useState({
    firstName: "Megan",
    lastName: "Hawkins",
    hasPets: false,
    age: 33,
  });

  //console.log("Our isDarkMode state value is:", isDarkMode);
  const { firstName, lastName, age, hasPets } = user;

  // const handleDarkMode = () => {
  //   console.log("Dark Mode!");
  //   setIsDarkMode(true);
  //   console.log(isDarkMode);
  // };

  // const handleLightMode = () => {
  //   console.log("Light Mode!");
  //   setIsDarkMode(false);
  // };

  const handleMode = (modeValue) => {
    console.log(modeValue);
    setMode(modeValue);
  };

  return (
    <div className={mode}>
      <h1>Hello world!</h1>

      <h3>Storing an Object Practice</h3>
      <p>
        Hello, my name is {firstName} {lastName}, I am {age} years old, and{" "}
        {hasPets ? "I have pets" : "I don't have pets"}.
      </p>
      <button onClick={() => handleMode("neon")}>Dark Mode </button>
      <button onClick={() => handleMode("light")}>Light Mode </button>

      <h3>Add cats example</h3>

      <ExampleComponent />
      
    </div>
  );
}

export default App;
