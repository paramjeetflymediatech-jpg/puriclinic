import { NextResponse } from 'next/server';
import { Contact } from '@/lib/models';
import { verifyTurnstileToken } from '@/lib/turnstile';
import {
  createMailTransporter,
  getClinicFromAddress,
  getNotificationRecipients,
} from '@/lib/mail';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, phone, email, message, turnstileToken } = body;

    const turnstileCheck = await verifyTurnstileToken(turnstileToken, request);
    if (!turnstileCheck.success) {
      return NextResponse.json(
        { error: turnstileCheck.error },
        { status: 400 }
      );
    }

    // Basic validation
    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: 'Name, phone, and message are required fields.' },
        { status: 400 }
      );
    }

    const contact = await Contact.create({
      name,
      phone,
      email,
      message,
    });

    // --- Send Email Notification ---
    try {
      const transporter = createMailTransporter();
      const recipients = getNotificationRecipients('CONTACT_RECEIVERS');
      const from = getClinicFromAddress();

      if (transporter && from) {
        if (recipients.length > 0) {
          const mailOptions = {
            from,
            to: recipients,
            subject: `New Contact Inquiry - ${name}`,
            html: `
              <h3>New Contact Message</h3>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Email:</strong> ${email || 'N/A'}</p>
              <p><strong>Message:</strong> ${message}</p>
            `,
          };
          await transporter.sendMail(mailOptions);
        } else {
          console.warn('No contact notification recipients configured; skipped admin email.');
        }

        if (email) {
          const user_mailOptions = {
            from,
            to: email,
            subject: `Thanks for contacting us! `,
            html: `
              <h3>Thanks for contacting us!</h3>
              <p>Dear ${name}</p> 
              <p>Thank you for reaching out to us. We have received your message and appreciate you considering Puri Clinic for your healthcare needs.</p>
              <p>Our team will review your message and get back to you as soon as possible, typically within 24-48 business hours.</p>
              <p>In the meantime, you can learn more about our services and expertise on our website.</p>
              <p>We look forward to assisting you!</p>
              <p>Best regards,</p>
              <p>PuriSkinClinic Team</p>
              <hr />
              <h3>Your Contact Message</h3>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Email:</strong> ${email || 'N/A'}</p>
              <p><strong>Message:</strong> ${message}</p>
            `,
          };
          await transporter.sendMail(user_mailOptions);
        }

        console.log('Contact notification email sent successfully.');
      } else {
        console.warn('Mail credentials or sender not provided; skipped sending email.');
      }
    } catch (emailError) {
      console.warn('Failed to send contact email. Contact saved in DB.', emailError);
    }

    return NextResponse.json({ success: true, id: contact.id }, { status: 201 });
  } catch (error) {
    console.error('Error creating contact message:', error);
    return NextResponse.json(
      { error: 'Failed to send message.' },
      { status: 500 }
    );
  }
}
