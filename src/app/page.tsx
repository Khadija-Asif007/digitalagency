"use client";
import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <section className="p-10 text-center">
      <h2 className="text-4xl font-bold text-purple-700 mb-6">
        Welcome to NextWeb
      </h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        NextWeb is a modern digital agency helping brands grow with web
        development, UI/UX design, and online strategy.
      </p>
      <div className="mt-8 flex justify-center">
        <Image
  src="/home.jpg"
  alt="NextWeb Agency"
  width={800}
  height={500}
/>

          
        
      </div>
    </section>
  );
};

export default Home;
