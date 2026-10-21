import nodemailer from "nodemailer";
import envConfig from "./envConfig";

const user = envConfig.gmailUser;
const pass = envConfig.gmailAppPassword;

if (!user || !pass) {
  throw new Error("Missing Gmail SMTP environment variables");
}

export const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user,
    pass,
  },
});