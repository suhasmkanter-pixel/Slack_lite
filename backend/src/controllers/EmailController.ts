import type  { Request, Response } from "express";
import nodemailer from "nodemailer";

// Configure the Nodemailer transporter once
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export const sendInvite = async (req: Request, res: Response): Promise<void> => {
  try {
    // Extract the invited user's email and workspace info from the request body
    const { email, workspaceId, workspaceName, inviterName } = req.body;

    // Basic validation
    if (!email || !workspaceId) {
      res.status(400).json({ message: "Email and workspaceId are required." });
      return;
    }

    // Create an invite link pointing to your Next.js frontend
    const inviteLink = `${process.env.FRONTEND_URL}/invite?workspaceId=${workspaceId}&email=${encodeURIComponent(email)}`;
    const displayWorkspace = workspaceName || "a workspace";

    // Send the email
    await transporter.sendMail({
      from: `"Workspace App" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: `You've been invited to join ${displayWorkspace}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.5; max-width: 500px;">
          <h2>Workspace Invitation</h2>
          <p>${inviterName ? `<strong>${inviterName}</strong> has` : "You have been"} invited you to collaborate in <strong>${displayWorkspace}</strong>.</p>
          <p>Click the button below to accept the invitation and join:</p>
          <a 
            href="${inviteLink}" 
            style="display: inline-block; padding: 10px 20px; background-color: #2563eb; color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold;"
          >
            Join Workspace
          </a>
          <p style="margin-top: 20px; font-size: 12px; color: #666;">
            Or copy and paste this link into your browser:<br />
            ${inviteLink}
          </p>
        </div>
      `,
    });

    res.status(200).json({ message: "Invitation email sent successfully!" });
  } catch (error) {
    console.error("Error sending invite email:", error);
    res.status(500).json({ message: "Failed to send invitation email." });
  }
};
