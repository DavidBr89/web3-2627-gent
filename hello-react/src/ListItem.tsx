import React from "react";

interface LisItemProps {
  name: string;
}

const ListItem = ({ name }: LisItemProps) => {
  return <li>{name}</li>;
};

export default ListItem;
