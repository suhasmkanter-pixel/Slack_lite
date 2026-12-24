import { supabase } from '../utils/supabase.js';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
dotenv.config();
const jwtSecret = process.env.JWT_SECRET;
export async function Register(req, res) {
    const username = req.body.username?.trim();
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;
    console.log(username, email, password, "Hi hello");
    if (!username || !email || !password) {
        res.status(400).json({
            message: "Username, email, and password are required.",
        });
        return;
    }
    if (password.length < 6) {
        res.status(400).json({
            message: "Password must be at least 6 characters long.",
        });
        return;
    }
    try {
        const { data: existingUser, error: lookupError } = await supabase
            .from("users")
            .select("id")
            .eq("email", email)
            .maybeSingle();
        if (lookupError) {
            console.error("Error checking existing user:", lookupError);
            res.status(500).json({ message: "Failed to check existing email." });
            return;
        }
        if (existingUser) {
            res.status(409).json({ message: "Email is already registered." });
            return;
        }
        const passwordHash = await bcrypt.hash(password, 12);
        // 3. Save user to Supabase ("users" table)
        const { data: createdUser, error: insertError } = await supabase
            .from("users")
            .insert([
            {
                username,
                email,
                password_hash: passwordHash,
            },
        ])
            .select("id, username, email, created_at")
            .single();
        if (insertError) {
            if (insertError.code === "23505") {
                res.status(409).json({ message: "Email is already registered." });
                return;
            }
            console.error("Error inserting user:", insertError);
            res.status(500).json({ message: "Failed to register user." });
            return;
        }
        res.status(201).json({
            message: "User registered successfully.",
            user: createdUser,
        });
    }
    catch (err) {
        console.error("Unexpected registration error:", err);
        res.status(500).json({ message: "Internal server error." });
    }
}
export async function Login(req, res) {
    const email = req.body.email?.trim().toLowerCase();
    const password = req.body.password;
    console.log(email, password, "Email,Password");
    // 1. Validate inputs
    if (!email || !password) {
        res.status(400).json({
            message: "Email and password are required.",
        });
        return;
    }
    try {
        // 2. Fetch user by email including password_hash for comparison
        const { data: user, error: lookupError } = await supabase
            .from("users")
            .select("id, username, email, password_hash, created_at")
            .eq("email", email)
            .maybeSingle();
        if (lookupError) {
            console.error("Error fetching user during login:", lookupError);
            res.status(500).json({ message: "Failed to verify credentials." });
            return;
        }
        // 3. Check password against stored bcrypt hash
        // Note: Keep error message generic so attackers cannot enumerate emails
        const isPasswordValid = user
            ? await bcrypt.compare(password, user.password_hash)
            : false;
        if (!user || !isPasswordValid) {
            res.status(401).json({ message: "Invalid email or password." });
            return;
        }
        // 4. Optional: Sign a JWT token (or set an HttpOnly cookie)
        const token = jwtSecret
            ? jwt.sign({ sub: user.id, email: user.email, username: user.username }, jwtSecret, { expiresIn: "7d" })
            : undefined;
        // 5. Never return password_hash in the response
        const { password_hash: _omitted, ...safeUser } = user;
        res.status(200).json({
            message: "Login successful.",
            ...(token ? { token } : {}),
            user: safeUser,
        });
    }
    catch (err) {
        console.error("Unexpected login error:", err);
        res.status(500).json({ message: "Internal server error." });
    }
}
//# sourceMappingURL=authController.js.map