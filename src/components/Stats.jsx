import React, { useEffect, useState } from "react";

const statsData = [
  { number: 60000, label: "Students Successfully Guided", icon: "🎓" },
  { number: 600, label: "Global Education Partners", icon: "🌐" },
  { number: 18, label: "Years of Experience", icon: "🕒" },
  { number: 25, label: "Certified Migration Experts", icon: "✈️" },
  { number: 45, label: "Branches Across Nepal", icon: "🏢" },
];

const Stats = () => {
  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((count, idx) => {
          const target = statsData[idx].number;
          const increment = Math.ceil(target / 200); 
          if (count < target) {
            return Math.min(count + increment, target);
          }
          return count;
        })
      );
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="stats">
      <div className="stats-container">
        {statsData.map((item, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{item.icon}</div>
            <h3>{counts[index].toLocaleString()}</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
