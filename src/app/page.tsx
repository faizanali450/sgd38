"use client";
import Image from "next/image";


const HomePage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-3xl">
        <img
          src="bill.jpg"
          alt="Bill Gates"
          width={500}
          height={500}
          className="rounded-xl mb-6 mx-auto"
        />
        <h1 className="text-4xl font-bold mb-4">Bill Gates</h1>
        <p className="text-lg text-gray-700">
          Welcome to a simple website dedicated to Bill Gates — philanthropist, innovator, and co-founder of Microsoft.
        </p>
      </div>
    </main>
  )
};

export default HomePage;