"use client";
import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <section className="p-10 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-3xl font-bold text-purple-700 mb-4">About Us</h2>
        <p className="text-gray-700 leading-relaxed">
          At NextWeb, we are passionate about building sleek, functional, and
          innovative websites. Our team of designers, developers, and marketers
          work together to create unique digital experiences for clients across
          the globe.
        </p>
      </div>
      <div className="flex justify-center">
        <Image
          src="/about.jpg"
          alt="About NextWeb"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default About;
