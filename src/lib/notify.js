// Small helpers around sileo toasts so every part of the site shows them the same way.
import { sileo } from "sileo";

const EMAIL = "rana.anurag2003@gmail.com";

export const toastSent = () =>
  sileo.success({ title: "Message sent!", description: "Thanks for reaching out. I'll reply within 24 hours." });

export const toastSendFailed = () =>
  sileo.error({ title: "Couldn't send", description: `Please email me directly at ${EMAIL}.` });

export const toastResume = () =>
  sileo.info({ title: "Downloading resume", description: "Anurag_Rana_Resume.pdf" });

/** Copies my email to the clipboard and confirms with a toast (the mailto link still opens). */
export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    sileo.success({ title: "Email copied", description: EMAIL });
  } catch {
    sileo.info({ title: "Email me", description: EMAIL });
  }
};
