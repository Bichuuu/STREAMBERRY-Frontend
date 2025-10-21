
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
} from "firebase/auth";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { firebaseAuth } from "../utils/firebase-config";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleSignIn = async () => {
    try {
      const { email, password } = formValues;
      await createUserWithEmailAndPassword(firebaseAuth, email, password);
    } catch (error) {
      console.log(error);
    }
  };

  onAuthStateChanged(firebaseAuth, (currentUser) => {
    if (currentUser) navigate("/home");
  });

  return (
    <div className="w-full h-screen grid grid-rows-[15vh_85vh]">
      <Header login />
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="flex flex-col gap-4 text-center text-2xl text-white">
          <h1 className="px-[25rem] text-4xl font-bold">
            Unlimited movies, TV shows and more.
          </h1>
          <h4>Watch anywhere. Cancel anytime.</h4>
          <h6 className="text-base">
            Ready to watch? Enter your email to create or restart membership.
          </h6>
        </div>

        <div
          className={`grid w-[60%] ${
            showPassword ? "grid-cols-2" : "grid-cols-[2fr_1fr]"
          }`}
        >
          <input
            className="bg-white text-black p-6 text-lg border border-black focus:outline-none"
            type="email"
            placeholder="Email address"
            onChange={(e) =>
              setFormValues({
                ...formValues,
                [e.target.name]: e.target.value,
              })
            }
            name="email"
            value={formValues.email}
          />
          {showPassword && (
            <input
              className="bg-white text-black p-6 text-lg border border-black focus:outline-none"
              type="password"
              placeholder="Password"
              onChange={(e) =>
                setFormValues({
                  ...formValues,
                  [e.target.name]: e.target.value,
                })
              }
              name="password"
              value={formValues.password}
            />
          )}
          {!showPassword && (
            <button
              onClick={() => setShowPassword(true)}
              className="bg-[#e50914] text-white font-bold text-[1.05rem] px-4 py-2 cursor-pointer border-none"
            >
              Get Started
            </button>
          )}
        </div>

        {showPassword && (
          <button
            onClick={handleSignIn}
            className="bg-[#e50914] text-white font-bold text-[1.05rem] px-4 py-2 rounded cursor-pointer border-none"
          >
            Sign Up
          </button>
        )}
      </div>
    </div>
  );
}

export default Register;
