import React from "react";

export default function Contact() {
  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-md p-6">
      <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Name" className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"/>
        <input type="email" placeholder="Email" className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"/>
        <textarea placeholder="Message" className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-400"/>
        <button className="bg-pink-600 text-white py-2 rounded-md hover:bg-pink-700 transition">Send Message</button>
      </form>
    </div>
  );
}
