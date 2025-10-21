
import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/logo.png";
import { Globe } from 'lucide-react';

export default function Header(props) {
  const navigate = useNavigate();
  return (
    <header className="flex items-center justify-between px-16 ">
      <div className="logo">
        <img src={logo} alt="logo" className="h-56" />
      </div>
      <button
        onClick={() => navigate(props.login ? "/login" : "/signup")}
        className="px-4 py-2 bg-red-600 text-white text-[1.07rem] rounded cursor-pointer border-none" >
        {props.login ? "Log In" : "Sign In"}
      </button>
    </header>
  );
}
