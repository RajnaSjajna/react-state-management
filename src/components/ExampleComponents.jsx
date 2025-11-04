import { useState } from "react";

const ExampleComponent = () => {
  const [cats, setCats] = useState([
    { name: "Myshka", breed: "Ragdoll" },
    { name: "Malta", breed: "Turkish Angora" },
  ]);

  const addCat = (newCat) => {
    const newCatsArray = [...cats, newCat];
    setCats(newCatsArray);
  };

  return (
    <div>
      <button
        onClick={() => addCat({ name: "Calcifer", breed: "Orange Tabby" })}
      >
        Add Cat
      </button>

      <ul>
        {cats.map((cat, idx) => (
          <li key={idx}>{cat.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default ExampleComponent;
