"use client";
import Image from "next/image";
import React from "react";

const ContactPage = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl">
        <Image
          src="https://upload.wikimedia.org/wikipedia/commons/d/d3/Bill_Gates_2017.jpg"
          alt="Contact Bill Gates"
          width={500}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4">Contact</h1>
        <p className="text-lg text-gray-700">
          While Bill Gates may not be directly reachable, you can learn more about his initiatives at{" "}
          <a href="https://www.gatesfoundation.org" className="text-blue-600 underline">
            Gates Foundation
          </a>.
        </p>
      </div>
    </section>
  );
};

export default ContactPage;
