import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      error: "All fields are required",
    });
  }

  try {
    await resend.emails.send({
      from: "Portfolio <portfolio@updates.ganeshsalunkhe.in>",
      to: "iamganeshsalunkhe@gmail.com",
      subject: `New Message from ${name}`,
      text: `From: ${email}\n\n${message}`,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}
