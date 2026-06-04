'use client'
import Navbar from "@/components/navbar";
import { useAuthStore } from "@/store/authstore";
import { useEffect, useState } from "react";



export default function HomePage(){

  const isAuthenticated = useAuthStore((state)=>state.isAuthenticated)
  const checkAuth = useAuthStore((state)=>state.checkAuth)
  useEffect(()=>{
checkAuth()
  },[checkAuth])

  return (
    <div>
    <Navbar />
      <div className="p-4">
        <p>Status: {isAuthenticated ? "✅ Logged In" : "❌ Logged Out"}</p>
      </div>
    </div>
  )
}