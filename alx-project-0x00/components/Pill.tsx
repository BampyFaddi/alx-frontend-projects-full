// components/Pill.tsx
import React from "react";
import { PillProps } from "../interfaces";

const Pill: React.FC<PillProps> = ({ rating }) => {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        backgroundColor: "#f0f0f0",
        borderRadius: "20px",
        padding: "4px 10px",
        fontSize: "0.9rem",
      }}
    >
      <img
        src="/assets/images/star.png"
        alt="star"
        style={{ width: "16px", marginRight: "4px" }}
      />
      {rating.toFixed(1)}
    </span>
  );
};

export default Pill;
