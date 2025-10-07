'use client';

import { useState } from "react";
import { calculateNights } from "@/utils/dateUtils";
import { calculateTotalPrice, getPriceBreakdown } from "@/utils/priceCalculator";

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);

  const nights = calculateNights(checkIn, checkOut);
  const total = calculateTotalPrice(price, nights);
  const priceBreakdown = getPriceBreakdown(price, nights);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
      <div className="mb-4">
        <span className="text-2xl font-bold">${price}</span>
        <span className="text-gray-600"> night</span>
      </div>

      {/* Date Pickers */}
      <div className="border border-gray-300 rounded-xl overflow-hidden mb-4">
        <div className="grid grid-cols-2 border-b border-gray-300">
          <div className="p-3 border-r border-gray-300">
            <label className="block text-xs font-semibold text-gray-800 mb-1">CHECK-IN</label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full text-sm focus:outline-none"
            />
          </div>
          <div className="p-3">
            <label className="block text-xs font-semibold text-gray-800 mb-1">CHECKOUT</label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="w-full text-sm focus:outline-none"
            />
          </div>
        </div>
        
        <div className="p-3">
          <label className="block text-xs font-semibold text-gray-800 mb-1">GUESTS</label>
          <select
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="w-full text-sm focus:outline-none"
          >
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? 'guest' : 'guests'}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Reserve Button */}
      <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-xl font-semibold text-sm mb-4 transition-colors">
        Reserve now
      </button>

      {/* Price Breakdown */}
      {nights > 0 && (
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="underline">${price} × {nights} nights</span>
            <span>${priceBreakdown.subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span className="underline">Cleaning fee</span>
            <span>${priceBreakdown.cleaningFee}</span>
          </div>
          <div className="flex justify-between">
            <span className="underline">Service fee</span>
            <span>${priceBreakdown.serviceFee}</span>
          </div>
          <div className="border-t border-gray-300 pt-3 flex justify-between font-semibold text-base">
            <span>Total</span>
            <span>${priceBreakdown.total}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingSection;