import React, { useState, type Dispatch, type SetStateAction } from "react";

interface CounterProps {
  //   counter: number;
  setCounter: Dispatch<SetStateAction<number>>;
}

const Counter = ({ setCounter }: CounterProps) => {
  // Hooks
  const [favorites, setFavorites] = useState<number[]>([]);
  //   const [student, setStudent] = useState({
  //     id: 0,
  //     fName: "",
  //     lName: "",
  //     address: { street: "" },
  //   });x

  //   Logica

  //   const handleFavorite = () => {
  //     setFavorites((prevFavorites) => [...prevFavorites, counter]);
  //     // setStudent({ ...student, address: { ...student.address }, fName: "Jane" });
  //   };

  return (
    <div>
      <p>{favorites.join(", ")}</p>
      <button
        onClick={() => {
          setCounter((prevCounter) => prevCounter + 1);
          setCounter((prevCounter) => prevCounter + 1);
          setCounter((prevCounter) => prevCounter + 1);
          //   console.log(counter);
        }}>
        Verhoog
      </button>
      {/* <button onClick={handleFavorite}>Toevoegen aan favorieten</button> */}
    </div>
  );
};

export default Counter;
