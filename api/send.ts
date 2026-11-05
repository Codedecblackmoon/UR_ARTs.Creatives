// api/send.ts
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);
const emailAddress = process.env.EMAIL_ADDRESS || "";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message, phone, service, budget } = req.body ?? {};

  // basic validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  if (!emailAddress) {
    console.error('EMAIL_ADDRESS env var is not set');
    return res.status(500).json({ error: 'Server misconfigured' });
  }

  // keep header-bound values on a single line
  const safeName = String(name).replace(/[\r\n]+/g, ' ').trim();

  try {
    const { data, error } = await resend.emails.send({
      from: 'UR_ARTs.Creative <onboarding@resend.dev>', // swap once your domain is verified
      to: [emailAddress],
      replyTo: email,
      subject: `New message from ${safeName}${service ? ` – ${service}` : ''}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || 'N/A'}`,
        `Service: ${service || 'N/A'}`,
        `Budget: ${budget || 'N/A'}`,
        '',
        'Message:',
        message,
      ].join('\n'),
    });

    if (error) {
      console.error('Resend error:', error);
      return res.status(400).json({ error: 'Failed to send email' });
    }

    return res.status(200).json({ success: true, id: data?.id });
  } catch (err) {
    console.error('Server error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}