import { Resend } from 'resend';

// Initialize with the API key you provided
const resend = new Resend('re_bq6UHtYj_KPwFQhw1QeEKSRfMBPzjWKa5');

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { name, phone, details } = req.body;

  if (!name || !phone || !details) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const data = await resend.emails.send({
      from: 'Sand & Brick <onboarding@resend.dev>', // Resend's free tier sending address
      to: 'anurag200610@gmail.com', // Your email destination
      reply_to: 'anurag200610@gmail.com', 
      subject: `New Lead: ${name} is interested in a project!`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; background-color: #f9f9f9; border-radius: 8px;">
            <h2 style="color: #333;">New Construction Inquiry</h2>
            <p style="font-size: 16px;"><strong>Name:</strong> ${name}</p>
            <p style="font-size: 16px;"><strong>Phone:</strong> ${phone}</p>
            <div style="background: white; padding: 15px; border-radius: 5px; margin-top: 20px; border: 1px solid #eee;">
                <h3 style="margin-top: 0; color: #555;">Project Details:</h3>
                <p style="white-space: pre-wrap; font-size: 15px;">${details}</p>
            </div>
            <p style="color: #888; font-size: 12px; margin-top: 30px;">Sent securely via your Website.</p>
        </div>
      `,
    });

    // Return success to the frontend
    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ message: 'Failed to send email', error: error.message });
  }
}
