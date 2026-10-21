import { render } from '@react-email/render';
import VerificationEmail from '../../emails/VerificationEmail';
import { transporter } from '@/lib/mailer';
import envConfig from '@/lib/envConfig';

export async function sendVerificationEmail(
    email: string,
    username: string,
    verifyCode: string
) {
  try {
    const html = await render(
      VerificationEmail({username, verifyCode})
    );

    await transporter.sendMail({
      from: {
        name: "MeetKind",
        address: envConfig.gmailUser,
      },
      to: email,
      subject: "MeetKind Verification Code",
      html,
    });

    console.log("Verification email sent");
    return { success: true, message: "verification email sent successfully."};
  } catch (error) {
    console.error('Error sending verification email:', error);
    return { success: false, message: "Failed to send verification email."};
  }
}