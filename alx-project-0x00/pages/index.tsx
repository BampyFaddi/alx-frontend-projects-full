// pages/index.tsx
import React from "react";
import Layout from "../components/Layout";
import Card from "../components/Card";

const HomePage: React.FC = () => {
  const listings = [
    {
      title: "Cozy House",
      description: "A lovely 2-bedroom house with a garden.",
      image: "/assets/images/house.png",
      rating: 4.7,
    },
    {
      title: "Beachfront Villa",
      description: "Luxury villa with ocean view.",
      image: "/assets/images/house.png",
      rating: 4.9,
    },
  ];

  return (
    <Layout>
      <div className="flex flex-col items-center px-4">
        <h1 className="text-3xl font-bold mb-6 text-gray-100 text-center">
          Airbnb Application Clone
        </h1>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((item, index) => (
            <Card key={index} {...item} />
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
