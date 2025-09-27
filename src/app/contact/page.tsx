"use client";
import React from "react";
import Image from "next/image";

const Contact = () => {
  return (
    <section className="p-10 grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h2 className="text-3xl font-bold text-purple-700 mb-4">Contact Us</h2>
        <p className="text-gray-700 mb-6">
          Ready to start your digital journey with NextWeb? Let’s collaborate
          and bring your ideas to life.
        </p>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded-lg"
          />
          <textarea
            placeholder="Your Message"
            className="w-full p-3 border rounded-lg"
            rows={4}
          ></textarea>
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700"
          >
            Send Message
          </button>
        </form>
      </div>
      <div className="flex justify-center">
        <Image
          src="/contact.jpg"
          alt="Contact NextWeb"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default Contact;
