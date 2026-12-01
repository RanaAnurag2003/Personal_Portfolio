// Sends contact messages through EmailJS (https://www.emailjs.com) straight from the browser.
// Keys come from .env.local (VITE_EMAILJS_*). The public key is safe to expose; no Gmail password lives here.
import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID; // message to me
const AUTOREPLY_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID; // optional: confirmation to sender
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const isEmailConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

/** Sends { name, email, message } to me, then a confirmation to the sender (if that template is set). */
export async function sendContactMessage({ name, email, message }) {
  if (!isEmailConfigured) throw new Error("Email service is not configured yet.");
  const params = {
    from_name: name || "Portfolio visitor",
    from_email: email,
    reply_to: email,
    message: message || "(No message: sent from the Get in Touch box)",
    to_name: "Anurag Rana",
    time: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" }),
  };
  await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY });
  if (AUTOREPLY_TEMPLATE_ID) {
    await emailjs.send(SERVICE_ID, AUTOREPLY_TEMPLATE_ID, params, { publicKey: PUBLIC_KEY });
  }
}
