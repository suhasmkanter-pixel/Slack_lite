"use client";

import React, { useState } from "react";
import LoginComponent from "@/components/login";
import RegisterComponent from "@/components/register";
interface AuthpageProps {
  leftImageSrc?: string;
  leftImageAlt?: string;
}

export default function Authpage({
  leftImageSrc = "images.jpg",
  leftImageAlt = "Authentication visual banner",
}: AuthpageProps) {
  const [login, setlogin] = useState<boolean>(true);


  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-gray-50">
      {/* Left Side: Photo & Visual Context */}
      <div className="relative hidden md:flex flex-col justify-between bg-slate-900 text-white overflow-hidden">
        <img
          src={leftImageSrc}
          alt={leftImageAlt}
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="relative z-10 p-8 bg-linear-to-t from-slate-950/80 via-slate-950/30 to-transparent h-full flex flex-col justify-between">
          <span className="text-sm font-semibold tracking-wider uppercase text-slate-200">
            Workspace Access
          </span>

          <div className="max-w-md space-y-2">
            <h1 className="text-3xl font-bold leading-tight">
              {login ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm text-slate-300">
              {login
                ? "Sign in to access your dashboard, projects, and active sessions."
                : "Register with your username, email, and password to get started."}
            </p>
          </div>
        </div>
      </div>

      {/* Right Side: Toggle + Active Form Component */}
      <div className="flex flex-col justify-center items-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Active View */}
          {login ? <LoginComponent onSwitchToRegister={()=>setlogin(()=>!login)} loginVal={login} /> : <RegisterComponent onSwitchToLogin={()=>setlogin(()=>!login)} loginVal={login} />}
        </div>
      </div>
    </div>
  );
}