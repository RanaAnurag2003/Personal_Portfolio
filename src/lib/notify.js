// Small helpers around sileo toasts so every part of the site shows them the same way.
import { sileo } from "sileo";

const EMAIL = "abhishekkr7613@gmail.com";

export const toastSent = () =>
  sileo.success({ title: "Message sent!", description: "Thanks for reaching out. I'll reply within 24 hours." });

export const toastSendFailed = () =>
  sileo.error({ title: "Couldn't send", description: `Please email me directly at ${EMAIL}.` });

export const toastResume = () =>
  sileo.info({ title: "Downloading resume", description: "Abhishek_Kumar_Resume.pdf" });

/** Copies my email to the clipboard and confirms with a toast (the mailto link still opens). */
export const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    sileo.success({ title: "Email copied", description: EMAIL });
  } catch {
    /* clipboard blocked: the mailto link still works */
  }
};
