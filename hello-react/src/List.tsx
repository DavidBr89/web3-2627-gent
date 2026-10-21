import React from "react";
import ListItem from "./ListItem";

const cars = [
  { id: 1, name: "Opel" },
  { id: 2, name: "Volkswagen" },
  { id: 3, name: "Audi" },
];

const List = () => {
  return (
    <div>
      {/* <p>{cars[0].name}</p> */}
      <ul>
        {cars.map((c) => (
          <ListItem key={c.id} name={c.name} />
        ))}
      </ul>
    </div>
  );
};

export default List;
