'use client'
import { useRouter } from "next/navigation" // Changed from redirect
import { useState, ChangeEvent, FormEvent } from "react"

type RegisterType = {
  username: string
  password: string
  email: string
}

function Registerpage() {
  const router = useRouter() // Initialize the router instance
  
  const [register, setRegister] = useState<RegisterType>({
    username: '',
    password: '',
    email: ''
  })
  
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<boolean>(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setRegister((prev) => ({
      ...prev,
      [name]: value
    }))
  }

  async function Registerfunction(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      const response = await fetch("http://localhost:8001/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(register)
      })

      const data = await response.json()
      
      // Handles 400, 409, 500 error status codes from backend
      if (!response.ok) {
        throw new Error(data.message || "Something went wrong")
      }

      // If response is OK, check the custom success flag
      if (data.success) {
        setSuccess(true)
        setRegister({ username: '', password: '', email: '' }) // Only reset form on success
        
        // Use router.push for seamless client-side navigation
        router.push("/auth/login") 
      } else {
        // Fallback catch if status code was 200 but success flag is false
        console.log(data.message)
        setError(data.message || "Registration failed")
      }
     
    } catch (err: any) {
      setError(err.message || "Failed to connect to the server")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950 px-4 antialiased">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 shadow-xl backdrop-blur-sm">
        
        {/* Header */}
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
            Create an account
          </h1>
          <p className="text-sm text-zinc-400">
            Enter your details below to get started
          </p>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400 border border-red-500/20">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-400 border border-emerald-500/20">
            Registration successful! Redirecting...
          </div>
        )}

        {/* Form */}
        <form onSubmit={Registerfunction} className="space-y-4">
          
          {/* Username Field */}
          <div className="space-y-1.5">
            <label htmlFor="username" className="text-sm font-medium text-zinc-300">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              value={register.username}
              onChange={handleChange}
              placeholder="johndoe"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700"
            />
          </div>

          {/* Email Field */}
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm font-medium text-zinc-300">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={register.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm font-medium text-zinc-300">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              value={register.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-zinc-700 focus:ring-1 focus:ring-zinc-700"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-900 shadow transition hover:bg-zinc-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-500 disabled:pointer-events-none disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin text-zinc-900" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Creating account...
              </span>
            ) : (
              "Sign up"
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-zinc-500">
          Already have an account?{" "}
          <a href="/auth/login" className="font-medium text-zinc-400 hover:text-zinc-300 underline underline-offset-4">
            Sign in
          </a>
        </p>

      </div>
    </div>
  )
}

export default Registerpage 
