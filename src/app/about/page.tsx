"use client";
import Image from "next/image";
import React from "react";

const AboutPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/0/0f/Bill_Gates_2023.jpg"
          alt="About Bill Gates"
          width={500}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4">About Bill Gates</h1>
        <p className="text-lg text-gray-700">
          Bill Gates is known as one of the most influential figures in technology. He co-founded Microsoft and has dedicated his life to philanthropy through the Bill & Melinda Gates Foundation.
        </p>
      </div>
    </section>
  );
};

export default AboutPage;
