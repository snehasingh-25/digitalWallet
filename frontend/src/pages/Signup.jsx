import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import InputBox from "../components/InputBox";
import Button from "../components/Button";
import BottomWarning from "../components/BottomWarning";
import api from "../api";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  return (
    <div className="bg-background min-h-screen flex items-center justify-center">
      <div className="bg-surface rounded-2xl shadow-xl px-8 py-4 text-center">
        <div className="space-y-4">
          <div className="space-y-2">
            <Heading label="Sign up" />
            <SubHeading label="Create your account to get started" />
          </div>

          <div className="space-y-3">
            <InputBox
              label="Name"
              onChange={(e) => setFirstName(e.target.value)}
            />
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
              const response = await api.post("/user/signup", {
                firstName,
                email,
                password,
              });
              localStorage.setItem("token", response.data.token);
              navigate("/dashboard");
            }}
          >
            Sign Up
          </Button>

          <BottomWarning
            label="Already have an account?"
            buttonText="Sign in"
            to="/signin"
          />
        </div>
      </div>
    </div>
  );
};

export default Signup;
