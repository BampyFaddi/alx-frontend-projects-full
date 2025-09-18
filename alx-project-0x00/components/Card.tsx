// components/Card.tsx
import React from "react";
import { CardProps } from "../interfaces";
import Pill from "./Pill";

const Card: React.FC<CardProps> = ({ title, description, image, rating }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 w-full sm:w-64 flex flex-col">
      <img
        src={image}
        alt={title}
        className="w-full h-40 object-cover rounded-lg mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <p className="text-sm text-gray-600 flex-grow">{description}</p>
      <div className="mt-3">
        <Pill rating={rating} />
      </div>
    </div>
  );
};

export default Card;
