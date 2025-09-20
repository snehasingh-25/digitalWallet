import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../api"; // Using the same api instance as Signin

import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import InputBox from "../components/InputBox";
import Button from "../components/Button";

const SendMoney = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const name = searchParams.get("name");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleTransfer = async () => {
    if (!amount || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }
    try {
      setLoading(true);
      await api.post(
        "/account/transfer",
        { to: id, amount: Number(amount) },
        { headers: { Authorization: "Bearer " + localStorage.getItem("token") } }
      );
      alert(`₹${amount} sent to ${name} successfully!`);
      setAmount("");
      navigate("/dashboard"); // Optional: go back to dashboard after transfer
    } catch (err) {
      console.error("Transfer failed:", err);
      alert("Transfer failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen flex items-center justify-center">
      <div className="bg-surface rounded-2xl shadow-xl px-10 py-8 text-center w-96 space-y-6">
        {/* Title */}
        <div className="space-y-2">
          <Heading label="Send Money" />
          <SubHeading label={`Transfer funds to ${name || "User"}`} />
        </div>

        {/* Receiver Info */}
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-onahau-500 flex items-center justify-center">
            <span className="text-2xl text-white">
              {name ? name[0].toUpperCase() : "?"}
            </span>
          </div>
          <h3 className="text-xl font-semibold">{name || "Guest"}</h3>
        </div>

        {/* Amount Input */}
        <InputBox
          label="Amount (in ₹)"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {/* Transfer Button */}
        <Button onClick={handleTransfer} disabled={loading}>
          {loading ? "Processing..." : "Initiate Transfer"}
        </Button>
      </div>
    </div>
  );
};

export default SendMoney;
