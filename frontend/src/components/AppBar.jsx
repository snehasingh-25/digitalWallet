import React from "react";
import { useNavigate } from "react-router-dom";
import wallet from "/wallet.png";
import Button from "./Button";

const AppBar = ({ firstName = "" }) => {
  const navigate = useNavigate();
  const initial = firstName?.charAt(0)?.toUpperCase() || "?";

  function handleProfileClick() {
    navigate("/profile");
  }

  return (
    <nav className="flex items-center justify-between w-[98%] p-3 bg-surface rounded-xl shadow-md mx-auto my-2">
      {/* Left Logo / App Name */}
      <div className="flex items-center gap-2">
        <img
          src={wallet}
          alt="Wallet Logo"
          className="w-[40px] h-[40px] rounded-full"
        />
        <span className="text-lg font-semibold text-text-primary">
          Digital Wallet
        </span>
      </div>

      {/* Right User Info */}
      <div className="flex items-center gap-4">
        <span className="text-text-primary font-extrabold text-xl">{firstName || "Guest"}</span>
        <Button
          onClick={handleProfileClick}
          variant="secondary"
          size="icon"
        >
          {initial}
        </Button>

      </div>
    </nav>
  );
};

export default AppBar;
