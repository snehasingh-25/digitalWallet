import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import InputBox from "../components/InputBox";
import Button from "../components/Button";
import BottomWarning from "../components/BottomWarning";
import api from "../api";

const Signin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  return (
    <div className="bg-background min-h-screen flex items-center justify-center">
      <div className="bg-surface rounded-2xl shadow-xl px-10 py-6 text-center">
        <div className="space-y-6">
          <div className="space-y-2">
            <Heading label="Sign in" />
            <SubHeading label="Enter your credentials to sign in" />
          </div>

          <div className="space-y-4">
            <InputBox
              label="Email"
              type="email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputBox
              label="Password"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button
            onClick={async () => {
              const response = await api.post("/user/signin", { email, password });
              localStorage.setItem("token", response.data.token);
              navigate("/dashboard");
            }}
          >
            Sign In
          </Button>

          <BottomWarning
            label="Don't have an account?"
            buttonText="Sign up"
            to="/signup"
          />
        </div>
      </div>
    </div>
  );
};

export default Signin;
