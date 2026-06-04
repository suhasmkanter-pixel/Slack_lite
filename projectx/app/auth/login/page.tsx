'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation' // 👈 Removed broken redirect import
import { useAuthStore } from '@/store/authstore'

type Usestatetypes = {
    password: string,
    email: string
}

function Loginpage() {
    const route = useRouter()
    
    // 1. Extract states and the checkAuth action from Zustand
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
    const isAuthLoading = useAuthStore((state) => state.isAuthLoading) // 👈 Pull global loading state
    const checkAuth = useAuthStore((state) => state.checkAuth)

    const [Error, SetError] = useState<string | boolean | null>(false)
    const [SubmitLoading, SetSubmitLoading] = useState<boolean>(false) // Renamed to avoid naming collision
    const [userDetails, SetUserdetails] = useState<Usestatetypes>({
        password: "",
        email: ""
    })

    async function handleSubmit() {
        SetSubmitLoading(true)
        SetError(false)
        try {
            const response = await fetch("http://localhost:8001/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userDetails),
                credentials: "include"
            })
            
            const data = await response.json()

            if (!response.ok) {
                SetError(data.message || "Something Error is present")
                SetUserdetails({ email: "", password: "" })
                return 
            }

            // 2. Refresh global store state instantly after logging in
            await checkAuth()

        } catch (error: any) {
            SetError(`There is Something Error is prese ${error.message}`)
        } finally {
            SetSubmitLoading(false)
        }
    }
    // 3. Keep the redirect guard listening for changes
    useEffect(() => {
        if (!isAuthLoading && isAuthenticated) {
            route.push('/chat')
        }
    }, [isAuthenticated, isAuthLoading, route])

    // 4. CRITICAL: Show a fullscreen loading screen first while the store verifies the cookie
    console.log(isAuthLoading,isAuthenticated)
    if (isAuthLoading || isAuthenticated) {
        return (
            <div className='w-screen h-screen flex flex-col justify-center items-center bg-zinc-950 text-zinc-50'>
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-emerald-500 mb-4"></div>
                <p className="text-zinc-400 text-sm tracking-wide">checking session...</p>
            </div>
        )
    }
    // 5. This form only mounts if the user is verified to be logged out
    return (
        <div className='w-screen h-screen flex justify-center items-center bg-zinc-950 text-zinc-50 font-sans'>
            <div className='w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl p-8 shadow-2xl'>
                <h1 className='text-center font-bold text-3xl tracking-tight mb-8'>Login</h1>

                {/* Status Messages */}
                <div className='mb-4 min-h-6 text-sm text-center'>
                    {SubmitLoading && (
                        <p className='text-amber-400 font-medium animate-pulse'>
                            Logging you in... Please wait.
                        </p>
                    )}
                    {Error && (
                        <p className='text-rose-500 font-medium bg-rose-500/10 py-2 px-3 rounded border border-rose-500/20'>
                            {Error}
                        </p>
                    )}
                </div>

                <div className='space-y-5'>
                    <div className='flex flex-col gap-1.5'>
                        <label className='text-sm font-medium text-zinc-400' htmlFor="email">Email</label>
                        <input
                            className='bg-zinc-800 border border-zinc-700 rounded-lg px-3.5 py-2 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all'
                            name='email'
                            value={userDetails.email}
                            onChange={(e) => SetUserdetails({ ...userDetails, [e.target.name]: e.target.value })}
                            id='email'
                            type="text"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div className='flex flex-col gap-1.5'>
                        <label className='text-sm font-medium text-zinc-400' htmlFor="password">Password</label>
                        <input
                            className='bg-zinc-800 border border-zinc-700 rounded-lg px-3.5 py-2 text-zinc-100 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all'
                            name='password'
                            value={userDetails.password}
                            onChange={(e) => SetUserdetails({ ...userDetails, [e.target.name]: e.target.value })}
                            id='password'
                            type="password"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        onClick={() => handleSubmit()}
                        disabled={!(userDetails && userDetails.email && userDetails.password) || SubmitLoading}
                        className='w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:border-zinc-700 disabled:cursor-not-allowed text-white font-medium py-2.5 px-4 rounded-lg border border-transparent transition-colors mt-2 shadow-sm'
                    >
                        {SubmitLoading ? "Signing in..." : "Sign in"}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Loginpage
