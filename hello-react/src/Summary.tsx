import React from "react";

interface SummaryProps {
  counter: number;
}

const Summary = ({ counter }: SummaryProps) => {
  return (
    <div>
      <p>Counter: {counter}</p>
    </div>
  );
};

export default Summary;
