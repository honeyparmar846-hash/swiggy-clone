import React from "react";

export default function OrderPage() {
  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-lg rounded-xl mt-6">

      <h2 className="text-xl font-bold">Your Order</h2>
      <p className="text-gray-600 text-sm">Pizza Palace • 30 mins</p>

      <hr className="my-3" />

      {/* Status */}
      <p className="font-semibold mb-2">Status</p>
      <ul className="text-gray-700 space-y-1">
        <li>✔ Order Confirmed</li>
        <li>✔ Preparing Food</li>
        <li className="text-orange-500 animate-pulse">● On the Way</li>
      </ul>

      <hr className="my-3" />

      {/* Items */}
      <p className="font-semibold mb-2">Items</p>
      <div className="text-gray-700">
        <p>Margherita Pizza × 1 — ₹199</p>
        <p>Cold Drink × 1 — ₹40</p>
      </div>

      <hr className="my-3" />

      {/* Total */}
      <div className="flex justify-between font-bold text-lg">
        <p>Total</p>
        <p>₹239</p>
      </div>

      <button className="w-full bg-orange-500 text-white p-3 rounded-lg mt-4">
        Track Order
      </button>

    </div>
  );
}
