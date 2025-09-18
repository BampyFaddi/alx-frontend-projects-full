// pages/landing.tsx
import React from "react";
import Layout from "../components/Layout";

const Landing: React.FC = () => {
  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-4">Welcome to the Landing Page</h1>
      <p className="text-lg text-gray-300">
        This is the landing page of our Airbnb clone project.
      </p>
    </Layout>
  );
};

export default Landing;
