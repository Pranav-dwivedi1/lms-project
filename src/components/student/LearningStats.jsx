import React from "react";
import { FaBookOpen, FaClock, FaAward } from "react-icons/fa";

const stats = [
  {
    title: "Courses",
    value: 8,
    icon: <FaBookOpen />,
  },
  {
    title: "Hours Learned",
    value: 42,
    icon: <FaClock />,
  },
  {
    title: "Certificates",
    value: 3,
    icon: <FaAward />,
  },
];

const LearningStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {stats.map((item, index) => (
        <div
          key={index}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-slate-400">{item.title}</p>

              <h2 className="text-3xl font-bold text-white mt-2">
                {item.value}
              </h2>
            </div>

            <div className="text-3xl text-indigo-400">
              {item.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LearningStats;