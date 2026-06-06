import {NextRequest, NextResponse} from 'next/server';
import {Resend} from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {name, email, message} = body;

  if (!name || !email || !message) {
    return NextResponse.json({success: false, error: 'Missing fields'}, {status: 400});
  }

  const {error} = await resend.emails.send({
    from: 'okna@oknacek.cz',
    to: process.env.CONTACT_EMAIL!,
    subject: `Nová zpráva od ${name}`,
    text: `Od: ${name} <${email}>\n\n${message}`,
  });

  if (error) {
    return NextResponse.json({success: false, error: 'Send failed'}, {status: 500});
  }

  return NextResponse.json({success: true});
}
