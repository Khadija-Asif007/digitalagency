"use client";
import React from "react";
import Image from "next/image";

const Services = () => {
  return (
    <section className="p-10">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Our Services</h2>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Image
            src="/web.jpg"
            alt="Web Design"
            width={600}
            height={400}
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold">Web Design</h3>
          <p className="text-gray-600 mt-2">
            Crafting stunning and user-friendly website designs tailored to your
            brand.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Image
            src="/wd.jpg"
            alt="Web Development"
            width={600}
            height={400}
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold">Web Development</h3>
          <p className="text-gray-600 mt-2">
            Building high-performance, scalable, and secure web applications.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Image
            src="/seo.jpg"
            alt="SEO"
            width={600}
            height={400}
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold">SEO Optimization</h3>
          <p className="text-gray-600 mt-2">
            Enhancing your online visibility with smart SEO strategies.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <Image
            src="/bd.jpg"
            alt="Branding"
            width={600}
            height={400}
            className="rounded-lg mb-4"
          />
          <h3 className="text-xl font-semibold">Branding</h3>
          <p className="text-gray-600 mt-2">
            Creating unique and memorable brand identities that stand out.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;
