import { render } from "@react-email/render";
import PasswordResetEmail from "../../emails/PasswordResetEmail";
import { transporter } from "@/lib/mailer";
import envConfig from "@/lib/envConfig";

export async function sendPasswordResetEmail(
    email: string,
    id: string,
    username: string,
    token: string,
) {
    try {
        const html = await render(
            PasswordResetEmail({id, username, token})
        );
      
        await transporter.sendMail({
            from: {
                name: "MeetKind",
                address: envConfig.gmailUser,
            },
            to: email,
            subject: 'meetkind Password Reset Code',
            html
        });

        console.log("Password reset email sent");
        return { success: true, message: "Password reset email sent successfully."};
    } catch (error) {
        console.log("Error sending password reset email: ", error);
        return { success: false, message: "Failed to send password reset email." };
    }
}