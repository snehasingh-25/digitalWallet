import React from "react";

const Balance = ({ value }) => {
  const balance = typeof value === "number" ? value.toFixed(2) : "0.00";

  return (
    <div className="bg-surface shadow-sm rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-primary mb-2">Your Balance</h2>
      <span className="text-2xl font-bold text-primary block">
        ₹{balance}
      </span>
    </div>
  );
};

export default Balance;
