import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // Use true for port 465, false for port 587
  auth: {
    user: process.env.APP_USER,
    pass: process.env.APP_PASS,
  },
});

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  trustedOrigins: [process.env.API_URL || "http://localhost:3000"],
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
      },
      phone: {
        type: "string",
        required: false,
      },
      status: {
        type: "string",
        required: false,
        defaultValue: "active",
      },
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    requireEmailVerification: true,
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
     sendVerificationEmail: async ({ user, url, token }, request) => {
      try{
        const verificationUrl = `${process.env.API_URL}/auth/verify-email?token=${token}`;

      const info = await transporter.sendMail({
        from: '"SkillBridge" <support@skillbridge.com>',
        to: user.email,
        subject: "Verify your SkillBridge account",
        html: `
        <!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Verify Email</title>
</head>

<body style="margin:0;padding:0;background:#f6f9fc;font-family:Arial,Helvetica,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f6f9fc;padding:40px 0;">
<tr>
<td align="center">

<table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:10px;padding:40px;box-shadow:0 4px 10px rgba(0,0,0,0.05);">

<!-- Logo -->
<tr>
<td align="center" style="padding-bottom:25px;">
<h1 style="margin:0;color:#2563eb;font-size:28px;">SkillBridge</h1>
</td>
</tr>

<!-- Title -->
<tr>
<td>
<h2 style="margin:0;color:#111;font-size:22px;">
Verify your email address
</h2>

<p style="margin-top:10px;color:#555;font-size:15px;line-height:1.6;">
Hi ${user.name || "there"},
<br/><br/>
Welcome to <strong>SkillBridge</strong>.  
Please confirm your email address to activate your account and start exploring our platform.
</p>
</td>
</tr>

<!-- Button -->
<tr>
<td align="center" style="padding:35px 0;">
<a href="${verificationUrl}"
style="
background:#2563eb;
color:#ffffff;
text-decoration:none;
padding:14px 30px;
border-radius:6px;
font-size:16px;
font-weight:bold;
display:inline-block;
">
Verify Email
</a>
</td>
</tr>

<!-- Fallback -->
<tr>
<td>
<p style="color:#555;font-size:14px;">
If the button above doesn’t work, copy and paste this link into your browser:
</p>

<p style="font-size:13px;color:#2563eb;word-break:break-all;">
${verificationUrl}
</p>
</td>
</tr>

<!-- Security -->
<tr>
<td style="padding-top:20px;">
<p style="font-size:13px;color:#777;line-height:1.6;">
This verification link will expire in <strong>24 hours</strong>.  
If you did not create an account on SkillBridge, you can safely ignore this email.
</p>
</td>
</tr>

<!-- Divider -->
<tr>
<td style="padding-top:30px;border-top:1px solid #eee;">
</td>
</tr>

<!-- Footer -->
<tr>
<td align="center" style="padding-top:20px;">

<p style="font-size:13px;color:#666;">
Need help? Contact us at 
<a href="mailto:support@skillbridge.com" style="color:#2563eb;text-decoration:none;">
support@skillbridge.com
</a>
</p>

<p style="font-size:12px;color:#999;margin-top:10px;">
© ${new Date().getFullYear()} SkillBridge. All rights reserved.
</p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>`,
      });

      console.log("Message sent:", info.messageId);
      }catch(error){
        console.error("Error sending verification email:", error);
      }
    },
  },
  socialProviders: {
        google: { 
            prompt: "select_account consent", 
            accessType: "offline",
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
        }, 
    },
});
