import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config(); 

const app = express();
app.use(express.json());

const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;
const PORT = process.env.PORT || 5000;

// Transporter configuration
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587, 
  secure: false,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

// Health check endpoint
app.get("/", (req, res) => {
  res.send("✅ Email API is live and ready!");
});

// Send email endpoint
app.post("/api/send-email", async (req, res) => {
  const { to, subject, message } = req.body;

  if (!to || !subject || !message) {
    return res.status(400).json({ error: "All fields (to, subject, message) are required." });
  }

  try {
    await transporter.sendMail({
      from: `"JeancyTech Mailer" <${EMAIL_USER}>`,
      to,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>${subject}</h2>
          <p>${message}</p>
          <hr/>
          <p style="font-size: 12px; color: gray;">© ${new Date().getFullYear()} JeancyTech</p>
        </div>
      `,
    });

    res.status(200).json({ success: true, message: "✅ Email sent successfully!" });
  } catch (err) {
    console.error("Email send error:", err.message);
    res.status(500).json({ success: false, error: "Failed to send email" });
  }
});

// Start server
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
