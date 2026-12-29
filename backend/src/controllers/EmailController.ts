import type { Request, Response } from "express";
import nodemailer from "nodemailer";
import { supabase } from "../utils/supabase";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export const sendInvite = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, workspaceId, workspaceName, inviterName } = req.body;

    if (!email || !workspaceId) {
      res.status(400).json({ message: "Email and workspaceId are required." });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();
    const displayWorkspace = workspaceName || "a workspace";

    // 1. Check if the invited user already exists in your Supabase `users` table
    const { data: existingUser, error: dbError } = await supabase
      .from("users")
      .select("id, email")
      .eq("email", normalizedEmail)
      .maybeSingle();

    if (dbError) {
      console.error("Supabase lookup error:", dbError);
      res.status(500).json({ message: "Failed to verify user status." });
      return;
    }

    const isExistingUser = Boolean(existingUser);

    // 2. Build the appropriate link & email content
    const actionLink = isExistingUser
      ? `${process.env.FRONTEND_URL}/invite?workspaceId=${workspaceId}&email=${encodeURIComponent(normalizedEmail)}`
      : `${process.env.FRONTEND_URL}/auth?mode=register&workspaceId=${workspaceId}&email=${encodeURIComponent(normalizedEmail)}`;

    const subject = isExistingUser
      ? `You've been invited to join ${displayWorkspace}`
      : `You've been invited to join ${displayWorkspace} — Create your account`;

    const bodyMessage = isExistingUser
      ? `<p>${inviterName ? `<strong>${inviterName}</strong> has` : "You have been"} invited you to collaborate in <strong>${displayWorkspace}</strong>.</p>
         <p>Click the button below to accept the invitation and join the workspace:</p>`
      : `<p>${inviterName ? `<strong>${inviterName}</strong> has` : "You have been"} invited you to collaborate in <strong>${displayWorkspace}</strong>.</p>
         <p>It looks like you don't have an account yet. Please register first to accept your invitation and join the workspace:</p>`;

    const buttonLabel = isExistingUser ? "Accept Invite" : "Register & Join Workspace";

    // 3. Send the email
    await transporter.sendMail({
      from: `"Workspace App" <${process.env.GMAIL_USER}>`,
      to: normalizedEmail,
      subject,
      html: `
        <div style="font-family: sans-serif; line-height: 1.5; max-width: 500px;">
          <h2>Workspace Invitation</h2>
          ${bodyMessage}
          <a 
            href="${actionLink}" 
            style="display: inline-block; padding: 10px 20px; background-color: #2563eb; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold;"
          >
            ${buttonLabel}
          </a>
          <p style="margin-top: 20px; font-size: 12px; color: #666;">
            Or copy and paste this link into your browser:<br />
            ${actionLink}
          </p>
        </div>
      `,
    });

    res.status(200).json({
      message: isExistingUser
        ? "Invitation email sent to existing user!"
        : "Registration & invite email sent to new user!",
      userExists: isExistingUser,
    });
  } catch (error) {
    console.error("Error sending invite email:", error);
    res.status(500).json({ message: "Failed to send invitation email." });
  }
};
