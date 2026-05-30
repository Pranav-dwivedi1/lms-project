import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

const RatingSection = () => {
  const [rating, setRating] = useState(0);

  return (
    <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800">
      <h2 className="text-xl font-bold text-white mb-4">
        Rate This Course
      </h2>

      <div className="flex gap-2 mb-4">
        {[1, 2, 3, 4, 5].map((star) => (
          <FaStar
            key={star}
            onClick={() => setRating(star)}
            className={`cursor-pointer text-3xl transition-all ${
              rating >= star
                ? "text-yellow-400"
                : "text-slate-600"
            }`}
          />
        ))}
      </div>

      <textarea
        placeholder="Write your review..."
        className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-white outline-none"
        rows="4"
      ></textarea>

      <button className="mt-4 bg-indigo-500 hover:bg-indigo-600 transition-all px-6 py-3 rounded-2xl text-white font-semibold">
        Submit Review
      </button>
    </div>
  );
};

export default RatingSection;